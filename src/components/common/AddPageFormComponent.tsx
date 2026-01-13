'use client'
import React, { useEffect, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { SharedService } from '@/services/shared.service';
import { showToast } from './toast';
import dayjs from 'dayjs';
import _, { cloneDeep } from 'lodash';
import { Box, Button, Checkbox, FormControl, FormControlLabel, FormHelperText, Grid, InputLabel, MenuItem, Select, TextField, Typography } from '@mui/material';
import LoaderComponent from './LoaderComponent';
import { LocalizationProvider, DesktopDatePicker } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

interface AddFormPageProps {
    table: any;
    action: any;
}

const AddFormPage: React.FC<AddFormPageProps> = ({table,action}) => {
    const router:any=useRouter()
    const searchParams:any=useSearchParams()
    let sharedService=SharedService.prototype
    const pathname:any=usePathname()
    const [isLoading, setLoading] = useState(true);
    const [isLoadingRef, setLoadingRef] = useState(false);
    const [tableData, setTableData] = useState<any>(null);
    const [formData, setFormData] = useState<any>({});
    const [fieldData, setFieldData] = useState<any[]>([]);
    const [errors, setErrors] = useState<any>({});
    const [blurr, setBlurr] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [blurrFields, setBlurrFields] = useState({});
    const [primaryKey, setPrimaryKey] = useState<string>('');
    const [preview, setPreview] = useState(false);
    const [mainTables, setMainData] = useState<any[]>([])
    const [virtualTables, setVirtualData] = useState<any[]>([])
    const [lookupTables, setLookupData] = useState<any[]>([])
    const [tableChange, setTableChange] = useState(false)
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [selectedTable, setSelectedTable] = useState<any | null>(null);
  
    const handleToggleSidebar = () => {
      setSidebarOpen(!sidebarOpen);
    };
  
    const handleTableSelected = (item: any) => {
      setTableChange(item!==selectedTable)
      setSelectedTable(item);
      setTimeout(() => {
        setTableChange(false)
      }, 50);
    };
  
    const loadPage = () => {
      setMainData(sharedService.mainTableList || [])
      setLookupData(sharedService.lookupTableList || [])
      setVirtualData(sharedService.virtualTableList || [])
      setSelectedTable(sharedService.mainTableList?.[0] || sharedService.lookupTableList?.[0] || null);
      setLoading(false)
    }
  
    useEffect(() => {
      if(!sharedService.schema){
       sharedService.getSchema().then(()=> loadPage())
      }
      if(sharedService.schema){
        loadPage()
      }
    }, [])

    useEffect(() => {

        if(table){
            let tableItem=sharedService.tableList.find(item=> item.name==table)
            let dialogObject: any = {
                action: 'add',
                title: `Add ${tableItem?.display_name || tableItem?.name}`,
                tableFormat: tableItem,
                page: tableItem?.name
            }
            setSubmitted(false)
            if (action == 'edit') {
                dialogObject.action = 'edit'
                dialogObject.title = `Edit ${tableItem?.display_name || tableItem?.name}`
                dialogObject.data = {}
                let paramValue: any = {};
                let id=searchParams.get('id')
                let pk=searchParams.get('pk')
                let preview_state=searchParams.get('preview')
                setPreview(Boolean(preview_state))
                if(preview_state){
                    dialogObject.title = `Preview ${tableItem?.display_name || tableItem?.name}`
                }
                paramValue["filters"] = [{name:pk,value:id}];
                paramValue["pagination"] = { "page_size": 1, "page_num": 1 };
                let params: any = {
                    taql: JSON.stringify(paramValue)
                };
                sharedService.get(`${tableItem?.name}`,params).then(res=>{
                    dialogObject.data=res.data[0]
                    setTableData(dialogObject)
                })
                .catch((error) => {
                    onClose()
                    showToast(error.data?.message || error.data.error?.message, 'error')
                });
            }
            else{
                setTableData(dialogObject)
            }
        }
    }, [table])

    useEffect(() => {
        // Reset form data when the dialog is opened
        if (tableData) {
        setSubmitted(false)
        generateForm(tableData);
        setErrors({})
        } else {
        setSubmitted(false)
        setLoading(false);
        setFormData({});
        setFieldData([]);
        }
    }, [tableData,searchParams.has('preview')]);

    const generateForm = (e: any = {}) => {
        setFormData({});
        setFieldData([]);
        let fieldsList: any[] = [];
        let form: any = {};
        let refFlag = 0;
        let refFlagLoaded = 0;
        if (!e?.tableFormat) {
        setLoading(false);
        return;
        }
        for (let key of Object.keys(e?.tableFormat?.external_fields)) {
        let formItem = {
            ...{ key: key },
            ...e.tableFormat.external_fields[key],
            ...{ readonly: e.tableFormat.member && key == "role" },
        };
        if (
            !(formItem.session || formItem.primary || formItem.static) && formItem?.display &&
            ((e.action == "edit" && formItem.alterable) || e.action !== "edit" || preview)
        ) {
            let defaultValue =
            formItem?.default || formItem?.options?.default || "";
            if (e.action == "edit" && e.data) {
            defaultValue = e.data[key] || "";
            }
            let validator: any = {};
            if (formItem?.required) {
            validator = { ...validator, required: true };
            }
            if (
            formItem?.data_type == "varchar" ||
            formItem?.data_type == "string"
            ) {
            if (formItem?.options?.max_length) {
                validator = { ...validator, maxLength: formItem?.options?.max_length };
            }
            if (formItem?.options?.min_length) {
                validator = { ...validator, minLength: formItem?.options?.min_length };
            }
            if (formItem?.options?.sub_type == "date") {
                formItem.field = "date";
            } else if (formItem?.options?.values) {
                formItem.field = "select";
                formItem.optionValues = formItem?.options?.values;
            } else {
                formItem.field = "text";
            }
            form[key] = defaultValue;
            formItem.validator = validator;
            } else if (
            formItem?.data_type == "number" ||
            formItem?.data_type == "integer" ||
            formItem?.data_type == "double"
            ) {
            if (formItem?.options?.max) {
                validator = { ...validator, max: formItem?.options?.max };
            }
            if (formItem?.options?.min) {
                validator = { ...validator, min: formItem?.options?.min };
            }
            if (formItem?.options?.sub_type == "boolean") {
                formItem.field = "checkbox";
                if(defaultValue?.type=='Buffer'){
                    defaultValue = defaultValue?.data[0] == 1 ? true : false;
                }
                else{
                    defaultValue = defaultValue == 1 ? true : false;
                }
                form[key] = defaultValue;
                formItem.validator = validator;
            } else if (formItem?.data_type == "double" || (formItem.data_type=='number' && (formItem.decimal || formItem?.options.decimal))) {
                formItem.field = "double";
                form[key] = defaultValue;
                formItem.validator = validator;
            } else {
                formItem.field = "number";
                form[key] = defaultValue;
                formItem.validator = validator;
            }
            } else if (formItem?.data_type == "boolean") {
            formItem.field = "checkbox";
            if(defaultValue?.type=='Buffer'){
                defaultValue = defaultValue?.data[0] == 1 ? true : false;
            }
            else{
                defaultValue = defaultValue == 1 ? true : false;
            }
            form[key] = defaultValue;
            formItem.validator = validator;
            } else if (
            formItem?.data_type == "date" ||
            formItem?.data_type == "datetime"
            ) {
            formItem.field = "date";
            if(defaultValue?.toLowerCase()?.includes('now')){
                defaultValue = new Date()
            }
            form[key] = defaultValue ? (dayjs(defaultValue) || null) : null;
            formItem.validator = validator;
            } else {
            formItem.field = "text";
            form[key] = defaultValue;
            formItem.validator = validator;
            }
            if (formItem.reference.table) {
            formItem.field = "reference";
            formItem.reference.display = formItem.reference.display || "name";
            refFlag += 1
            setLoadingRef(true)
            sharedService.get(`${formItem.reference.table}`)
                .then((data) => {
                    refFlagLoaded += 1
                    formItem.optionValues = data.data;
                    setLoadingRef(refFlag > refFlagLoaded);
                }).catch(err=>{
                    refFlagLoaded += 1
                    setLoadingRef(refFlag > refFlagLoaded);
                });
            }
            fieldsList.push(formItem);
        }
        else if (formItem?.primary) {
            setPrimaryKey(key)
        }
        setFieldData(fieldsList);
        }
        setFormData(form);
    };

    const handleChange = (e: any) => {
        const { name, value, type, checked } = e.target;
        let newErrors = { ...errors };

        const field = fieldData.find((item) => item.key === name);

        if (field?.validator?.required) {
        if (type === "checkbox") {
            if (!checked) {
            newErrors[name] = `${field.display_name || field.name} is required`;
            } else {
            newErrors[name] = '';
            }
        } else {
            if (!value || !value?.trim()) {
            newErrors[name] = `${field.display_name || field.name} is required`;
            } else {
            newErrors[name] = '';
            }
        }
        }

        if (field?.field === 'text' && field?.validator?.maxLength) {
        if (value.trim().length > field?.validator?.maxLength) {
            newErrors[name] = `${field.display_name || field.name} is too long`;
        }
        }

        if (field?.field === 'text' && field?.validator?.minLength) {
        if (value.trim().length < field?.validator?.minLength) {
            newErrors[name] = `${field.display_name || field.name} is too short`;
        }
        }

        if ((field?.field === 'number' || field?.field === 'double') && field?.validator?.max) {
        if (Number(value) > field?.validator?.max) {
            newErrors[name] = `${field.display_name || field.name} should be less than ${field?.validator?.max}`;
        }
        }

        if ((field?.field === 'number' || field?.field === 'double') && field?.validator?.min) {
        if (Number(value) < field?.validator?.min) {
            newErrors[name] = `${field.display_name || field.name} should be more than ${field?.validator?.min}`;
        }
        }

        setErrors(newErrors);
        setFormData((prevData: any) => ({
        ...prevData,
        [name]: type === "checkbox" ? checked : value,
        }));
    };

    const handleBlur = (e:any, item:any) => {
        const { name, value } = e.target;
        if (item?.validator?.required &&!value.trim()) {
        setErrors((prevErrors:any) => ({ ...prevErrors, [name]: 'This field is required' }));
        }
        setBlurrFields((prevBlurr) => ({ ...prevBlurr, [name]: true }));
    };
    

    const handleDateChange = (date: any, key = "") => {
        if (key) {
        setFormData((prevData: any) => ({
            ...prevData,
            [key]: date,
        }));
        }
    };

    const handleSubmit = (e: any) => {
        e.preventDefault();
        // Handle form submission logic here
        let errorList = validateForm()
        if (Object.keys(errorList).length) {
        return;
        }
        let formValue = sharedService.removeFieldWithNoValue(_.cloneDeep(formData))
        for (let item of fieldData) {
        if (item.data_type == 'boolean' || (item.data_type == 'integer' && item.field == 'checkbox')) {
            formValue[item.key] = formValue[item.key] ? 1 : 0;
        }
        if (item.field == "date" && formValue?.[item.key]) {
            let date=formValue[item.key]['$d']
            formValue[item.key] = new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString()
        }
        }
        setSubmitted(true)
        if (tableData.action == 'add') {
            sharedService.post(`${tableData?.template ? 'admin/' : ''}${tableData.page}`, formValue).then(res => {
                onClose()
                setSubmitted(false)
            })
            .catch((error) => {
                setSubmitted(false)
                showToast(error.data?.message || error.data.error?.message, 'error')
            });
        }
        else if (tableData.action == 'edit') {
            sharedService.put(`${tableData?.template ? 'admin/' : ''}${tableData.page}/${tableData.data[primaryKey]}`, formValue).then(res => {
                onClose()
                setSubmitted(false)
            }).catch((error) => {
                setSubmitted(false)
                showToast(error.data?.message || error.data.error?.message, 'error')
            });
        }
        else{
            setSubmitted(false)
        }
    };

    const validateForm = () => {
        let errors: any = {};
        let data = _.cloneDeep(formData)
        fieldData.forEach(item => {
        if (item?.validator?.required && item.field !== "checkbox") {
            if (!data[item.key]) {
            errors[item.key] = `${item.display_name || item.name} is required`;
            }
            else if (item.field == "text") {
            if (!data[item.key].trim()) {
                errors[item.key] = `${item.display_name || item.name} is required`;
            }
            }
        }
        if (item.field == "text" && item?.validator?.maxLength) {
            if (data[item.key].trim()?.length > item?.validator?.maxLength) {
            errors[item.key] = `${item.display_name || item.name} is too long`;
            }
        }
        if (item.field == "text" && item?.validator?.minLength) {
            if (data[item.key].trim()?.length < item?.validator?.minLength) {
            errors[item.key] = `${item.display_name || item.name} is too short`;
            }
        }
        if ((item.field == "number" || item.field == "double") && item?.validator?.max) {
            if (data[item.key] > item?.validator?.max) {
            errors[item.key] = `${item.display_name || item.name} is should be less than ${item?.validator?.max}`;
            }
        }
        if ((item.field == "number" || item.field == "double") && item?.validator?.min) {
            if (data[item.key] < item?.validator?.min) {
            errors[item.key] = `${item.display_name || item.name} is should be more than ${item?.validator?.min}`;
            }
        }
        })
        setErrors(errors)
        return errors
    };

    const onClose = () =>{
        let virtual=searchParams.get('virtual')
        if(virtual){
            let virtualTable= virtualTables.find(item=>item.name==virtual)
            let tabIndex = virtualTable?.children?.findIndex((item:any)=>item.name==table)
            let closePath= `/settings/${virtualTable?.name}`
            if(tabIndex){
                closePath+=`?tab=${tabIndex}`
            }
            router.push(closePath)
        }
        else{
            router.push(`/settings/${table}`)
        }
    }

    function getReference(col: any,val:string) {
        let item: any = "";
        if (col.reference) {
            item = col?.optionValues?.find(
                (item: any) => {
                    return (item?.[col?.reference?.column] == val)
                }
            );
            item = item?.[col.reference.display] || item?.[col?.reference?.column];
        }
        return item;
    }

    function showDate(col: any) {
        let date=_.cloneDeep(col ? col['$d'] : '')
        if (date && new Date(date).valueOf()) {
            let formattedDate = new Date(date).toLocaleDateString('en-us', { month: 'short', day: 'numeric', year: 'numeric', })
            return formattedDate;
        }
        return ''
      }

    if(!tableData || isLoading || isLoadingRef){
        return (<LoaderComponent />)
    }

    if (!fieldData.length && tableData && !(isLoading || isLoadingRef)) return (
        <Box>
            <div className="container d-flex justify-content-center mt-4">
                <div className="p-4 card custom-card card-fix-width">
                    <Typography component={"h5"}
                    variant={"h6"} className='pb-3 fw-500 lh-1 update-password-text'>
                        {tableData?.title}
                    </Typography>
                    <div className="w-100 py-3 mb-3">No fields configured</div>
                    <div className="text-end">
                        <Button
                        variant="contained"
                        className="button-custom"
                        onClick={onClose}
                        color="inherit"
                        >
                            Cancel
                        </Button>
                    </div>
                </div>
            </div>
        </Box>
    );

    return (
        <>
        <div style={{ display: 'flex' }}>
            <div style={{ flex: 1}}>
                <Navbar handleToggleSidebar={handleToggleSidebar} settingsPage={true} />
                <div className="row mx-0" style={{ display: 'flex' ,maxWidth: '100vw'}}>
                    {
                        !isLoading && !mainTables.length && !lookupTables.length && 
                        <p>No tables data</p>
                    }
                    { !isLoading && (mainTables.length || lookupTables.length) &&
                        <>
                        {
                        sidebarOpen 
                        && 
                        <div className="col-xl-2 col-md-3 border-end px-0">
                        <Sidebar isOpen={sidebarOpen} virtualTables={virtualTables} isDarkmode={false} mainTables={mainTables} lookupTables={lookupTables} onItemSelected={handleTableSelected} selectedTable={selectedTable} tabIndex={null} handleSidebarWidthChange={function (expanded: boolean): void {}} mainSidebarChange={function (expanded1 : boolean): void {}}/>
                        </div>
                        }
                        </>
                    }
                    {(isLoading || isLoadingRef) && <LoaderComponent />}
                    {(selectedTable && !tableChange &&
                    (
                    <div className={`${sidebarOpen ? 'col-xl-10 col-md-9 ' : 'col-xl-12 col-md-12'} py-2`} style={{ transition: 'all .3s' }}>
                        <nav aria-label="breadcrumb pl2">
                            <ol className="breadcrumb">
                                <li className="breadcrumb-item">
                                    <Typography component={'a'} color='primary' role='button' onClick={onClose}>{tableData?.tableFormat?.display_name || tableData?.tableFormat?.name}</Typography> / <Typography component={'span'}>{preview ? 'Preivew' : (action=='edit' ? 'Edit' : 'Add')} Form</Typography>
                                </li>
                            </ol>
                        </nav>
                        <div className="container d-flex justify-content-center my-4">
                            <Typography component={'div'} className={`${preview ? 'card custom-card p-4' : ''}  w-100 mx-5 card-fix-width`}>
                                <div className="w-100 pb-3 mb-3">
                                {
                                    !preview && 
                                    <form onSubmit={handleSubmit}>
                                        <Grid container spacing={2}>
                                        <>
                                            {fieldData.map((item: any, index) => (
                                            <Grid item key={item.key} xs={(tableData.template && item.key == 'template') ? 12 : 6}>
                                                {item.field == "text" && !(tableData.template && item.key == 'template') && (
                                                <TextField
                                                    label={item.display_name || item.name}
                                                    variant="outlined"
                                                    fullWidth
                                                    autoComplete="off"
                                                    helperText={(errors[item.key])}
                                                    error={Boolean(errors[item.key]) || blurr}
                                                    required={item?.validator?.required}
                                                    name={item.key}
                                                    value={formData[item.key]}
                                                    onChange={handleChange}
                                                    onFocus={() => setBlurrFields((prevBlurr) => ({ ...prevBlurr, [item.key]: false }))}
                                                    onBlur={(e) => handleBlur(e, item)}
                                                />
                                                )}
                                                {item.field == "text" && (tableData.template && item.key == 'template') && (
                                                <TextField
                                                    label={item.display_name || item.name}
                                                    variant="outlined"
                                                    fullWidth
                                                    autoComplete="off"
                                                    helperText={(errors[item.key])}
                                                    error={Boolean(errors[item.key])}
                                                    required={item?.validator?.required}
                                                    name={item.key}
                                                    multiline
                                                    maxRows={6}
                                                    value={formData[item.key]}
                                                    onChange={handleChange}
                                                    onFocus={() => setBlurrFields((prevBlurr) => ({ ...prevBlurr, [item.key]: false }))}
                                                    onBlur={(e) => handleBlur(e, item)}
                                                />
                                                )}
                                                {(item.field == "number") && (
                                                <TextField
                                                    label={item.display_name || item.name}
                                                    variant="outlined"
                                                    fullWidth
                                                    helperText={(errors[item.key])}
                                                    autoComplete="off"
                                                    error={Boolean(errors[item.key])}
                                                    required={item?.validator?.required}
                                                    type="number"
                                                    name={item.key}
                                                    value={formData[item.key]}
                                                    onChange={(e) => {
                                                    if(e.target.value.includes('.')){
                                                        return
                                                    }
                                                    handleChange(e)
                                                    }}
                                                    onFocus={() => setBlurrFields((prevBlurr) => ({ ...prevBlurr, [item.key]: false }))}
                                                    onBlur={(e) => handleBlur(e, item)}
                                                />
                                                )}
                                                {(item.field == "double") && (
                                                <>
                                                <TextField
                                                    label={item.display_name || item.name}
                                                    variant="outlined"
                                                    fullWidth
                                                    helperText={(errors[item.key])}
                                                    autoComplete="off"
                                                    error={Boolean(errors[item.key])}
                                                    required={item?.validator?.required}
                                                    type="number"
                                                    name={item.key}
                                                    value={formData[item.key]}
                                                    onChange={handleChange}
                                                    onFocus={() => setBlurrFields((prevBlurr) => ({ ...prevBlurr, [item.key]: false }))}
                                                    onBlur={(e) => handleBlur(e, item)}
                                                />
                                                </>
                                                )}
                                                {item.field == "select" && (
                                                <FormControl fullWidth variant="outlined" required={item?.validator?.required} error={Boolean(errors[item.key])}>
                                                    <InputLabel id="select-label">
                                                    {item.display_name || item.name}
                                                    </InputLabel>
                                                    <Select
                                                    label={item.display_name || item.name}
                                                    name={item.key}
                                                    value={formData[item.key]}
                                                    onChange={handleChange}
                                                    >
                                                    {item?.optionValues?.map((opt: any, optInd: number) => (
                                                        <MenuItem key={opt} value={opt}>
                                                        {opt}
                                                        </MenuItem>
                                                    ))}
                                                    {!(item?.optionValues?.length>0) && 
                                                        <MenuItem value="">
                                                        No records found
                                                        </MenuItem>
                                                    }
                                                    </Select>
                                                    {Boolean(errors[item.key]) &&
                                                    <FormHelperText>{errors[item.key]}</FormHelperText>
                                                    }
                                                </FormControl>
                                                )}
                                                {item.field == "reference" && (
                                                <FormControl fullWidth variant="outlined" required={item?.validator?.required} error={Boolean(errors[item.key])}>
                                                    <InputLabel id="select-label">
                                                    {item.display_name || item.name}
                                                    </InputLabel>
                                                    <Select
                                                    label={item.display_name || item.name}
                                                    name={item.key}
                                                    value={formData[item.key]}
                                                    onChange={handleChange}
                                                    >
                                                    {item?.optionValues?.map((opt: any, optInd: number) => (
                                                        <MenuItem
                                                        key={opt[item.reference.column]}
                                                        value={opt[item.reference.column]}
                                                        >
                                                        {opt[item.reference.display] ||
                                                            opt[item.reference.column]}
                                                        </MenuItem>
                                                    ))}
                                                    {!(item?.optionValues?.length>0) && 
                                                        <MenuItem value="">
                                                        No records found
                                                        </MenuItem>
                                                    }
                                                    </Select>
                                                    {Boolean(errors[item.key]) &&
                                                    <FormHelperText>{errors[item.key]}</FormHelperText>
                                                    }
                                                </FormControl>
                                                )}
                                                {item.field == "date" && (
                                                <LocalizationProvider dateAdapter={AdapterDayjs}>
                                                    <DesktopDatePicker
                                                    className="w-100"
                                                    label={item.display_name || item.name}
                                                    value={formData[item.key]}
                                                    onChange={(date) => handleDateChange(date, item.key)}
                                                    slotProps={{ textField: { variant: "outlined", required: item?.validator?.required, error: Boolean(errors[item.key]), helperText: errors[item.key] } }}
                                                    />
                                                </LocalizationProvider>
                                                )}
                                                {item.field == "checkbox" && (
                                                <FormControlLabel
                                                    className="pt-2"
                                                    control={
                                                    <Checkbox
                                                        color="primary"
                                                        name={item.key}
                                                        checked={formData[item.key]}
                                                        onChange={handleChange}
                                                    />
                                                    }
                                                    label={item.display_name || item.name}
                                                />
                                                )}
                                            </Grid>
                                            ))}
                                        </>
                                        </Grid>
                                    </form>
                                }
                                {
                                    preview && 
                                    <>
                                    {
                                    fieldData.map((item: any, index) => (
                                        <div className="row mx-0 mt-3" key={index}>
                                            <div className="d-flex mb-2">
                                                <Typography component={'label'} variant={'subtitle2'} className="text-capitalize" sx={{ width: '200px' }}>{item.display_name || item.name}</Typography>
                                                <span className="fw-bold">
                                                {item.field == "reference" && getReference(item,formData[item.key])}
                                                {item.field !== "date" && item.field !== "reference" && item.field !== "checkbox" && formData[item.key]}
                                                {item.field == "date" && showDate(formData[item.key])}
                                                {item.field == "checkbox" && 
                                                <>{formData[item.key] ? 'Yes' : 'No'}</>
                                                }
                                                </span>
                                            </div>
                                        </div>
                                    ))
                                    }
                                    </>
                                }
                                </div>
                                <div className="text-end">
                                    <Button
                                    variant="contained"
                                    className="button-custom"
                                    onClick={onClose}
                                    color="inherit"
                                    >
                                    Cancel
                                    </Button>
                                    {
                                        preview && 
                                        <Button
                                        type="button"
                                        variant="contained"
                                        onClick={()=>{
                                            setPreview(!preview)
                                            router.push(`edit?page=${tableData?.tableFormat?.name}&id=${searchParams.get('id')}&pk=${searchParams.get('pk')}`)
                                            setTableData((prev:any) => {
                                                prev.title=`Edit ${prev?.tableFormat?.display_name || prev?.tableFormat?.name}`
                                                return prev
                                            })
                                        }}
                                        disabled={submitted}
                                        color="primary"
                                        className="button-custom ms-3"
                                        >
                                            Edit
                                        </Button>
                                    }
                                    {
                                        !preview && 
                                        <Button
                                        type="submit"
                                        variant="contained"
                                        onClick={handleSubmit}
                                        disabled={submitted}
                                        color="primary"
                                        className="button-custom ms-3"
                                        >
                                        Save
                                        </Button>
                                    }
                                </div>
                            </Typography>
                        </div>
                    </div>
                    ))}
                </div>
            </div>
        </div>
        </>
    );
};

export default AddFormPage;
