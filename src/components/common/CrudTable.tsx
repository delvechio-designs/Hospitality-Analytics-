"use client";
import React, { useState, useEffect } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  IconButton,
  Grid,
  TableSortLabel,
  TablePagination,
  Typography,
  Tooltip,
  TextField,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import { SharedService } from "@/services/shared.service";
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import ArchiveIcon from '@mui/icons-material/Archive';
import FilterComponent from "./FilterComponent";
import AddForm from "../modals/AddForm";
import ConfirmDelete from "../modals/ConfirmDelete";
import LoaderComponent from "./LoaderComponent";
import { showToast } from "./toast";
import { MoreHoriz, Preview, Send, Settings } from "@mui/icons-material";
import PreviewTemplate from "../modals/PreviewTemplate";
import { cloneDeep, isEqual } from "lodash";
import { useRouter } from "next/navigation";
import PopupState, { bindTrigger, bindMenu } from "material-ui-popup-state";
import { addDays } from "date-fns";


interface CrudTableProps {
  table: any;
  popup?: boolean;
  isVirtual?:any;
  virtualName?:any;
  virtualParent?:any;
  onVirtualSelect ?: (data?:any) => void | null;
  virtualSelected ?: any | null;
}

const CrudTable: React.FC<CrudTableProps> = ({ table,popup=false,isVirtual=null,virtualName='',virtualParent=null,onVirtualSelect=(data:any=null)=>{return data}, virtualSelected=null}) => {
  // Sample data for the table
  const sharedService = SharedService.prototype
  const router = useRouter()
  const [referenceTables, setReference] = useState<any>({});
  const [roleKey,setRoleKey] = useState<any>('');
  const [tableData, setData] = useState<any[]>([]);
  const [totalCount, setTotal] = useState<any>(0);
  const [columns, setColumns] = useState<any[]>([]);
  const [actions, setTableActions] = useState<string[]>([]);
  const [disableArchive, setDisableArchive] = useState(true)
  const [isMember, setMember] = useState(false);
  const [inviteTemplate, setInviteTemplate] = useState<any>(null);
  const [isLoading, setLoading] = useState(true);
  const [isLoadingRef, setLoadingRef] = useState(false);
  const [isFilterLoading, setFilterLoading] = useState(true);
  const [init, setInit] = useState(true);
  const [dialogData, setDialogData] = useState<any>({});
  const [primaryKey, setPrimaryKey] = useState<string>('');
  const [referenceFilterArray, setReferenceFilter] = useState<any[]>([])
  const [booleanFilterArray, setBooleanFilter] = useState<any[]>([])
  const [dateFilterArray, setDateFilter] = useState<any[]>([])
  const [numberFilterArray, setNumberFilter] = useState<any[]>([])
  const [stringFilterArray, setStringFilter] = useState<any[]>([])
  const [customFilterValue, setCustomFilter] = useState<any>({})
  const [sortBy, setSortBy] = useState<string | null>(null);
  const [sortOrder, setSortOrder] = useState<any>('asc');
  const [defaultSortBy, setDefaultSortBy] = useState<string | null>(null);
  const [defaultSortOrder, setDefaultSortOrder] = useState<any>('');
  const [showGlobal,setShowGlobal] = useState(false);
  const [pageNumber, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const [showAddForm, setAddForm] = useState(false)
  const [addFormType, setAddFormType] = useState('modal')
  const [isAddFormOpen, setAddFormOpen] = useState(false);
  const [isDeleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deleteDialogData, setDeleteDialogData] = useState<any>({});
  const [isTemplatePreviewOpen, setTemplatePreviewOpen] = useState(false);
  const [templatePreviewData, setTemplatePreviewData] = useState<any>({});
  const [defaultCustomFilter, setDefaultCustomFilter] = useState<any>({});

  const [apiFilterParamsArray, setApiFilterParamsArray] = useState<any[]>([])
  const [apiGlobalParamsArray, setApiGlobalParamsArray] = useState<any[]>([])
  const [gQuery, setGQuery] = useState('');
  const [queryFlag, setQueryFlag] = useState(false);
  const [virtualLookupColumn,setVirtualLookupColumn] = useState<any | null>(null)
  const [selectedRow, setSelectedRow] = useState<any>(null);

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setGQuery(event.target.value);
  };

  useEffect(() => {
    applyFilter(customFilterValue);
  }, [gQuery])

  useEffect(() => {
    if (init) {
      setInit(false);
      setLoading(true);
      generateTable();
      if(virtualParent && table){
        for (let key of Object.keys(virtualParent.external_fields)) {
          if(virtualParent.external_fields[key]?.reference?.table ==  table.name){
            setVirtualLookupColumn({data:virtualParent.external_fields[key]?.reference,key:key})
          }
        }
      }
    }
  }, [table]);

  useEffect(() => {
    if (sortBy) {
      getTableData(table)
    }
  }, [sortBy, sortOrder])

  useEffect(() => {
    if (!init) {
      getTableData(table)
    }
  }, [apiFilterParamsArray,virtualSelected, pageNumber, rowsPerPage])

  async function getTableData(e: any) {
    if (!table?.crud_get_enabled || (virtualParent && !virtualSelected)) {
      setLoading(false); // Set loading to false after data processing is complete, regardless of success or failure
      return;
    }

    try {
      setInit(false);
      let paramValue: any = {};
      paramValue["filters"] = cloneDeep(apiFilterParamsArray);
      if(popup){
        paramValue.filters.push({name:'type',value:'UI Report',op:'like'})
      }
      if(virtualLookupColumn){
        paramValue.filters.push({name:virtualLookupColumn.data.column,value:virtualSelected[virtualLookupColumn.key],op:'like'})
      }
      paramValue["filters_or"] = apiGlobalParamsArray,
        paramValue["pagination"] = { "page_size": rowsPerPage, "page_num": pageNumber + 1 };
      if (sortBy && sortOrder) {
        paramValue["sort"] = [{ "name": sortBy, "order": sortOrder }];
      }
      else if(defaultSortBy && defaultSortOrder){
        paramValue["sort"] = [{ "name": defaultSortBy, "order": defaultSortOrder }];
      }
      let params: any = {
        taql: JSON.stringify(paramValue)
      };
      const res = await sharedService.get(`${e.name == 'gen_templates' ? 'admin/' : ''}${e.name}`, params);
      setData(res.data);
      setTotal(res.total);
    } catch (err) {
      // Handle errors here
    } finally {
      setLoading(false); // Set loading to false after data processing is complete, regardless of success or failure
    }
  }

  async function generateTable() {
    let displayedColumnsDetail = [];
    let refFlag = 0;
    let refFlagLoaded = 0;
    if(table.member){
      setMember(table?.member)
      setTableActions((prevAction: string[]) => ([...prevAction, 'resend']))
      getInviteTemplate()
    }
    if (table.crud_post_enabled) {
      setAddForm(true)
    }
    setAddFormType(table?.preview_type || 'modal')
    if (table.crud_put_enabled) {
      setTableActions((prevAction: string[]) => ([...prevAction, 'edit']))
    }
    if (table.crud_delete_enabled) {
      setTableActions((prevAction: string[]) => ([...prevAction, 'delete']))
    }
    if (table.crud_soft_delete_enabled) {
      setTableActions((prevAction: string[]) => ([...prevAction, 'archive']))
    }
    if (table.name == 'gen_templates') {
      setTableActions((prevAction: string[]) => ([...prevAction, 'preview']))
    }
    if(table?.sort_column && table?.sort_type){
      setDefaultSortBy(table?.sort_column),
      setDefaultSortOrder(table?.sort_type)
    }
    for (let key of Object.keys(table.external_fields)) {
      if (table.crud_soft_delete_enabled) {
        if (table.external_fields[key]?.soft_delete?.configured) {
          setDisableArchive(false)
        }
      }
      if (
        !(
          table.external_fields[key]?.session ||
          table.external_fields[key]?.primary || (table.name == 'gen_templates' && key == 'template')
        ) &&
        table.external_fields[key]?.display
      ) {
        let formItem = {
          key: key,
          name:
            table.external_fields[key]?.display_name ||
            table.external_fields[key]?.name,
          type: table.external_fields[key]?.data_type,
          reference: table.external_fields[key]?.reference,
          filterable: (('filterable') in table.external_fields[key]) ? table.external_fields[key].filterable : true
        };
        if (formItem?.reference?.table) {
          refFlag += 1;
          setLoadingRef(true)
          formItem.reference.display = formItem.reference.display || "name";
          sharedService
            .get(`${formItem.reference.table}`)
            .then((data) => {
              refFlagLoaded += 1
              referenceTables[formItem.reference.table] = data.data;
              setReference(referenceTables);
              if(table.member && formItem?.reference?.table?.trim()?.toLowerCase()?.includes('role')){
                setRoleKey(formItem)
              }
              setLoadingRef(refFlag>refFlagLoaded)
            })
            .catch((error) => {
              refFlagLoaded += 1;
              setLoadingRef(refFlag>refFlagLoaded)
            });
        } else {
          delete formItem.reference;
        }
        displayedColumnsDetail.push(formItem);
      }
      if (table.external_fields[key]?.primary) {
        setPrimaryKey(key)
      }
    }
    setColumns(displayedColumnsDetail);
    loadFilter(displayedColumnsDetail)
  }

  const getInviteTemplate = () => {
    sharedService.get('admin/gen_templates').then(
      (res)=>{
        let tempaltes=res.data
        if(tempaltes.length){
          let previewObj=tempaltes.find((item:any)=>(item?.name=='invite'))
          setInviteTemplate(previewObj)
        }
      },
      (error)=>{
      }
    )
  }

  function loadFilter(columnData: any) {
    for (let item of columnData) {
      if(item.filterable){
        let newVal: any = {}
        if (item.reference) {
          setReferenceFilter((prevVal: any[]) => ([...prevVal, { name: item.name, key: item.key, reference: item.reference }]))
          newVal[item.key] = ''
        }
        else if (item.type == 'boolean') {
          setBooleanFilter((prevVal: any[]) => ([...prevVal, { name: item.name, key: item.key }]))
          newVal[item.key] = 'all'
        }
        else if (item.type == 'date' || item.type == 'datetime') {
          setDateFilter((prevVal: any[]) => ([...prevVal, { name: item.name, key: item.key }]))
          newVal[item.key] = [{
            startDate: new Date(),
            endDate: new Date(),
            key: 'selection',
            apply: false,
          }]
        }
        else if (item.type == 'number' || item.type == 'integer' || item.type == 'double') {
          setNumberFilter((prevVal: any[]) => ([...prevVal, { name: item.name, key: item.key }]))
          setShowGlobal(true)
          newVal[item.key] = { min: 0, max: 0 }
  
        }
        else {
          setStringFilter((prevVal: any[]) => ([...prevVal, { name: item.name, key: item.key }]))
          setShowGlobal(true)
          newVal[item.key] = ''
        }
        setCustomFilter((prevVal: any) => ({ ...prevVal, ...newVal }))
        setDefaultCustomFilter((prevVal: any) => (cloneDeep({ ...prevVal, ...newVal })))
      }
    }
    setFilterLoading(false)
  }

  function applyFilter(filterVal: any) {
    let filtersArray: any[] = [];
    let globalFiltersArray: any[] = [];
    if (isEqual(defaultCustomFilter, filterVal) && (gQuery?.trim() == '' || !gQuery)) {
      setQueryFlag(false);
    } else {
      setQueryFlag(true)
    }
    for (let filter of booleanFilterArray) {
      let filterParam = { name: filter.key, value: filterVal[filter.key] ? 1 : 0 }
      if (filterVal[filter.key] !== 'all') {
        filtersArray.push(filterParam)
      }
    }

    for (let filter of referenceFilterArray) {
      let filterParam = { name: filter.key, value: filterVal[filter.key]?.trim().toLowerCase(), "op": "like" }
      if (filterVal[filter.key]?.trim()) {
        filtersArray.push(filterParam)
      }
    }

    for (let filter of stringFilterArray) {
      let filterParam = { name: filter.key, value: filterVal[filter.key]?.toLowerCase(), "op": "like" }
      if (filterVal[filter.key]?.trim()) {
        filtersArray.push(filterParam)
      }
      if (gQuery) {
        // setQueryFlag(true);
        globalFiltersArray.push({ name: filter.key, value: gQuery?.trim().toLowerCase(), "op": "like" })
      }
    }

    for (let filter of numberFilterArray) {
      let min = filterVal[filter.key].min
      let max = filterVal[filter.key].max
      if (!(min == 0 && max == 0)) {
        filtersArray.push({ "name": filter.key, "value": min, "op": "gte" })
        filtersArray.push({ "name": filter.key, "value": max, "op": "lte" })
      }
      if (gQuery) {
        // setQueryFlag(true);
        globalFiltersArray.push({ name: filter.key, value: gQuery?.trim().toLowerCase(), "op": "like" })
      }
    }

    for (let filter of dateFilterArray) {
      if(filterVal[filter.key][0]['startDate'] && filterVal[filter.key][0]['endDate'] &&  filterVal[filter.key][0]['apply']){
        let start = filterVal[filter.key][0]['startDate'] ? getSeconds(filterVal[filter.key][0]['startDate']) : 0
        let end = filterVal[filter.key][0]['endDate'] ? getSeconds(filterVal[filter.key][0]['endDate'], true) : 0
        if (start && end) {
          filtersArray.push({ "name": filter.key, "value": start, "op": "gte" })
          filtersArray.push({ "name": filter.key, "value": end, "op": "lte" })
        }
      }
    }
    onVirtualSelect(null)
    setSelectedRow(null)
    setApiFilterParamsArray(filtersArray)
    setApiGlobalParamsArray(globalFiltersArray)
    setPage(0)
  }


  const resetFilter = () => {
    setCustomFilter(cloneDeep(defaultCustomFilter))
    setGQuery('')
    applyFilter(defaultCustomFilter);
    setQueryFlag(false)
  }


  function getSeconds(date: any, end = false) {
    let time = end ? new Date(new Date(date).setHours(23, 59, 59, 99)) : new Date(new Date(date).setHours(0, 0, 0, 0))
    return time
    // let time= end ? new Date(date).setHours(23,59,59,99) : new Date(date).setHours(0,0,0,0)
    // return Math.floor(time/1000)
  }

  function getReference(col: any, row: any) {
    let item: any = "";
    if (col.reference) {
      let dataArray = referenceTables[col?.reference?.table];
      item = dataArray?.find(
        (item: any) => item?.[col?.reference?.column] == row?.[col.key]
      );
      item = item?.[col.reference.display] || item?.[col?.reference?.column];
    }
    return item;
  }

  function showDate(date: string | null) {
    if (date && new Date(date).valueOf()) {
      let formattedDate = new Date(date).toLocaleDateString('en-us', { month: 'short', day: 'numeric', year: 'numeric', })
      return formattedDate;
    }
    return ''
  }

  const handleAddPost = () => {
    setAddFormOpen(false);
    getTableData(table);
  };
  const handleDelete = () => {
    setDeleteDialogOpen(false);
    getTableData(table);
  };

  const openAddForm = (action = 'add', data: any | null = null,) => {
    // Testing page route
    if(addFormType=='page'){
      let pagePath=`/add?page=${table.name}`
      if(action=='edit'){
        pagePath=`/edit?page=${table.name}&id=${data[primaryKey]}&pk=${primaryKey}`
      }
      if(isVirtual){
        pagePath+=`&virtual=${virtualName}`
      }
      router.push(pagePath)
    }
    else{
      let dialogObject: any = {
        action: 'add',
        title: `Add ${table.display_name || table.name}`,
        tableFormat: table,
        primaryKey: primaryKey,
        page: table.name
      }
      if (action == 'edit') {
        dialogObject.action = 'edit'
        dialogObject.title = `Edit ${table.display_name || table.name}`
        dialogObject.data = data
        if(table?.member ){
          dialogObject.isOwner=checkRole(data)
        }
      }
      if (table.name == 'gen_templates') {
        dialogObject.template = true
      }
      setDialogData(dialogObject)
      setAddFormOpen(true);
    }

  };

  const previewData = (data: any | null = null,) => {
    // Testing page route
    router.push(`/edit?page=${table.name}&id=${data[primaryKey]}&pk=${primaryKey}&preview=true`)
  }

  const closeAddForm = () => {
    setAddFormOpen(false);
  };
  const closeDeleteForm = () => {
    setDeleteDialogOpen(false)
  }

  const resend = (element:any) => {
    sharedService.post(`${element[primaryKey]}/resend/invite`,{}).then(
      (res)=>{
        getTableData(table)
      },
    ).catch(
      (error)=>{
        showToast(error.data?.message || error.data.error?.message, 'error')
      }
    )
  }

  const openTemplate = (data: any) => {
    let dialogObject: any = {
      action: 'add',
      title: `Preview Template`,
      data: data
    }
    setTemplatePreviewData(dialogObject)
    setTemplatePreviewOpen(true);
  }

  const closeTemplatePreview = () => {
    setTemplatePreviewData(null)
    setTemplatePreviewOpen(false)
  }

  const openDelete = (action: string, data: any) => {
    // Simulating deleting a post
    let dialogObject: any = {
      action: action,
      title: `Delete ${table.display_name || table.name}`,
      tableFormat: table,
      message: `Do you wish to ${action} this ${table?.display_name || table?.name}?`,
      primaryKey: primaryKey,
      page: table.name,
      data: data
    }
    if (action == 'archive') {
      dialogObject.title = `Archive ${table.display_name || table.name}`
      if (disableArchive) {
        dialogObject.disableArchive = disableArchive
        dialogObject.message `No value is configured for archiving ${table?.display_name || table?.name}.`
      }
    }
    setDeleteDialogData(dialogObject)
    setDeleteDialogOpen(true)
  };

  const handleSort = (column: string) => {
    if (sortBy === column) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(column);
      setSortOrder('asc');
    }
  };

  const handleChangePage = (event: any, newPage: any) => {
    setLoading(true)
    onVirtualSelect(null)
    setSelectedRow(null)
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: any) => {
    setLoading(true)
    setRowsPerPage(parseInt(event.target.value, 10));
    onVirtualSelect(null)
    setSelectedRow(null)
    setPage(0); // Reset to the first page when changing rows per page
  };

  function checkRole(row:any){
    if(table?.member && roleKey){
      return getReference(roleKey,row)?.trim()?.toLowerCase()=='owner'
    }
    return false
  }
  return (
    <Typography component={'div'}>
      {(isLoading || isLoadingRef) && <LoaderComponent />}
      {!popup && 
        <>
        <Grid container spacing={0} className="mx-0 mt-4 mb-2">
          <Grid item xs={6}>
            
              <Typography component="h4" variant="h6" style={{ margin: '0' }}>
                {table.display_name || table.name} Table
              </Typography>
          </Grid>
          <Grid item xs={6} container justifyContent="flex-end">
            {
              inviteTemplate && isMember &&
              <Button
                variant="contained"
                color="primary"
                className="button-custom me-3"
                onClick={() => (openTemplate(inviteTemplate))}
                >
                {<Preview fontSize="small"/>}
              </Button>
            }
            {
              showAddForm && !Boolean(virtualParent) &&
              <Button
                variant="contained"
                color="primary"
                className="button-custom"
                startIcon={<AddIcon />}
                onClick={() => openAddForm()}
              >
                {table.display_name}
              </Button>
            }
          </Grid>
        </Grid>
        {!isFilterLoading && 
        (Boolean(referenceFilterArray?.length) || Boolean(booleanFilterArray?.length) || Boolean(dateFilterArray?.length) || Boolean(numberFilterArray?.length) || Boolean(stringFilterArray?.length)) && 
        (
          <Grid container className="w-100 m-0">
            <FilterComponent
              referenceTables={referenceTables}
              referenceFilterArray={referenceFilterArray}
              booleanFilterArray={booleanFilterArray}
              dateFilterArray={dateFilterArray}
              numberFilterArray={numberFilterArray}
              stringFilterArray={stringFilterArray}
              customFilterValue={customFilterValue}
              filterChange={applyFilter}
              queryFlag = {queryFlag}
              resetFilter={resetFilter}
            />
          </Grid>
        )}
        {!isFilterLoading && showGlobal &&
        <Grid container justifyContent="flex-end" className="m-0">
          <TextField
            label="Search"
            placeholder="search here"
            type="search"
            variant="filled"
            style={{ width: '248px', marginBottom: '8px' }}
            value={gQuery}
            onChange={handleInputChange}
          />
        </Grid>
        }
        </>
      }
      {Boolean(virtualParent) && !Boolean(virtualSelected) && 
        <Typography component={'div'} className="alert alert-warning mb-3">
          Please select an item from {virtualParent.display_name || virtualParent.name} table to load data
        </Typography>
      }
      {Boolean(virtualParent) && Boolean(virtualSelected) && !Boolean(virtualLookupColumn) &&
        <Typography component={'div'} className="alert alert-warning mb-3">
          No relation to {virtualParent.display_name || virtualParent.name} table found, Showing all data
        </Typography>
      }
      {((Boolean(virtualParent) && Boolean(virtualSelected)) || !Boolean(virtualParent)) &&
        <TableContainer component={Paper} className='table-container' style={{ overflow: 'auto', width: '100%' , maxWidth: '100%' }}>
          <Table>
            <TableHead className="stick-top">
              <TableRow style={{ background: '#efefef' }}>
                {columns.map((col: any, index) => (
                  <TableCell key={index} style={{ fontWeight: "bold" }} onClick={() => handleSort(col.key)}>
                    <TableSortLabel active={sortBy === col.key} direction={sortBy === col.key ? sortOrder : 'asc'}>
                      {col.display_name || col.name}
                    </TableSortLabel>
                  </TableCell>
                ))}
                {
                  actions.length > 0 &&
                  <TableCell className="action-col" style={{ fontWeight: "bold", width: '85px', boxSizing: 'border-box' , minWidth:'85px' }}>
                    Actions
                  </TableCell>
                }
              </TableRow>
            </TableHead>
            {!(isLoading || isLoadingRef) && tableData.length > 0 &&
              <TableBody>
                {tableData.map((row:any ,r_index) => (
                  <TableRow key={r_index} className={selectedRow==row ? 'bg-selected-row' : ''}>
                    {columns.map((col: any, index) => (
                      <TableCell key={index} onClick={()=>{
                        if(isVirtual){
                          onVirtualSelect(row)
                          setSelectedRow(row)
                        }
                      }} role={isVirtual ? 'button' : ''}>
                        {
                          !col.reference &&
                          <>
                            {!(col.type == 'number' || col.type == 'integer' || col.type == 'double' || col.type == 'date' || col.type == 'datetime' || col.type == 'boolean')
                              &&
                              row[col.key]
                            }
                            {(col.type == 'date' || col.type == 'datetime') &&
                              showDate(row[col.key])
                            }
                            {col.type == 'boolean' && 
                              <>
                                {
                                  Boolean(table?.member) && (col.key?.toLowerCase()?.includes('skip_invite')) &&  
                                  <>
                                  {
                                    Boolean(row[col.key]) && 
                                    <div className="text-success fw-bold">
                                      Accepted
                                    </div>
                                  }
                                  {
                                    !Boolean(row[col.key]) && 
                                    <div className="text-danger fw-bold">
                                      Skip
                                    </div>
                                  }
                                  </>
                                }
                                {
                                  !(Boolean(table?.member) && (col.key?.toLowerCase()?.includes('skip_invite'))) && 
                                  <>
                                  {Boolean(row[col.key]?.type=='Buffer') && 
                                  <>
                                      {
                                        Boolean(row[col.key]?.data?.[0]) && 
                                        <div className="boolean-badge">
                                          ✅ Yes
                                        </div>
                                      }
                                      {
                                        !Boolean(row[col.key]?.data?.[0]) && 
                                        <div className="boolean-badge disabled">
                                          ❌ No
                                        </div>
                                      }
                                    </>
                                  }
                                  {!Boolean(row[col.key]?.type=='Buffer') && 
                                  <>
                                      {
                                        Boolean(row[col.key]) && 
                                        <div className="boolean-badge">
                                          ✅ Yes
                                        </div>
                                      }
                                      {
                                        !Boolean(row[col.key]) && 
                                        <div className="boolean-badge disabled">
                                          ❌ No
                                        </div>
                                      }
                                    </>
                                  }
                                  </>
                                }
                              </>
                            }
                            {(col.type == 'number' || col.type == 'integer' || col.type == 'double')
                              &&
                              row[col.key]
                            }
                          </>
                        }

                        {col.reference && getReference(col, row)}
                      </TableCell>
                    ))}
                    {
                      actions.length > 0 &&
                      <TableCell className="action-col">
                        <PopupState variant="popover" popupId={"demo-popup-menu_"+r_index}>
                          {(popupState) => (
                            <React.Fragment>
                              <IconButton className="icon-default" {...bindTrigger(popupState)}>
                                <MoreHoriz />
                              </IconButton>
                              <Menu {...bindMenu(popupState)}>
                                {
                                  addFormType=='page' && !actions.includes('preview') &&
                                  <Tooltip title='Click to preview'>
                                    <MenuItem onClick={() => {previewData(row);popupState.close()}}>
                                      <ListItemIcon>
                                        <Preview fontSize="small" />
                                      </ListItemIcon>
                                      <ListItemText>Preview</ListItemText>
                                    </MenuItem>
                                  </Tooltip>
                                }
                                {
                                  actions.includes('preview') &&
                                  <Tooltip title='Click to preview'>
                                    <MenuItem onClick={() => {openTemplate(row);popupState.close()}}>
                                      <ListItemIcon>
                                        <Preview fontSize="small" />
                                      </ListItemIcon>
                                      <ListItemText>Preview</ListItemText>
                                    </MenuItem>
                                  </Tooltip>
                                }
                                {
                                  actions.includes('edit') &&
                                  <Tooltip title='Click to edit'>
                                    <MenuItem onClick={() => {openAddForm('edit', row);popupState.close()}}>
                                      <ListItemIcon>
                                        <Settings fontSize="small" />
                                      </ListItemIcon>
                                      <ListItemText>Edit</ListItemText>
                                    </MenuItem>
                                  </Tooltip>
                                }
                                {
                                  actions.includes('delete') &&
                                  <Tooltip title='Click to delete'>
                                    <span>
                                      <MenuItem disabled={checkRole(row)} onClick={() => {openDelete('delete', row);popupState.close()}}>
                                        <ListItemIcon>
                                          <DeleteIcon fontSize="small" />
                                        </ListItemIcon>
                                        <ListItemText>Delete</ListItemText>
                                      </MenuItem>
                                    </span>
                                  </Tooltip>
                                }
                                {
                                  actions.includes('archive') &&
                                  <Tooltip title='Click to archive'>
                                    <MenuItem onClick={() => {openDelete('archive', row);popupState.close()}}>
                                      <ListItemIcon>
                                        <ArchiveIcon fontSize="small" />
                                      </ListItemIcon>
                                      <ListItemText>Archive</ListItemText>
                                    </MenuItem>
                                  </Tooltip>
                                }
                              </Menu>
                            </React.Fragment>
                          )}
                        </PopupState>
                        
                        
                      </TableCell>
                    }
                  </TableRow>
                ))}
              </TableBody>
            }
          </Table>
          {
            !tableData.length && !(isLoading || isLoadingRef) &&
            <h4 className="w-100 text-center text-muted py-3 my-3">No Records Found...</h4>
          }
          <TablePagination
            rowsPerPageOptions={[5, 10, 25, 100]}
            component="div"
            className="stick-bottom"
            count={totalCount}
            rowsPerPage={rowsPerPage}
            page={pageNumber}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        </TableContainer>
      }
      <AddForm open={isAddFormOpen} dialogData={dialogData} onClose={closeAddForm} onAddPost={handleAddPost} />
      <ConfirmDelete open={isDeleteDialogOpen} dialogData={deleteDialogData} onClose={closeDeleteForm} onDelete={handleDelete} />
      <PreviewTemplate open={isTemplatePreviewOpen} dialogData={templatePreviewData} onClose={closeTemplatePreview} />
    </Typography>
  );
};

export default CrudTable;
