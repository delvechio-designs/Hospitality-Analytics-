'use client'
import 'bootstrap/dist/css/bootstrap.min.css';
import { ThemeProvider } from '@mui/material/styles';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import Navbar from './Navbar';
import { SharedService } from '@/services/shared.service';
import ConfirmDialog from '../modals/ConfirmDialog';
import { cloneDeep, isEqual } from 'lodash';
import LoaderComponent from './LoaderComponent';

interface themeProps {
  children: React.ReactNode;
}
const ThemeComponent: React.FC<themeProps> = ({ children }) => {
  const router = useRouter()
  const sharedService = SharedService.prototype
  const pathname = usePathname()
  const [checkPayment, setPayment] = useState(false)
  const [isDialogOpen, setDialogOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [dialogData, setDialogData] = useState<any>({})
  const [defaultTheme, setDefaultTheme] = useState<any>({})
  const searchParams = useSearchParams()
  const searchPage = searchParams?.get('page')
  const loadPaymentStatus = async () => {
    try {
      loadTheme()
      sharedService.getSchema()
      try {
        await sharedService.getPaymentStatus()
      }
      catch {
        setIsLoading(false)
      }
      setPayment(true)
      setIsLoading(false)
      if (!sharedService.userData?.user?.is_admin) {
        setTimeout(() => {
          checkBanner()
        }, 100);
      }
    }
    catch {
      setPayment(true)
    }
  }

  const closeConfirm = () => {
    setDialogOpen(false)
  }

  const loadTheme = async () => {
    try {
      await sharedService.applyBranding()
      setDefaultTheme(cloneDeep(sharedService.defaultTheme))
    }
    catch {
      setIsLoading(false)
    }
  }

  const handleConfirm = () => {
    router.push('/payment')
    setDialogOpen(false)
  }

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (sharedService.userData?.user?.is_admin && token) {
      if (searchPage) {
        router.replace('/admin?page=' + searchPage);
      }
      else {
        router.replace('/admin');
      }
    }
    else if (token) {
      // if(pathname == '/' || pathname?.includes('/settings')){
      //   if(searchPage){
      //     router.replace('/settings?page='+searchPage);
      //   }
      //   else{
      //     router.replace('/settings');
      //   }
      // }
    } else {
      if (!pathname) {
        router.replace('/login')
      }
      setIsLoading(false)
    }
  }, []);

  useEffect(() => {
    if (!isDialogOpen) {
      setDialogData({})
    }
  }, [isDialogOpen])

  const checkBanner = () => {
    /*if(sharedService.paymentStatus?.show_banner) {
      openBanner()
    }
    else if(sharedService.paymentStatus?.subscription_status && !(sharedService.paymentStatus?.subscription_status=='trialing' || sharedService.paymentStatus?.subscription_status=='active')){
      openSubscriptionBanner()
    }*/
  }

  /*const openBanner=()=>{
    let dialogObj:any= {
      title:`Trial Expired`,
      message:`Your trial has expired.`,
      action: 'Activate',
      page:'confirm-banner'
    }
    if (sharedService.paymentStatus?.trial_expired) {
      dialogObj.message = `Your trial has expired.`;
    } else if (sharedService.paymentStatus?.days_left) {
      dialogObj.message = `Your trial will expire in ${sharedService.paymentStatus?.days_left} day(s). To continue using without any interruptions, please activate your membership.`; 
      if(sharedService.paymentStatus?.days_left>3){
        return;
      }
    }
    setDialogData(dialogObj)
    setDialogOpen(true)
  }

  const openSubscriptionBanner=()=>{
    let dialogObj:any= {
      title:`Subscription Expired`,
      message:`Your previous subscription payment has either expired or is incomplete. Please proceed to finalize your subscription.`,
      action: 'Continue',
      page:'confirm-banner'
    }
    setDialogData(dialogObj)
    setDialogOpen(true)
  }*/

  useEffect(() => {
    if (!checkPayment && !(pathname?.includes('/forgot-password') || pathname?.includes('/accept-invitation') || pathname?.includes('/reset-password') || pathname?.includes('/login') || pathname?.includes('/register') || pathname?.includes('auth/mfa'))) {
      setIsLoading(true)
      loadPaymentStatus()
    }
    if (pathname?.includes('/forgot-password') || pathname?.includes('/accept-invitation') || pathname?.includes('/reset-password') || pathname?.includes('/login') || pathname?.includes('/register') || pathname?.includes('auth/mfa')) {
      setPayment(false)
      setDefaultTheme(cloneDeep(sharedService.defaultTheme))
      setIsLoading(false)
      closeConfirm()
    }
  }, [checkPayment, pathname])
  if (isLoading || !defaultTheme || !Object.keys(defaultTheme)?.length) {
    return <LoaderComponent />
  }
  if (pathname?.includes('/forgot-password') || pathname?.includes('/accept-invitation') || pathname?.includes('/reset-password') || pathname?.includes('/login') || pathname?.includes('/register') || pathname?.includes('/add') || pathname?.includes('/edit') || pathname?.includes('/settings') || pathname?.includes('auth/mfa')) {
    return (
      <ThemeProvider theme={defaultTheme}>
        {children}
        <ConfirmDialog open={isDialogOpen} dialogData={dialogData} onClose={closeConfirm} onConfirm={handleConfirm} />
      </ThemeProvider>
    )
  }
  else {
    return (
      <ThemeProvider theme={defaultTheme}>
        <Navbar></Navbar>
        {children}
        <ConfirmDialog open={isDialogOpen} dialogData={dialogData} onClose={closeConfirm} onConfirm={handleConfirm} />
      </ThemeProvider>
    )
  }
}
export default ThemeComponent
