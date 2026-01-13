"use client";
import React, { useEffect, useState } from "react";
import Breadcrumbs from "@/components/common/breadCrumbs";
import { SharedService } from "@/services/shared.service";
import { Edit, Preview } from "@mui/icons-material";
import { Box, Button, FormControl, FormHelperText, InputLabel, List, ListItem, ListItemText, MenuItem, OutlinedInput, Select, Switch, TextField, Typography } from "@mui/material";
import * as _ from 'lodash';
import { showToast, ToastProvider } from "@/components/common/toast";
import { timeZones } from "@/constants/timezone";
import Autocomplete from '@mui/material/Autocomplete';
import { MuiChipsInput } from "mui-chips-input";
import { useRouter } from "next/navigation";
import TemplatesList from "@/components/modals/TemplatesList";
import LoaderComponent from "@/components/common/LoaderComponent";
import { useSearchParams } from "next/navigation";
import Image from "next/image";;

export default function ConfigurationPage() {
  const router = useRouter()
  const [isLoading, setLoading] = useState<any>(false)
  const tabList: any = { branding: 'Branding', weekly_report: 'Weekly Report', email_mfa: 'Email MFA' }
  const browserTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const timeZoneList = timeZones
  const weekDays = [
    { name: 'Monday', value: '1' },
    { name: 'Tuesday', value: '2' },
    { name: 'Wednesday', value: '3' },
    { name: 'Thursday', value: '4' },
    { name: 'Friday', value: '5' },
    { name: 'Saturday', value: '6' },
    { name: 'Sunday', value: '7' }
  ]
  const sharedService = SharedService.prototype
  const [tab, setTab] = useState('branding')
  const [editFlag, setEditFlag] = useState(false)
  const [invalidEmails, setInvalidEmails] = useState(false)
  const [brandingConfig, setBranding] = useState<any>({
    branding: {
      primary_color: '#2d6bcf',
      primary_button_color: '#2d6bcf',
    },
    logo: ''
  })
  const [reportConfig, setReportConfig] = useState<any>({
    enabled: false,
    dow: '5',
    timezone: '',
    timezone_id: browserTimeZone || '',
    time: { hour: 18, minute: 0 },
    emails: []
  })
  const [reportTime, setReportTime] = useState<any>({})
  const [configData, setConfigData] = useState<any>()
  const [mfaEnabled, setMfaEnabled] = useState(false)
  const [repo, setRepo] = useState<any>({});
  const [isTemplatePreviewOpen, setTemplatePreviewOpen] = useState(false);
  const [init, setInit] = useState(true);
  const [templatePreviewData, setTemplatePreviewData] = useState<any>({});
  const closeTemplatePreview = () => {
    setTemplatePreviewData(null)
    setTemplatePreviewOpen(false)
  }
  const searchParams = useSearchParams()
  const searchPage = searchParams?.get('page')

  useEffect(() => {
    if (browserTimeZone) {
      const timeZoneExists = timeZoneList.some((timezone) => timezone.name === browserTimeZone);
      // If browser timezone doesn't exist, add it to the list at the 0th place
      if (!timeZoneExists) {
        const offsetMinutes = new Date().toLocaleString('en', { timeZone: browserTimeZone, timeZoneName: 'short' }).split(' ')[2];
        const offsetSign = offsetMinutes.charAt(0) === '+' || offsetMinutes.charAt(0) === '-' ? offsetMinutes.charAt(0) : '';
        const offsetHours = offsetMinutes.slice(1, 3);
        const offsetMinutesPart = offsetMinutes.slice(4, 6);
        const offset = `${offsetSign}${offsetHours}:${offsetMinutesPart}`;
        timeZoneList.unshift({ offset, name: browserTimeZone });
      }
    }
  }, [browserTimeZone, reportConfig.timezone_id, timeZoneList]);
  
  useEffect(() => {
    if (reportConfig.timezone_id === '') {
      setReportConfig((prevState: any) => ({ ...prevState, timezone_id: browserTimeZone }));
    }
  }, [reportConfig.timezone_id, browserTimeZone]);
  

  const openTemplates = () => {
    let dialogObject: any = {
      action: 'add',
      title: `Report Templates`,
    }
    setTemplatePreviewData(dialogObject)
    setTemplatePreviewOpen(true);
  }

  useEffect(() => {
    if(searchPage){
      setTab(searchPage)
    }
  },[searchPage])

  useEffect(() => {
    if (init) {
      loadCustomization()
    }
    setInit(false)
  }, [init])

  const loadCustomization = () => {
    setLoading(true)
    sharedService.get('configuration').then((res: any) => {
      setConfigData(res.data)
      setLoading(false)
    }).catch(error => {
      showToast(error.data?.message || error.data.error?.message, 'error')
      setLoading(false)
    })
  }

  const colorChange = (e: any, key: string) => {
    let theme: any = _.cloneDeep(brandingConfig)
    theme.branding = theme.branding || {
      primary_color: '#2d6bcf',
      primary_button_color: '#2d6bcf',
    }
    theme.branding[key] = e.target.value
    setBranding(theme)
  }

  const handleTabClick = (val: string) => {
    setTab(val)
    router.push(`/configuration?page=${val}`)
    if (configData) {
      reset()
      setEditFlag(false)
    }
  }

  const toggleEditFlagMode = () => {
    reset()
    setEditFlag(!editFlag)
  }

  const reset = () => {
    if (Object.keys(configData?.tenant?.customization || {}).length !== 0) {
      setBranding(_.cloneDeep(configData?.tenant?.customization))
    }
    let report = (configData?.tenant?.customization?.reports?.[0] || {
      enabled: false,
      dow: '5',
      timezone: '',
      timezone_id: '',
      time: { hour: 18, minute: 0 },
      emails: []
    })
    setReportConfig(_.cloneDeep(report))
    let reportStartTime = `${report?.time?.hour ? (report?.time?.hour > 10 ? report?.time?.hour : ('0' + report?.time?.hour)) : '18'}:${report?.time?.minute ? (report?.time?.minute > 10 ? report?.time?.minute : ('0' + report?.time?.minute)) : '00'}`
    setReportTime(reportStartTime)
    setMfaEnabled(_.cloneDeep(configData?.tenant?.mfa_enabled ? true : false))
  }
  useEffect(() => {
    if (configData) {
      reset()
    }
  }, [configData])

  const updateCustomization = (report: boolean = false) => {
    let updatedBranding: any = {
      branding: brandingConfig.branding,
      logo: brandingConfig.logo
    }
    if (configData.tenant?.reports?.[0].timezone_id) {
      updatedBranding.reports = [configData.tenant?.reports?.[0]]
    } else {
      updatedBranding.reports = [reportConfig]
    }
    let config = _.cloneDeep(configData)
    updatedBranding = sharedService.removeFieldWithNoValue(updatedBranding)
    sharedService.put('tenant/customization', updatedBranding).then(
      (res) => {
        config.tenant = { ...config.tenant.customization, ...updatedBranding }
        setConfigData(config)
        setEditFlag(false)
        if (!report) {
          window.location.reload()
        }
        else{
          loadCustomization()
        }
      }
    ).catch ((error: any) =>{
      // Handle the error here
      showToast(error.data?.message || error.data.error?.message, 'error')
    })
  }

  const onLogoUpload = (e: any) => {
    const inputElement = e.target as HTMLInputElement
    if (inputElement.files && inputElement.files.length > 0) {
      const file = inputElement.files[0]
      let logoUrl:FormData = new FormData()
      logoUrl.append('file',file);
      sharedService.post('upload/media',logoUrl).then(res=>{
        console.log(res)
        let theme: any = _.cloneDeep(brandingConfig)
        theme.logo = res.url || ''
        setBranding(theme)
      })
    }
  }

  const handleChangeTimezone = (value: any) => {
    let week_report = _.cloneDeep(reportConfig)
    let val = value?.name
    week_report.timezone_id = val
    let timezone = timeZoneList.find(item => (item?.name == val))
    week_report.timezone = timezone?.offset || ''
    setReportConfig(_.cloneDeep(week_report))
    setRepo(_.cloneDeep(week_report))
  }

  const handleChangeDOW = (e: any) => {
    let week_report = _.cloneDeep(reportConfig)
    let val = e.target.value
    week_report.dow = val
    setReportConfig(week_report)
  }

  const handleChangeRtime = (e: any) => {
    let week_report = _.cloneDeep(reportConfig)
    week_report.time = week_report.time || {}
    let val = e.target.value
    const [h, m] = val.split(':')
    week_report.time.hour = Number(h)
    week_report.time.minute = Number(m)
    setReportTime(val)
    setReportConfig(week_report)
  }

  const handleEmailsChange = (emails: any[]) => {
    let week_report = _.cloneDeep(reportConfig)
    week_report.emails = emails
    setReportConfig(week_report)
    setInvalidEmails(validateEmail(emails))
  }

  const validateEmail = (mail_list: string[]) => {
    let re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    let invalid = false
    mail_list.forEach((email: string) => {
      invalid = invalid || !(re.test(String(email).toLowerCase()));
    })
    return invalid
  }

  const formatAMPM = (data: any) => {
    let hours = data?.hour;
    let minutes = data?.minute;
    let ampm = hours >= 12 ? 'pm' : 'am';
    hours = hours % 12;
    hours = hours ? hours : 12; // the hour '0' should be '12'
    minutes = minutes < 10 ? '0' + minutes : minutes;
    let strTime = hours + ':' + minutes + ' ' + ampm;
    return (data.hour || data.minute) ? strTime : '';
  }

  const updateMFA = () => {
    let urlPath = mfaEnabled ? 'mfa/enable' : 'mfa/disable'
    sharedService.put(urlPath, {}).then(
      res => {
        let config = _.cloneDeep(configData)
        config.tenant = config.tenant || {}
        config.tenant.mfa_enabled = mfaEnabled
        setEditFlag(false)
        setConfigData(config)
      }
    ).catch((error) => {
      showToast(error.data?.message || error.data.error?.message, 'error')
    });
  }

  return (
    <Typography component={'div'} style={{ display: "flex" }}>
      {
        isLoading &&
        <LoaderComponent />
      }
      <div style={{ flex: 1 }}>
        <div className="row" style={{ display: "flex", maxWidth: "100vw" }}>
          <div className="col-xl-2 col-md-3 h-100 border-end pe-0" style={{ minHeight: 'calc(100vh - 80px)' }}>
            <List style={{ width: "100%" }} className="custom-ui-sidebar">
              <ListItem
                className={`${tab == "branding" ? "bg-primary-n text-light" : ""} py-0`}
                style={{ width: "100%" }}
                onClick={() => handleTabClick("branding")}
                button
              >
                <ListItemText
                  primary={
                    <span style={{ fontWeight: "600" }}> Branding </span>
                  }
                />
              </ListItem>
              <ListItem
                className={`${tab == "weekly_report" ? "bg-primary-n text-light" : ""} py-0`}
                style={{ width: "100%" }}
                onClick={() => handleTabClick("weekly_report")}
                button
              >
                <ListItemText
                  primary={
                    <span style={{ fontWeight: "600" }}> Weekly report </span>
                  }
                />
              </ListItem>
              <ListItem
                className={`${tab == "email_mfa" ? "bg-primary-n text-light" : ""} py-0`}
                style={{ width: "100%" }}
                onClick={() => handleTabClick("email_mfa")}
                button
              >
                <ListItemText
                  primary={
                    <span style={{ fontWeight: "600" }}> Email MFA </span>
                  }
                />
              </ListItem>
            </List>
          </div>
          <div className="col-xl-10 col-md-9 py-2">
            <Breadcrumbs items={[
              {
                label: 'Home',
                link: '/settings'
              },
              {
                label: `${tabList[tab]}`,
                link: '/configuration'
              }
            ]} />
            <div className="mb-5"></div>
            {tab == 'branding' &&
              <div className="container">
                <div className="card custom-card p-4 mb-4">
                  <div className="row mb-2 align-items-center">
                    <div className="col">
                      <div className="stick-top">
                        <Typography component={'h2'} variant={'h6'}>Branding</Typography>
                      </div>
                    </div>
                    <div className="col-auto">
                      <div className="ms-3">
                        {
                          !editFlag &&
                          <Button variant="contained" startIcon={<Edit />} color="primary" className="button-custom text-capitalize" onClick={toggleEditFlagMode} disabled={editFlag} >
                            Edit
                          </Button>
                        }
                        {
                          editFlag &&
                          <>
                            <Button variant="contained" color="primary" className="button-custom text-capitalize ms-3" onClick={() => updateCustomization(false)}>
                              Save
                            </Button>
                            <Button variant="contained" color="inherit" className="button-custom text-capitalize ms-3" onClick={toggleEditFlagMode}>
                              Cancel
                            </Button>
                          </>
                        }

                      </div>
                    </div>

                    {
                      !editFlag &&
                      <div className="color-display">
                        <div className="row mx-0 mt-3">
                          <div className="col-md-3 mb-2 align-self-center">
                            <Typography component={'label'} variant={'subtitle2'} className="text-capitalize">Primary color</Typography>
                          </div>
                          <div className="col-md-9 mb-2">
                            <span className="p-2 d-block textfield" style={{ borderRadius: '8px', width: '50%', background: brandingConfig?.branding?.primary_color }}></span>
                          </div>

                          <div className="col-md-3 mb-2 align-self-center">
                            <Typography component={'label'} variant={'subtitle2'} className="text-capitalize">Primary button color</Typography>
                          </div>
                          <div className="col-md-9 mb-2">
                            <span className="p-2 d-block textfield" style={{ borderRadius: '8px', width: '50%', background: brandingConfig?.branding?.primary_button_color }}></span>
                          </div>

                          <div className="col-md-3 mb-2 align-self-center">
                            <Typography component={'label'} variant={'subtitle2'} className="text-capitalize">Brand logo</Typography>
                          </div>
                          <div className="col-md-9 mb-2">
                            {brandingConfig?.logo &&
                              <div className="img p-2 d-block textfield">
                                <Image src={brandingConfig?.logo} alt="Brand Logo" width={80} height={80} />
                              </div>
                            }
                            {
                              !(Boolean(brandingConfig?.logo)) &&
                              <Typography component={'label'} variant={'subtitle2'}>
                                <strong className="ps-3 text-dark"> - </strong>
                              </Typography>
                            }
                          </div>

                        </div>
                      </div>
                    }
                    {editFlag &&
                      <div className="row mx-0 mt-3">
                        <div className="col-md-3 mb-2 align-self-center">
                          <Typography component={'label'} variant={'subtitle2'} htmlFor="primary_color" className="form-label">Primary color</Typography>
                        </div>
                        <div className="col-md-9 mb-2">
                          <TextField
                            hiddenLabel
                            className="w-50"
                            type={'color'}
                            value={brandingConfig?.branding?.primary_color}
                            onChange={(e) => { colorChange(e, 'primary_color') }}
                          />
                        </div>
                        <div className="col-md-3 mb-2 align-self-center">
                          <Typography component={'label'} variant={'subtitle2'} htmlFor="primary_button_color" className="form-label">Primary button color</Typography>
                        </div>
                        <div className="col-md-9 mb-2">
                          <TextField
                            hiddenLabel
                            className="w-50"
                            type={'color'}
                            value={brandingConfig?.branding?.primary_button_color}
                            onChange={(e) => { colorChange(e, 'primary_button_color') }}
                          />
                        </div>
                        <div className="col-md-3 mb-2 align-self-center">
                          <Typography component={'label'} variant={'subtitle2'} className="text-capitalize inp-text">Brand logo</Typography>
                        </div>
                        <div className="col-md-9 mb-2">
                          {brandingConfig?.logo &&
                            <div className="img p-2 d-block textfield">
                              <Image src={brandingConfig?.logo} alt="Brand Logo" width={80} height={80} />
                            </div>
                          }
                          {
                            editFlag &&

                            <div className="upload-btn-wrapper ml-3 mt-2">
                              <Button
                                className="button-custom"
                                variant="contained"
                                component="label"
                              >
                                Upload File
                                <input
                                  type="file"
                                  accept="image/png" id="pdf_logo" name="pdf_logo" onChange={onLogoUpload}
                                  hidden
                                />
                              </Button>
                            </div>
                          }
                        </div>
                      </div>
                    }
                  </div>
                </div>
              </div>
            }
            {tab == 'weekly_report' &&
              <div className="container">
                <div className="card custom-card p-4 mb-4">
                  <div className="row mb-2 align-items-center">
                    <div className="col">
                      <div className="stick-top">
                        <Typography component={'h2'} variant={'h6'}>Weekly report</Typography>
                      </div>
                    </div>
                    <div className="col-auto">
                      <div className="ms-3">
                        <Button variant="contained" startIcon={<Preview />} color="primary" className="button-custom text-capitalize" onClick={openTemplates} disabled={editFlag} >
                          Preview Template
                        </Button>
                        {
                          !editFlag &&
                          <Button variant="contained" startIcon={<Edit />} color="primary" className="button-custom text-capitalize ms-3" onClick={toggleEditFlagMode} disabled={editFlag} >
                            Edit
                          </Button>
                        }
                        {
                          editFlag &&
                          <>
                            <Button variant="contained" color="primary" disabled={!reportConfig.timezone_id || invalidEmails} className="button-custom text-capitalize ms-3" onClick={() => updateCustomization(true)}>
                              Save
                            </Button>
                            <Button variant="contained" color="inherit" className="button-custom text-capitalize ms-3" onClick={toggleEditFlagMode}>
                              Cancel
                            </Button>
                          </>
                        }
                      </div>
                    </div>
                    {
                      !editFlag &&
                      <div className="color-display">
                        <div className="row mx-0 mt-3">
                          <div className="col-md-3 mb-2 align-self-center">
                            <Typography component={'label'} variant={'subtitle2'} className="text-capitalize">Enabled</Typography>
                          </div>
                          <div className="col-md-9 mb-2 fw-bold">
                            <span>{reportConfig?.enabled ? 'Yes' : 'No'}</span>
                          </div>

                          <div className="col-md-3 mb-2 align-self-center">
                            <Typography component={'label'} variant={'subtitle2'} className="text-capitalize">Email Schedule</Typography>
                          </div>
                          <div className="col-md-9 mb-2 fw-bold">
                            <span className="pe-3">{weekDays.find(item => (item.value == reportConfig?.dow))?.name || ''}</span>
                            <span className="pe-3">{formatAMPM(reportConfig?.time)}</span>
                            <span>{repo.timezone_id || reportConfig?.timezone_id}</span>
                          </div>

                          <div className="col-md-3 mb-2 align-self-center">
                            <Typography component={'label'} variant={'subtitle2'} className="text-capitalize">Reciepient Emails</Typography>
                          </div>
                          <div className="col-md-9 mb-2">
                            {
                              reportConfig?.emails?.map((email: any, index: number) =>
                              (<div key={index} className="badge bg-secondary me-2 mb-1" >
                                <span> {email} </span>
                              </div>)
                              )
                            }
                            {
                              !(Boolean(reportConfig?.emails?.length)) &&
                              <div className="read-data mr-2 mb-1">
                                <strong> - </strong>
                              </div>
                            }
                          </div>
                        </div>
                      </div>
                    }

                    {
                      editFlag &&
                      <div className="color-display">
                        <div className="row mx-0 mt-3">
                          <div className="col-md-3 mb-2 align-self-center">
                            <Typography component={'label'} variant={'subtitle2'} className="text-capitalize">Enabled</Typography>
                          </div>
                          <div className="col-md-9 mb-2 fw-bold">
                            <Switch name="enabled" checked={reportConfig.enabled} onChange={() => {(setReportConfig((prev: any) => ({ ...prev, ...{ enabled: !(prev.enabled) } })))}} />
                          </div>

                          <div className="col-md-3 mb-2 align-self-center">
                            <Typography component={'label'} variant={'subtitle2'} className="text-capitalize">Email Schedule</Typography>
                          </div>
                          <div className="col-md-9 mb-2 row mx-0 px-0 fw-bold">
                            <div className="col-4">
                              <FormControl fullWidth variant="outlined">
                                <Select
                                  value={reportConfig?.dow}
                                  onChange={handleChangeDOW}
                                >
                                  {weekDays?.map((day: any, optInd: number) => (
                                    <MenuItem key={optInd} value={day.value}>
                                      {day.name}
                                    </MenuItem>
                                  ))}
                                </Select>
                              </FormControl>
                            </div>
                            <div className="col-4">
                              <TextField
                                fullWidth
                                type={'time'}
                                value={reportTime}
                                onChange={handleChangeRtime}
                              />
                            </div>
                            <div className="col-4">
                              <FormControl fullWidth variant="outlined">
                                <Autocomplete
                                  id="country-select-demo"
                                  onChange={(event, value) => handleChangeTimezone(value)}
                                  options={timeZoneList}
                                  value={
                                    timeZoneList.find(option => option.name === repo.timezone_id) ||
                                    timeZoneList.find(option => option.name === reportConfig.timezone_id) ||
                                    null
                                  }
                                  autoHighlight
                                  getOptionLabel={(option) => option.name}
                                  renderOption={(props, option) => (
                                    <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                                      {option.name}
                                    </Box>
                                  )}
                                  renderInput={(params) => (
                                    <TextField
                                      {...params}
                                      label="Time Zone"
                                      inputProps={{
                                        ...params.inputProps,
                                        autoComplete: 'new-password', // disable autocomplete and autofill
                                      }}
                                    />
                                  )}
                                />
                              </FormControl>
                            </div>
                          </div>

                          <div className="col-md-3 mb-2 align-self-center">
                            <Typography component={'label'} variant={'subtitle2'} className="text-capitalize">Reciepient Emails</Typography>
                          </div>
                          <div className="col-md-9 mb-2">
                            <MuiChipsInput fullWidth value={reportConfig.emails} onChange={handleEmailsChange} />
                            {invalidEmails &&
                              <FormHelperText className="Mui-error">Please checke and enter correct email address.</FormHelperText>
                            }
                          </div>
                        </div>
                      </div>
                    }

                  </div>
                </div>
              </div>
            }
            {tab == 'email_mfa' &&
              <div className="container">
                <div className="card custom-card p-4 mb-4">
                  <div className="row mb-2 align-items-center">
                    <div className="col">
                      <div className="stick-top">
                        <Typography component={'h2'} variant={'h6'}>Email MFA Configuration</Typography>
                      </div>
                    </div>
                    <div className="col-auto">
                      <div className="ms-3">
                        {
                          !editFlag &&
                          <Button variant="contained" startIcon={<Edit />} color="primary" className="button-custom text-capitalize ms-3" onClick={toggleEditFlagMode} disabled={editFlag} >
                            Edit
                          </Button>
                        }
                        {
                          editFlag &&
                          <>
                            <Button variant="contained" color="primary" className="button-custom text-capitalize ms-3" onClick={() => updateMFA()}>
                              Save
                            </Button>
                            <Button variant="contained" color="inherit" className="button-custom text-capitalize ms-3" onClick={toggleEditFlagMode}>
                              Cancel
                            </Button>
                          </>
                        }
                      </div>
                    </div>
                    {
                      !editFlag &&
                      <div className="color-display">
                        <div className="row mx-0 mt-3">
                          <div className="col-md-3 mb-2 align-self-center">
                            <Typography component={'label'} variant={'subtitle2'} className="text-capitalize">Enabled</Typography>
                          </div>
                          <div className="col-md-9 mb-2 fw-bold">
                            <span>{mfaEnabled ? 'Yes' : 'No'}</span>
                          </div>
                        </div>
                      </div>
                    }

                    {
                      editFlag &&
                      <div className="color-display">
                        <div className="row mx-0 mt-3">
                          <div className="col-md-3 mb-2 align-self-center">
                            <Typography component={'label'} variant={'subtitle2'} className="text-capitalize">Enabled</Typography>
                          </div>
                          <div className="col-md-9 mb-2 fw-bold">
                            <Switch name="enabled" checked={mfaEnabled} onChange={() => (setMfaEnabled((prev: any) => (!prev)))} />
                          </div>
                        </div>
                      </div>
                    }

                  </div>
                </div>
              </div>
            }
          </div>
        </div>
      </div>
      <TemplatesList open={isTemplatePreviewOpen} dialogData={templatePreviewData} onClose={closeTemplatePreview} />
    </Typography>
  );
}
