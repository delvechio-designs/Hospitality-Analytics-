"use client";
import { showToast } from "@/components/common/toast";
import { config } from "../config";
import axiosInterceptor from "@/interceptors/axiosInterceptor";
import { createTheme, Theme } from "@mui/material";
import { cloneDeep, uniq } from "lodash";
import tables_schema from "../constants/owner_schema.json"
import user_schema from "../constants/user_schema.json"
import admin_schema from "../constants/admin_schema.json"

export class SharedService {
  schema: any = ''
  project_type =  tables_schema?.project_type || 'Web app'
  tableList: any[] = []
  mainTableList: any[] = []
  virtualTableList: any[] = []
  lookupTableList: any[] = []
  childrenTables:any[]=[]
  tenantTable: any = null
  paymentStatus: any = null
  showSubscription = false
  memberSubscription=false
  defaultLanguage = 'en'
  userCustomization: any = { language: 'en', branding: null }
  logoUrl=''
  schemaLoad = false
  customTheme: any = null
  get userData() {
    return JSON.parse(localStorage.getItem('userData') || '{}')
  }
  get apiUrl() {
    return config
  }
  get defaultTheme(){ 
    let theme = createTheme({
      palette: {
        primary: {
          main:  this.customTheme?.primary_color || '#2d6bcf',
        },
      },
      components:{
        MuiButton:{
          styleOverrides:{
            containedPrimary:{
              color: '#fff',
              background:  this.customTheme?.primary_button_color || '#2d6bcf',
              ":hover":{background:  this.customTheme?.primary_button_color || '#2d6bcf'}
            },
          }
        },
        MuiIconButton:{
          styleOverrides:{
            colorPrimary:{
              color: this.customTheme?.primary_button_color || '#2d6bcf',
            }
          }
        }
      },
      typography: {
        // "fontFamily": `"Poppins", sans-serif`,
        "fontFamily": `'JinniRope', sans-serif`
      }
    })
    return theme
  }

  resetData(){
    this.project_type =  tables_schema?.project_type || 'Web app'
    this.tableList = []
    this.mainTableList = []
    this.tenantTable = []
    this.lookupTableList = []
    this.childrenTables = []
    this.schema = ''
    this.logoUrl = ''
    this.paymentStatus = null
    this.showSubscription = false
    this.memberSubscription=false
    this.defaultLanguage = 'en'
    this.userCustomization = { language: 'en', branding: null }
    this.schemaLoad = false
    this.customTheme = null
  }

  async getSchema(): Promise<any> {
    this.tableList = []
    this.mainTableList = []
    this.tenantTable = []
    this.lookupTableList = []
    this.childrenTables = []
    try {
      // const response = await axiosInterceptor.get('schema'); // Replace with your API endpoint

      // Handle the response data here
      this.schema = tables_schema
      if(this.userData?.role == 'user' || this.userData?.role == 'User'){
        this.schema = user_schema
      }
      if(this.userData?.role == 'admin' || this.userData?.role == 'Admin'){
        this.schema = admin_schema
      }
      console.log(this.schema)
      this.schemaLoad = true
      this.tableList = this.schema.tables || []
      this.tableList = this.tableList?.filter(el => (el?.crud_get_enabled))

      // Making Main Tables With Parent Child
      this.virtualTableList = this.tableList?.filter(el => (el?.type == 4 && !el?.tenant))
      this.virtualTableList?.forEach((item:any)=>{
        let virtualTabs=item.virtual_group?.split(',')
        let virtualTables:any[]= []
        virtualTabs.forEach((tab:string)=>{
          let vTable = this.tableList?.find(table=>{return tab==table.name})
          if(vTable){
            virtualTables.push(vTable)
          }
        })
        item.children=virtualTables
        // this.childrenTables=[...(this.childrenTables || []),...(item.children || [])]
        item.show_children = false
      })
      this.mainTableList = this.tableList?.filter(el => (el?.type == 1 && !el?.tenant))
      let mainTablesWithParents = cloneDeep(this.mainTableList)
      mainTablesWithParents=mainTablesWithParents?.filter(item=>{
        let parentPresent=this.mainTableList?.find(tableItem=>(tableItem.name==item.parent && tableItem.type !== 4)) || null
        if(item.parent && parentPresent && !parentPresent?.parent){
          return item
        }
      })
      this.mainTableList=this.mainTableList?.filter(item=>{
        let isTable=mainTablesWithParents?.find(tableItem=>tableItem.name==item.name) || this.childrenTables?.find(tableItem=>tableItem.name==item.name)
        if(!isTable){
          return item
        }
      })
      let mainParentTables=mainTablesWithParents.map(item=>(item.parent))
      mainParentTables=uniq(mainParentTables)
      this.mainTableList?.forEach(item=>{
        if(mainParentTables.includes(item.name)){
          item.children = mainTablesWithParents?.filter(tableItem=>(tableItem.parent==item.name))
          this.childrenTables=[...(this.childrenTables || []),...(item.children || [])]
          item.show_children = false
        }
      })

      this.tenantTable = this.tableList?.find(el => (el?.tenant)) || null
      if (!(this.userData?.role == 'user' || this.userData?.role == 'User')) {
        // Making Lookup Tables With Parent Child
        this.lookupTableList = this.tableList?.filter(el => (el?.type == 2 && !el?.tenant))
        let lookupTablesWithParents = cloneDeep(this.lookupTableList)
        lookupTablesWithParents=lookupTablesWithParents?.filter(item=>{
          let parentPresent=this.lookupTableList?.find(tableItem=>tableItem.name==item.parent && tableItem.type !== 4) || null
          if(item.parent && parentPresent && !parentPresent?.parent){
            return item
          }
        })
        this.lookupTableList=this.lookupTableList?.filter(item=>{
        let isTable=lookupTablesWithParents?.find(tableItem=>tableItem.name==item.name) || this.childrenTables?.find(tableItem=>tableItem.name==item.name)
          if(!isTable){
            return item
          }
        })
        let lookupParentTables=lookupTablesWithParents.map(item=>(item.parent))
        lookupParentTables=uniq(lookupParentTables)
        this.lookupTableList?.forEach(item=>{
          if(lookupParentTables.includes(item.name)){
            item.children = lookupTablesWithParents?.filter(tableItem=>(tableItem.parent==item.name)) 
            this.childrenTables=[...(this.childrenTables || []),...(item.children || [])]
            item.show_children = false
          }
        })
      }
      return
    } catch (error) {
      // Handle the error here
      console.error(error);
      return error
    }
  };

