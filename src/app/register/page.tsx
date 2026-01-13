'use client'
import * as React from 'react';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import CssBaseline from '@mui/material/CssBaseline';
import TextField from '@mui/material/TextField';
import Link from '@mui/material/Link';
import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import Typography from '@mui/material/Typography';
import loginBg from "../../../public/images/login-bg.svg";
import Image from 'next/image';
import axiosInterceptor from '@/interceptors/axiosInterceptor'
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { showToast } from '@/components/common/toast';
import { IconButton, InputAdornment } from '@mui/material';
import { ArrowBack, Visibility, VisibilityOff } from '@mui/icons-material';
import SocialLogin from '@/components/common/socialLogin';
import { SharedService } from '@/services/shared.service';

interface FieldValues {
  [key: string]: string;
}
export default function RegisterPage() {
  const router:any=useRouter()
  const [formErrors, setFormErrors] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [submitted, setSubmitted] = useState(false)
  const [fieldValues, setFieldValues] = useState<FieldValues>({});
  const [conPassword, setConPassword] = useState(true);
  const [password, setPassword] = useState(true);
  const [matchPassword, setMatchPassword] = useState('');
  const sharedService = SharedService.prototype;
  const handleChange = (e: any, eventType: string) => {
    const { name, value } = e.currentTarget;
    const trimmedValue = value.trim()
    const newErrors = { ...formErrors };
    // Email validation (basic format)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const pwdRegex=/^(?!.*\s)(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*])[0-9a-zA-Z!@#$%^&*]{8,}$/;
    if (eventType === 'focus') {
      // Clear errors on focus
      newErrors[name as keyof typeof formErrors] = '';
    } else if (eventType === 'change') {
      if (name === 'email') {
        newErrors.email = trimmedValue ? '' : 'email is required'
        if (trimmedValue) {
          newErrors.email = emailRegex.test(trimmedValue) ? '' : 'Please enter the correct email, this email not valid.'
        }
      }else if (name === 'password') {
      newErrors.password = trimmedValue ? '' : 'Password is required';
      if(trimmedValue){
        newErrors.password = pwdRegex.test(trimmedValue) ? '' : 'Password must be at least 8 characters long and include lowercase, uppercase, one special character and numbers.'
        setMatchPassword(trimmedValue);
        }
    }else if (name === 'name') {
      newErrors.name = trimmedValue ? '' : 'name is required';
    } else if (name === 'confirmPassword') {
      newErrors.confirmPassword = trimmedValue ? '' : 'Confirm password is required';
      if(trimmedValue){
      newErrors.confirmPassword = trimmedValue !== matchPassword.trim() ? 'New password and confirm password does not match' : ''
      }
    }
  }
  setFieldValues(prevAllValues => ({
    ...prevAllValues,
    [name]: trimmedValue
  }));
    setFormErrors(newErrors);

  };

  const validateForm = (formData:any) => {
    let valid = true;
    const newErrors = { ...formErrors };

    // Name validation (non-empty)
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
      valid = false;
    } else {
      newErrors.name = '';
    }

    // Email validation (basic format)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'email is required';
      valid = false;
    }
    else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Invalid email address';
      valid = false;
    } else {
      newErrors.email = '';
    }

    // Password validation (minimum length)
    const pwdRegex=/^(?!.*\s)(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*])[0-9a-zA-Z!@#$%^&*]{8,}$/
    if (!formData.password.trim()) {
      newErrors.password = 'Password is required';
      valid = false;
    }
    else if (!pwdRegex.test(formData.password)){
      newErrors.password = 'Password must be at least 8 characters long and include lowercase, uppercase, one special character and numbers.';
      valid = false;
    } else {
      newErrors.password = '';
    }

    // Confirm Password validation
    if (!formData.confirmPassword.trim()) {
      newErrors.confirmPassword = 'Confirm password is required';
      valid = false;
    }
    else if (formData.confirmPassword !== formData.password) {
      newErrors.confirmPassword = 'Ensure that the password and confirm password fields are identical.';
      valid = false;
    } else {
      newErrors.confirmPassword = '';
    }

    setFormErrors(newErrors);
    return valid;
  };
  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true)
    const formData = new FormData(event.currentTarget);
    const allValues:any = {};

    formData.forEach((value, key) => {
      allValues[key] = value;
    });
    if (validateForm(allValues)) {
      delete allValues['confirmPassword']
      try {
        const response = await axiosInterceptor.post('signup',allValues);
        let res:any=response.data
        localStorage.setItem('loginUser','true')
        localStorage.setItem('token',res.token)
        localStorage.setItem('userData',JSON.stringify(res))
        showToast(res?.message, 'success')
        router.push('/settings')
        setSubmitted(false)
      } catch (error: any) {
        // Handle the error here
        showToast(error.data?.message || error.data.error?.message, 'error')
        setSubmitted(false)
      }
    }
    else{
      setSubmitted(false)
    }
  };
  React.useEffect(() => {
    if (sharedService.project_type !== 'Saas based') {
      router.push('/login');
    }
  }, [sharedService.project_type, router]);

  return (
    <>
      <Grid container component="main" sx={{ height: '100vh' }}>
        {/* <CssBaseline />
        <Grid
          item
          xs={0}
          sm={0}
          display={{ xs: "none", sm: "none" ,md:"flex"}}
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
            <Image src={loginBg} alt="Login bg" style={{maxWidth: "500px",minWidth:'250px',width:'100%',height:'auto'}} priority />
        </Grid> */}
        <div className='w-100 d-flex justify-content-center'>
          {
            (sharedService.project_type=='Saas based') &&   <Grid item xs={12} sm={6} md={3} component={Paper} style={{boxShadow: 'none'}}>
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
                Sign up and Join Us!
              </Typography>
              <Typography component="p" variant='subtitle2' className='w-100 text-center text-muted mb-3'>
                Excited to have you onboard! Let&apos;s get started
              </Typography>
              <Box component="form" noValidate onSubmit={handleSubmit} sx={{ mt: 1 }}>
                <TextField
                  margin="normal"
                  required
                  fullWidth
                  id="name"
                  label="Business/Account Name"
                  name="name"
                  onFocus={(e) => handleChange(e, 'focus')}
                  onChange={(e) => handleChange(e, 'change')}
                  error={!!formErrors.name}
                  helperText={formErrors.name}
                />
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
                />
                <TextField
                  margin="normal"
                  required
                  fullWidth
                  name="password"
                  label="Password"
                  type={password ? "password" : "text"}
                  onFocus={(e) => handleChange(e, 'focus')}
                  onChange={(e) => handleChange(e, 'change')}
                  value={fieldValues.password}
                  id="password"
                  error={!!formErrors.password}
                  helperText={formErrors.password}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          aria-label="toggle password visibility"
                          onClick={(e) => {
                            e.stopPropagation()
                            setPassword((prev) => !prev)}}
                          edge="end"
                          tabIndex={-1}
                        >
                          {password ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />
                <TextField
                  margin="normal"
                  required
                  fullWidth
                  name="confirmPassword"
                  label="Confirm password"
                  type={conPassword ? "password" : "text"}
                  id="confirmPassword"
                  onFocus={(e) => handleChange(e, 'focus')}
                  onChange={(e) => handleChange(e, 'change')}
                  value={fieldValues.confirmPassword}
                  error={!!formErrors.confirmPassword}
                  helperText={formErrors.confirmPassword}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          aria-label="toggle password visibility"
                          onClick={(e) => {
                            e.stopPropagation()
                            setConPassword((prev) => !prev)}}
                          edge="end"
                          tabIndex={-1}
                        >
                          {conPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />
                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  className="button-custom"
                  disabled={submitted}
                  sx={{ mt: 3, mb: 2 }}
                >
                  Register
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
                <SocialLogin />
              </Box>
            </Box>
          </Grid>
          }
      
        </div>
      </Grid>
    </>
  );
}