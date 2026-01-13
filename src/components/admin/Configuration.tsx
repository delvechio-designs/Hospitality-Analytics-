'use client'

import axiosInterceptor from "@/interceptors/axiosInterceptor";
import { SharedService } from "@/services/shared.service";
import { Info } from "@mui/icons-material";
import { Box, Button, List, ListItem, ListItemText, TextField, Typography } from "@mui/material";
import _ from "lodash";
import { useEffect, useState } from "react";
import LoaderComponent from "../common/LoaderComponent";
import { showToast } from "../common/toast";
import './admin.css';
import TemplatesTable from "./TemplatesTable";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";

interface FieldValues {
  [key: string]: string;
}

interface AdminConfigurationProps {
  brandLogo: string;
}

const AdminConfiguration: React.FC<AdminConfigurationProps> = ({ brandLogo }) => {
  const sharedService = SharedService.prototype;
  const [tab, setTab] = useState<string>('email_config');
  const [isLoading, setLoading] = useState<any>(false);
  const [formErrors, setFormErrors] = useState({
    domain: '',
    apikey: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [fieldValues, setFieldValues] = useState<FieldValues>({
    domain: '',
    apikey: '',
  });
  const [configData, setConfigData] = useState<any>({});
  const [configEmail, setConfigEmail] = useState<any>({});
  const [editConfig, setEditConfig] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const searchPage = searchParams?.get('tab');

  const handleChange = (e: any, eventType: string) => {
    const { name, value } = e.currentTarget;
    const trimmedValue = value.trim();
    const newErrors = { ...formErrors };

    if (eventType === 'focus') {
      newErrors[name as keyof typeof formErrors] = '';
    } else if (eventType === 'change') {
      if (name === 'domain') {
        newErrors.domain = trimmedValue ? '' : 'Domain is required';
      } else if (name === 'apikey') {
        newErrors.apikey = trimmedValue ? '' : 'API key is required';
        if (!newErrors.apikey) {
          if (trimmedValue.includes(' ')) {
            newErrors.apikey = 'API key should not contain spaces';
          } else if (!trimmedValue.startsWith('SG')) {
            newErrors.apikey = 'API key should start with "SG.****"';
          }
        }
      }
    }
    setFieldValues(prevAllValues => ({
      ...prevAllValues,
      [name]: trimmedValue
    }));
    setFormErrors(newErrors);
  };

  const validateForm = (form: any) => {
    const newErrors = { ...formErrors };
    for (let key of Object.keys(form)) {
      if (key === 'domain') {
        newErrors.domain = form[key] ? '' : 'Domain is required';
      } else if (key === 'apikey') {
        newErrors.apikey = form[key] ? '' : 'API key is required';
        if (!newErrors.apikey) {
          if (form[key]?.includes(' ')) {
            newErrors.apikey = 'API key should not contain spaces';
          } else if (!form[key]?.startsWith('SG')) {
            newErrors.apikey = 'API key should start with "SG.****"';
          }
        }
      }
    }
    setFormErrors(newErrors);
    return newErrors;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    const formData = new FormData(event.currentTarget);
    const allValues: any = {};
    formData.forEach((value, key) => {
      allValues[key] = value;
    });
    if (validateForm(allValues)) {
      return;
    }
    try {
      const response = await axiosInterceptor.put(`admin/gen_configuration/${configData.uuid}`, { config: JSON.stringify(allValues) });
      let res: any = response.data;
      setSubmitted(false);
      showToast(res?.message, 'success');
      setEditConfig(false);
      getConfig();
    } catch (error: any) {
      showToast(error.data?.message || error.data.error?.message, 'error');
      setSubmitted(false);
    }
  };

  const getConfig = () => {
    setLoading(true);
    sharedService.get('admin/gen_configuration', {}).then(
      (res: any) => {
        let config = res.data?.[0];
        const email_config: any = JSON.parse(config.config || '{}');
        setFieldValues({ domain: email_config.domain, apikey: '' });
        setConfigEmail(email_config);
        setConfigData(config);
        setLoading(false);
      }
    ).catch(err => {
      setLoading(false);
    });
  };

  useEffect(() => {
    getConfig();
  }, []);

  const handleTabClick = (tab: string) => {
    router.push(`/admin?page=configuration&&tab=${tab}`);
    setTab(tab);
  };

  useEffect(() => {
    if (searchPage === 'templates') {
      setTab(searchPage);
    } else {
      setTab('email_config');
    }
  }, [searchPage]);

  if (isLoading) {
    return (
      <LoaderComponent />
    );
  }

  return (
    <div style={{ display: 'flex' }}>
      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', maxWidth: '100vw' }}>
          {isLoading && <LoaderComponent />}
          {!isLoading &&
            <div className="row w-100 mx-0">
              <Typography
                component={'div'}
                className="col-xl-2 col-md-3 h-100 border-end px-0"
                style={{ minHeight: 'calc(100vh - 150px)' }}
              >
                <div className="brand-logo-container mb-4">
                  <Image src={brandLogo} alt="Brand Logo" width={120} height={60} />
                </div>
                <List style={{ width: "100%" }} className="custom-ui-sidebar">
                  <ListItem className={`${tab === 'email_config' ? 'bg-primary-n text-light' : ''} py-0`} style={{ width: "100%" }} onClick={() => handleTabClick('email_config')} button>
                    <ListItemText primary={<span style={{ fontWeight: '600' }}> Email Configuration </span>} />
                  </ListItem>
                  <ListItem className={`${tab === 'templates' ? 'bg-primary-n text-light' : ''} py-0`} style={{ width: "100%" }} onClick={() => handleTabClick('templates')} button>
                    <ListItemText primary={<span style={{ fontWeight: '600' }}> Templates </span>} />
                  </ListItem>
                </List>
              </Typography>
              <div className="col-xl-10 col-md-9 py-2">
                {tab === 'email_config' &&
                  <>
                    <div className="container mt-4 mx-auto col-8">
                      <div className="card custom-card p-3">
                        <div className="w-100 d-flex align-items-center mb-4" style={{ justifyContent: 'space-between' }}>
                          <div className="d-flex">
                            <Typography component={'h3'} variant={'h6'} className="fw-bold mb-0 px-2">Sendgrid Configuration</Typography>
                            <Typography component={'a'} color='primary' className="d-flex align-items-center" href="https://docs.sendgrid.com/for-developers/sending-email/integrating-with-the-smtp-api" target="_blank">
                              <Info />
                            </Typography>
                          </div>
                          {!editConfig &&
                            <div className="m-2 text-end">
                              <Button
                                fullWidth
                                variant="contained"
                                className="button-custom"
                                onClick={() => setEditConfig(true)}
                              >
                                Edit
                              </Button>
                            </div>
                          }
                        </div>
                        {!editConfig ? (
                          <div className="color-display">
                            <div className="row mx-0 mt-3">
                              <div className="d-flex mb-4">
                                <Typography component={'label'} variant={'subtitle2'} className="text-capitalize" sx={{ width: '200px' }}>Domain Address :</Typography>
                                <span className="fw-bold">{fieldValues?.domain || '-'}</span>
                              </div>
                              <div className="d-flex mb-4">
                                <Typography component={'label'} variant={'subtitle2'} className="text-capitalize" sx={{ width: '200px' }}>API KEY :</Typography>
                                <span className="fw-bold ml-3" style={{ position: 'relative' }}>
                                  <span className="masked-api-key">
                                    {configEmail?.apikey ? '**** ****' : '-'}
                                  </span>
                                </span>
                              </div>
                            </div>
                          </div>
                        ) : (
                          <Box component="form" noValidate onSubmit={handleSubmit} sx={{ mt: 1 }}>
                            <div className="row mx-0">
                              <div className="col-md-6">
                                <TextField
                                  margin="normal"
                                  required
                                  fullWidth
                                  id="domain"
                                  label="Domain Address"
                                  name="domain"
                                  onFocus={(e) => handleChange(e, 'focus')}
                                  onChange={(e) => handleChange(e, 'change')}
                                  error={!!formErrors.domain}
                                  helperText={formErrors.domain}
                                  value={fieldValues?.domain}
                                  autoFocus
                                />
                              </div>
                              <div className="col-md-6">
                                <TextField
                                  margin="normal"
                                  required
                                  fullWidth
                                  id="apikey"
                                  label="API key"
                                  name="apikey"
                                  onFocus={(e) => handleChange(e, 'focus')}
                                  onChange={(e) => handleChange(e, 'change')}
                                  error={!!formErrors.apikey}
                                  helperText={formErrors.apikey}
                                  value={fieldValues?.apikey}
                                  autoFocus
                                />
                              </div>
                              <div className="col-12 text-end">
                                <Button
                                  type="submit"
                                  variant="contained"
                                  className="button-custom"
                                  disabled={Boolean(formErrors.apikey) || Boolean(formErrors.domain)}
                                  sx={{ mt: 3, mb: 2 }}
                                >
                                  Save
                                </Button>
                                <Button variant="contained" color="inherit" className="button-custom text-capitalize ms-3" onClick={() => setEditConfig(false)}>
                                  Cancel
                                </Button>
                              </div>
                            </div>
                          </Box>
                        )}
                      </div>
                    </div>
                  </>
                }
                {tab === 'templates' &&
                  <>
                    <TemplatesTable />
                  </>
                }
              </div>
            </div>
          }
        </div>
      </div>
    </div>
  )
}

export default AdminConfiguration;
