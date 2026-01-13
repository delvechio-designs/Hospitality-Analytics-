"use client";
import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Checkbox,
  FormControl,
  FormControlLabel,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  IconButton,
  Typography,
  FormHelperText,
} from "@mui/material";
import ClearIcon from "@mui/icons-material/Clear";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { SharedService } from "@/services/shared.service";
import { DesktopDatePicker } from "@mui/x-date-pickers";
import dayjs from "dayjs";
import * as _ from 'lodash';
import LoaderComponent from "../common/LoaderComponent";
import { showToast } from "../common/toast";

interface AddFormComponent {
  open: boolean;
  dialogData: any;
  onClose: () => void;
  onAddPost: () => void;
}

const AddForm: React.FC<AddFormComponent> = ({
  open,
  dialogData,
  onClose,
  onAddPost,
}) => {
  const [isLoading, setLoading] = useState(true);
  const [formData, setFormData] = useState<any>({});
  const [fieldData, setFieldData] = useState<any[]>([]);
  const [errors, setErrors] = useState<any>({});
  const [blurr, setBlurr] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [blurrFields, setBlurrFields] = useState({});

  useEffect(() => {
    // Reset form data when the dialog is opened
    if (dialogData) {
      setSubmitted(false)
      generateForm(dialogData);
      setErrors({})
    } else {
      setSubmitted(false)
      setLoading(false);
      setFormData({});
      setFieldData([]);
    }
  }, [dialogData]);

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
        ...{ roleMember: e.tableFormat.member && key?.toLowerCase()?.includes('role') },
      };
      if(formItem.roleMember && dialogData?.isOwner){
        formItem.session=true
      }
      if (
        !(formItem.session || formItem.primary || formItem.static) && formItem?.display &&
        ((e.action == "edit" && formItem.alterable) || e.action !== "edit")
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
          SharedService.prototype
            .get(`${formItem.reference.table}`)
            .then((data) => {
              refFlagLoaded += 1
              formItem.optionValues = data.data;
              if(formItem.roleMember){
                formItem.optionValues=formItem.optionValues.filter((item:any)=>{
                  return !(item[formItem.reference.display]?.toLowerCase()=='owner' || item[formItem.reference.column]?.toLowerCase()=='owner')
                })
              }
              setLoading(refFlag != refFlagLoaded);
            });
        }
        fieldsList.push(formItem);
      }
      setFieldData(fieldsList);
    }
    setFormData(form);
    setLoading(refFlag != refFlagLoaded);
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
        if (!value.trim()) {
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
    let formValue = SharedService.prototype.removeFieldWithNoValue(_.cloneDeep(formData))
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
    if (dialogData.action == 'add') {
      SharedService.prototype.post(`${dialogData?.template ? 'admin/' : ''}${dialogData.page}`, formValue).then(res => {
        onAddPost()
        setSubmitted(false)
      })
      .catch((error) => {
        setSubmitted(false)
        showToast(error.data?.message || error.data.error?.message, 'error')
      });
    }
    else if (dialogData.action == 'edit') {
      SharedService.prototype.put(`${dialogData?.template ? 'admin/' : ''}${dialogData.page}/${dialogData.data[dialogData.primaryKey]}`, formValue).then(res => {
        onAddPost()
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

  if (!fieldData.length) {  
    return (<Dialog open={open}  onClose={onClose} maxWidth="lg" fullWidth>
      <DialogTitle>
        <Grid container justifyContent="space-between" alignItems="center">
          <Typography component={'h5'} variant={'h6'} className="mb-0">
            {dialogData?.title || "Add form"}
          </Typography>
          <IconButton className="p-0" onClick={onClose}>
            <ClearIcon />
          </IconButton>
        </Grid>
      </DialogTitle>
      <div className="border-top p-4">
        <div className="col-12 alert alert-warning">No fields configured</div>
      </div>
    </Dialog>);
  }
  return (
    <>
      {isLoading && <LoaderComponent />}
      <Dialog open={open} onClose={onClose} maxWidth="lg" fullWidth>
        <DialogTitle>
          <Grid container justifyContent="space-between" alignItems="center">
            <Typography component={'h5'} variant={'h6'} className="mb-0">
              {dialogData?.title || "Add form"}
            </Typography>
            <IconButton className="p-0" onClick={onClose}>
              <ClearIcon />
            </IconButton>
          </Grid>
        </DialogTitle>
        <DialogContent className="p-4 border-top border-bottom">
          <form onSubmit={handleSubmit}>
            <Grid container spacing={2}>
              <>
                {fieldData.map((item: any, index) => (
                  <Grid item key={item.key} xs={(dialogData.template && item.key == 'template') ? 12 : 6}>
                    {item.field == "text" && !(dialogData.template && item.key == 'template') && (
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
                    {item.field == "text" && (dialogData.template && item.key == 'template') && (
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
        </DialogContent>{
          <DialogActions className="p-3 px-4">
            <Button
              variant="contained"
              onClick={onClose}
              color="inherit"
              className="button-custom"
            >
              Cancel
            </Button>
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
          </DialogActions>}
      </Dialog>
    </>
  );
};

export default AddForm;