  // GET method
  get(url: any, params: any = {}) {
    return axiosInterceptor.get(url, { params: params }).then((response) => response.data);
  }

  // GET FILE method
  getFile(url: any, params: any = {}) {
    return axiosInterceptor.get(url, { params: params, responseType: 'blob' }).then((response) => response.data)
  }

  // POST method
  post(url: any, data: any) {
    return axiosInterceptor.post(url, data).then((response) => {
      showToast(response.data.message, 'success')
      return response.data
    })
  }

  // PUT method
  put(url: any, data: any) {
    return axiosInterceptor.put(url, data).then((response) => {
      showToast(response.data?.message, 'success')
      return response.data
    });
  }

  // DELETE method
  delete(url: any) {
    return axiosInterceptor.delete(url).then((response) => {
      showToast(response.data?.message, 'success')
      return response.data
    });
  }

  removeFieldWithNoValue(inputObj: any, edit = false): any {
    const restrictedValues = ['', undefined, 'undefined', null]
    Object.keys(inputObj).forEach((item) => {
      if (restrictedValues.includes(inputObj[item])) {
        if (edit) {
          inputObj[item] = null
        }
        else {
          delete inputObj[item]
        }
      }
    })
    return inputObj
  }

  async getPaymentStatus(): Promise<any> {
    return new Promise((resolve, reject) => {
      if (this.userData?.user?.is_admin) {
        resolve('')
      }
      else {
        this.get('project_meta').then((res) => {
          this.showSubscription = res.payment_configured
          this.memberSubscription = res?.member_pricing || false;
          if (res.payment_configured && !this.userData?.user?.is_admin) {
            this.get('payment_status').then((payment_res) => {
              this.paymentStatus = payment_res
              if (this.paymentStatus.plan) {
                let active_plan = this.paymentStatus.plans?.find((i: any) => (this.paymentStatus.plan == i?.value))
                this.paymentStatus.plan_amount = active_plan.currency + active_plan.amount
              }
              resolve('')
            },
              (error) => {
                reject(error)
              }
            )
          }
          else {
            resolve('')
          }
        },
          (error) => {
            reject(error)
          }
        )
      }
    })
  }

  applyThemeToDocument(primaryColor: string, buttonColor: string) {
    document.documentElement.style.setProperty('--secondary-color', buttonColor || '#2d6bcf');
    document.documentElement.style.setProperty('--primary-color', primaryColor || '#2d6bcf');
    if(this.customTheme){
      
    }
  }

  applyBranding(): Promise<void> {
    return new Promise((resolve, reject) => {
      this.get('configuration').then((res: any) => {
        const colors = res?.data?.tenant?.customization?.branding
        this.logoUrl = res?.data?.tenant?.customization?.logo || ''
        if (colors) {
          this.customTheme = colors
        }
        else {
          this.customTheme = null
        }
        const primaryColor = colors?.primary_color || '#2d6bcf';
        const buttonColor = colors?.primary_button_color || '#2d6bcf';
        this.applyThemeToDocument(primaryColor, buttonColor);
        this.userCustomization=res?.data?.member?.customization?.language || 'en'
        return resolve()
      }, (err: any) => {
        return reject()
      });
    })
  }

  showDate(date: any | null) {
    if (date && new Date(date).valueOf()) {
      let formattedDate = new Date(date).toLocaleDateString('en-us', { month: 'short', day: 'numeric', year: 'numeric', })
      return formattedDate;
    }
    return ''
  }

  public compare(a: number | string, b: number | string, isAsc: boolean) {
    if (typeof a === 'string' && typeof b === 'string') {
      return (a.toLowerCase() < b.toLowerCase() ? -1 : 1) * (isAsc ? 1 : -1)
    }
    else {
      return (a < b ? -1 : 1) * (isAsc ? 1 : -1)
    }
  }
}