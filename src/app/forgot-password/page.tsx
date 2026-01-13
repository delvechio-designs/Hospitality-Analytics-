'use client'
import * as React from 'react';
import Button from '@mui/material/Button';
import CssBaseline from '@mui/material/CssBaseline';
import TextField from '@mui/material/TextField';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import loginBg from "../../../public/images/login-bg.svg";
import Image from 'next/image';
import axiosInterceptor from '@/interceptors/axiosInterceptor';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Link, Paper } from '@mui/material';
import { showToast } from '@/components/common/toast';
import { SharedService } from '@/services/shared.service';
import { ArrowBack } from '@mui/icons-material';

interface FieldValues {
  [key: string]: string;
}

export default function LoginPage() {
  const router: any = useRouter()
  const [formErrors, setFormErrors] = useState({
    email: '',
  });
  const [submitted, setSubmitted] = useState(false)
  const [fieldValues, setFieldValues] = useState<FieldValues>({
    email: '',
  });
  const sharedService = SharedService.prototype

  const handleChange = (e: any, eventType: string) => {
    const { name, value } = e.currentTarget;
    const trimmedValue = value.trim();
    const newErrors = { ...formErrors };

    // Email validation (basic format)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (eventType === 'focus') {
      // Clear errors on focus
      newErrors[name as keyof typeof formErrors] = '';
    } else if (eventType === 'change') {
      if (name === 'email') {
        newErrors.email = trimmedValue ? '' : 'email is required'
        if (trimmedValue) {
          newErrors.email = emailRegex.test(trimmedValue) ? '' : 'Please enter the correct email, this email not valid.'
        }
      }
    }
    setFieldValues(prevAllValues => ({
      ...prevAllValues,
      [name]: trimmedValue
    }));
    setFormErrors(newErrors);
  };

  const validateForm = (formData: any) => {
    let valid = true;
    const newErrors = { ...formErrors };

    // Email validation (basic format)
    const emailRegex = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'email is required';
      valid = false;
    }
    else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter the correct email, this email not valid.';
      valid = false;
    } else {
      newErrors.email = '';
    }

    setFormErrors(newErrors);
    return valid;
  };
  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true)
    const formData = new FormData(event.currentTarget);
    const allValues: any = {};
    formData.forEach((value, key) => {
      allValues[key] = value;
    });
    if (validateForm(allValues)) {
      try {
        const response = await axiosInterceptor.post('forgot/password', allValues);
        let res: any = response.data
        localStorage.setItem('forgotFormEmail', allValues.email)
        setSubmitted(false)
        showToast(res?.message, 'success')
        router.push('/reset-password')
      } catch (error: any) {
        // Handle the error here
        showToast(error.data?.message || error.data.error?.message, 'error')
        setSubmitted(false)
      }
    }
    else {
      setSubmitted(false)
    }
  };

  React.useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
        // Token found, redirect to home page
        router.replace('/settings');
    }
    else{
      sharedService.resetData()
    }
  }, []);


  return (
    <>
      <Grid container component="main" sx={{ height: '100vh' }}>
        {/* <CssBaseline />
        <Grid
          item
          xs={0}
          sm={0}
          display={{ xs: "none", sm: "none", md: "flex" }}
          md={7}
          lg={9}
          sx={{
            py: 8,
            px: 4,
            flexDirection: 'column',
            alignItems: 'center',
          }}
          className='bg-gradient'
        >
          <Image src={loginBg} alt="Login bg" style={{ maxWidth: "500px", minWidth: '250px', width: '100%', height: 'auto' }} priority />
        </Grid> */}
        <div className='w-100 d-flex justify-content-center'>
        <Grid item xs={12} sm={6} md={3} component={Paper} style={{boxShadow: 'none'}}>
          <Box
            sx={{
              my: 12,
              mx: 4,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            {
              Boolean(sharedService.logoUrl) && 
              <div className="logo-show-container" style={{backgroundImage:`url(${sharedService.logoUrl})`}}></div>
            }
            {
              !Boolean(sharedService.logoUrl) && 
              <div className="logo-show-container"></div>
            }
            <Typography component="h2" variant='h4' className='w-100 fw-bold text-center mb-3'>
              Forgot password?
            </Typography>
            <Typography component="p" variant='subtitle2' className='w-100 text-center text-muted mb-3'>
              No worries! Just enter your email, and <br/> we&apos;ll assist you.
            </Typography>
            <Box component="form" noValidate onSubmit={handleSubmit} sx={{ mt: 1 }}>
              <TextField
                margin="normal"
                required
                fullWidth
                id="email"
                label="Email Address"
                name="email"
                onFocus={(e) => handleChange(e, 'focus')}
                onChange={(e) => handleChange(e, 'change')}
                error={!!formErrors.email}
                helperText={formErrors.email}
                value={fieldValues?.email}
                autoFocus
              />
              <Button
                className="button-custom"
                type="submit"
                fullWidth
                variant="contained"
                disabled={submitted}
                sx={{ mt: 3, mb: 2 }}
              >
                Reset password
              </Button>
              <Button
                className="button-custom default-btn"
                fullWidth
                variant="contained"
                color='inherit'
                onClick={()=>router.push('/login')}
                sx={{ mb: 2 }}
                startIcon={<ArrowBack />}
              >
                Back to log in
              </Button>
            </Box>
          </Box>
        </Grid>
        </div>
      </Grid>
    </>
  );
}