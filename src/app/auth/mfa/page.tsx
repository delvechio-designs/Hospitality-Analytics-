'use client'
import * as React from 'react';
import Button from '@mui/material/Button';
import CssBaseline from '@mui/material/CssBaseline';
import TextField from '@mui/material/TextField';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import loginBg from "../../../../public/images/login-bg.svg";
import Image from 'next/image';
import axiosInterceptor from '@/interceptors/axiosInterceptor';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Paper } from '@mui/material';
import { showToast } from '@/components/common/toast';
import { SharedService } from '@/services/shared.service';


export default function MFAPage() {
  const router: any = useRouter()
  const [formErrors, setFormErrors] = useState<any>({
    opt: '',
  });
  const [submitted, setSubmitted] = useState(false)
  const [fieldValues, setFieldValues] = useState<any>({
    otp: '',
  });
  const [userInfo,setUserInfo]=useState<any>({})
  const sharedService=SharedService.prototype
  const [remTime,setRemTime] = useState(0)
  const handleChange = (e: any, eventType: string) => {
    const { name, value } = e.currentTarget;
    const newErrors :any= { ...formErrors };

    if (eventType === 'focus') {
      // Clear errors on focus
      newErrors[name as keyof typeof formErrors] = '';
    } else if (eventType === 'change') {
      if (name === 'otp') {
        newErrors.otp = value ? '' : 'OTP is required';
      }
    }
    setFieldValues((prevAllValues:any) => ({
      ...prevAllValues,
      [name]: value ? Number(value) : value
    }));
    setFormErrors(newErrors);
  };

  const validateForm = (formData: any) => {
    let valid = true;
    const newErrors:any = { ...formErrors };

    // Password validation (minimum length)
    if (!formData.otp) {
      newErrors.otp = 'OTP is required';
      valid = false;
    } else {
      newErrors.otp = '';
    }

    setFormErrors(newErrors);
    return valid;
  };
  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true)
    if (validateForm(fieldValues)) {
      try {
        const response = await axiosInterceptor.post('mfa/validate', fieldValues);
        let res: any = response.data
        localStorage.setItem('loginUser', 'true')
        localStorage.setItem('token', res.token)
        localStorage.setItem('userData', JSON.stringify(res))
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

  const resend = () => {
    sharedService.get('resend/mfa').then(
      (res:any)=>{
        startTimer()
      },
      (error: any)=>{
        showToast(error.data?.message || error.data.error?.message, 'error')
      }
    )
  }

  const startTimer = () => {
    setRemTime(30)
    let remainTime=30
    let interval = setInterval(()=>{
      if(remainTime>0){
        remainTime=remainTime-1
        setRemTime(remainTime)
      }
      else{
        clearInterval(interval)
      }
    },(1000))
  }

  useEffect(()=>{
    if(!localStorage.getItem('userData')){
      router.push('/login')
      showToast('User not authorized please login again','error')
    }
    setUserInfo(sharedService.userData?.user)
    startTimer()
  },[])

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
          <Image src={loginBg} alt="OTP bg" style={{ maxWidth: "500px", minWidth: '250px', width: '100%', height: 'auto' }} priority />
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
              Multi Factor Authorization
            </Typography>
            <Typography component="p" variant='subtitle2' className='w-100 text-center text-muted mb-3'>
              User <b>{userInfo?.name} ({userInfo?.email})</b> logged in successfully, please check your email and enter OTP to proceed
            </Typography>
            <Box component="form" noValidate onSubmit={handleSubmit} className='w-100' sx={{ mt: 1 }}>
              <TextField
                margin="normal"
                required
                fullWidth
                name="otp"
                label="Enter OTP"
                type={"number"}
                id="otp"
                onFocus={(e) => handleChange(e, 'focus')}
                onChange={(e) => handleChange(e, 'change')}
                error={!!formErrors.otp}
                helperText={formErrors.otp}
                value={fieldValues?.otp}
              />
              <Typography className='mt-3' component={'div'}>Did not recieve OTP?&nbsp;
              { remTime!==0 &&
                <span>Resend in {remTime} seconds.</span>
              }
              { remTime==0 &&
                <a className='link font-primary' onClick={resend} role='button'>Resend</a>
              }</Typography>
              <Button
                type="submit"
                fullWidth
                variant="contained"
                className="button-custom"
                disabled={submitted || !Boolean(fieldValues?.otp)}
                sx={{ mt: 3, mb: 2 }}
              >
                Continue
              </Button>
              <Grid container>
                <Button
                  fullWidth
                  variant="contained"
                  color='inherit'
                  className="button-custom"
                  onClick={() => 
                    {
                      localStorage.clear();
                      router.push("/login");
                    }
                  }
                >
                  Logout
                </Button>
              </Grid>
            </Box>
          </Box>
        </Grid>
        </div>
      </Grid>
    </>
  );
}