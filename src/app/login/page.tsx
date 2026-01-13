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
import { IconButton, InputAdornment, Link, Paper } from '@mui/material';
import { showToast } from '@/components/common/toast';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import SocialLogin from '@/components/common/socialLogin';
import { SharedService } from '@/services/shared.service';

interface FieldValues {
  [key: string]: string;
}

export default function LoginPage() {
  const router: any = useRouter()
  const [formErrors, setFormErrors] = useState({
    email: '',
    password: '',
  });
  const [submitted, setSubmitted] = useState(false)
  const [fieldValues, setFieldValues] = useState<FieldValues>({
    email: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(true);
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
      } else if (name === 'password') {
        newErrors.password = trimmedValue ? '' : 'Password is required';
        if (trimmedValue.includes(' ')) {
          newErrors.password = 'Password should not contain spaces';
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

    // Password validation (minimum length)
    if (!formData.password.trim()) {
      newErrors.password = 'Password is required';
      valid = false;
    } else {
      newErrors.password = '';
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
        const response = await axiosInterceptor.post('login', allValues);
        let res: any = response.data
        localStorage.setItem('loginUser', 'true')
        localStorage.setItem('token', res.token)
        localStorage.setItem('role', res.role)
        localStorage.setItem('accountId', res.user?.accountId)
        localStorage.setItem('name', res.user?.Name)
        localStorage.setItem('userData', JSON.stringify(res))
        const accounts = res.accounts;
        if(accounts && accounts.length > 0) {
          localStorage.setItem('be', accounts[0].be)
          localStorage.setItem('beToken', accounts[0].beToken)
        }
        setSubmitted(false)
        showToast(res?.message, 'success')
        if(res.mfa_enabled){
          localStorage.setItem('mfaEnabled','true')
          router.push('auth/mfa')
        }
        else{
          localStorage.setItem('mfaEnabled','false')
          if (res.user?.is_admin) {
            router.push('/admin')
          }
          else {
            router.push('/settings')
          }
        }        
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
              Log in
            </Typography>
            <Typography component="p" variant='subtitle2' className='w-100 text-center text-muted mb-3'>
              Log in if you already have an account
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
              <TextField
                margin="normal"
                required
                fullWidth
                name="password"
                label="Password"
                type={showPassword ? "password" : "text"}
                id="password"
                onFocus={(e) => handleChange(e, 'focus')}
                onChange={(e) => handleChange(e, 'change')}
                error={!!formErrors.password}
                helperText={formErrors.password}
                value={fieldValues?.password}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        aria-label="toggle password visibility"
                        onClick={(e) => {
                          e.stopPropagation()
                          setShowPassword((prev) => !prev)
                        }}
                        edge="end"
                        tabIndex={-1}
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />
              <Typography component={'div'}>
                <Link role='button' onClick={()=>router.push('/forgot-password')}>Forgot password</Link>
              </Typography>
              <Button
                type="submit"
                fullWidth
                variant="contained"
                className="button-custom"
                disabled={submitted}
                sx={{ mt: 2, mb: 2 }}
              >
                Sign In
              </Button>
              {
                (sharedService.project_type=='Saas based') && 
                <Grid container>
                  <Button
                    fullWidth
                    variant="contained"
                    className="button-custom"
                    color='inherit'
                    onClick={() => router.push('/register')}
                  >
                    Register
                  </Button>
                </Grid>
              }
              <SocialLogin />
            </Box>
          </Box>
        </Grid>
        </div>
      </Grid>
    </>
  );
}