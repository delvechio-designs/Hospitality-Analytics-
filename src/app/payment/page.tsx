'use client'

import Breadcrumbs from "@/components/common/breadCrumbs"
import LoaderComponent from "@/components/common/LoaderComponent"
import ConfirmDialog from "@/components/modals/ConfirmDialog"
import AuditGrid from "@/components/payment/AuditGrid"
import CardsList from "@/components/payment/CardsList"
import FreePlanComponent from "@/components/payment/FreePlanComponent"
import InvoicesGrid from "@/components/payment/InvoicesGrid"
import { SharedService } from "@/services/shared.service"
import { Box, Button, Tab, Tabs, Typography } from "@mui/material"
import { useSearchParams } from "next/navigation"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

interface TabPanelProps {
    children?: React.ReactNode;
    index: number;
    value: number;
  }
  
  function CustomTabPanel(props: TabPanelProps) {
    const { children, value, index, ...other } = props;
  
    return (
      <div
        role="tabpanel"
        hidden={value !== index}
        id={`simple-tabpanel-${index}`}
        aria-labelledby={`simple-tab-${index}`}
        {...other}
      >
        {value === index && (
          <Box sx={{ p: 3 }}>
            <Typography component={'div'}>{children}</Typography>
          </Box>
        )}
      </div>
    );
  }
  
  function a11yProps(index: number) {
    return {
      id: `simple-tab-${index}`,
      'aria-controls': `simple-tabpanel-${index}`,
    };
  }

export default function PaymentPage() {
    const sharedService=SharedService.prototype
    const [paymentStatus,setPaymentStatus]=useState<any>({})
    const [value, setValue] = useState(0);
    const router = useRouter()
    const searchParams = useSearchParams()
    const searchPage = searchParams?.get('page')
    const [flag, setFlag] = useState(false)
    const [isLoading, setLoading]=useState<any>(true)
    const [isDialogOpen,setDialogOpen]=useState(false)
    const [dialogData,setDialogData]=useState<any>({})

    const closeConfirm = () => {
      setDialogOpen(false)
    }

    const handleConfirm = () => {
      sharedService.post('cancel/subscription',{}).then(res=>{
        sharedService.getPaymentStatus().then(()=>{
          setPaymentStatus(sharedService.paymentStatus)
        })
        setDialogOpen(false)
      })
    }

    const handleChange = (event: React.SyntheticEvent, newValue: number) => {
      let pages = ['subscription','invoice','card','audit']
      router.push(`/payment?page=${pages[newValue] ||'subscription'}`)
      setValue(newValue);
    };

    const handleCancel = () => {
      let dialogObj:any= {
        title:`Cancel subscription`,
        message:`Are you sure you want to Cancel your subscription? Current subscription plan is active till ${sharedService.showDate(new Date(paymentStatus.next_payment_timestamp * 1000))}.`,
        action: 'Cancel subscription',
        page:'cancel-subscription'
      }
      setDialogData(dialogObj)
      setDialogOpen(true)
    };

    useEffect(() => {
      if(searchPage === 'subscription' && !searchPage){
        setValue(0);
      }
      else if(searchPage === 'invoice'){
        setValue(1);
      }else if(searchPage === 'card'){
        setValue(2)
      } else if(searchPage === 'audit'){
        setValue(3);
      }else{
        setValue(0)
      }
    },[])

    useEffect(()=>{
      setPaymentStatus(sharedService.paymentStatus)
      setFlag(true)
      setTimeout(() => {
        setLoading(false)
      }, 200);
    },[])

    return (
        <>
        {
          isLoading &&
          <LoaderComponent/>
        }
        {
            paymentStatus?.plan_type=='free' && 
            <>
            <FreePlanComponent paymentStatus={paymentStatus}/>
            </>
        }
        {
            paymentStatus?.plan_type!=='free' && 
            <>
            <div>
                <Box sx={{ width: '100%',mt: 1 }}>
                    <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                        <Tabs value={value} onChange={handleChange} className='row mx-0' aria-label="basic tabs example">
                            <Tab className="col-3 mw-100" label="Subscription" {...a11yProps(0)} />
                            <Tab className="col-3 mw-100" label="Invoices" {...a11yProps(1)} />
                            <Tab className="col-3 mw-100" label="Cards" {...a11yProps(2)} />
                            <Tab className="col-3 mw-100" label="Audit" {...a11yProps(3)} />
                        </Tabs>
                    </Box>
                    <CustomTabPanel value={value} index={0}>
                        <div className="container d-flex justify-content-center mt-5">
                            <div className="p-4 card custom-card card-fix-width">
                                <Typography component={"h5"} variant={"h6"} className="fw-bold mb-3">
                                    <span className="text-capitalize">{paymentStatus?.plan}</span> plan {!Boolean(paymentStatus?.cancelled) ? 'is active.' : ''}
                                </Typography>
                                {!Boolean(paymentStatus?.cancelled) && 
                                <>
                                  <Typography component={"p"} variant={'subtitle1'}>
                                  Next bill of <b>{paymentStatus?.plan_amount}</b> on <b>{paymentStatus?.next_payment_timestamp ? sharedService.showDate(paymentStatus?.next_payment_timestamp*1000) : '-' }.</b>
                                  </Typography>
                                  <div className="text-end mt-3"> 
                                  <Button
                                    variant="contained"
                                    onClick={handleCancel}
                                    color="error"
                                    className="button-custom"
                                  >
                                    Cancel subscription
                                  </Button>
                                  </div>
                                </>
                                }
                                {Boolean(paymentStatus?.cancelled) && 
                                  <Typography component={"p"} variant={'subtitle1'}>
                                  Current subscription <b>(cancelled)</b> plan is valid till <b>{paymentStatus?.next_payment_timestamp ? sharedService.showDate(paymentStatus?.next_payment_timestamp*1000) : '-' }.</b>
                                  </Typography>
                                }    
                            </div>
                        </div>
                    </CustomTabPanel>

                    <CustomTabPanel value={value} index={1}>
                      <InvoicesGrid paymentStatus={paymentStatus} flag={flag}/>
                    </CustomTabPanel>
                    <CustomTabPanel value={value} index={2}>
                      <CardsList paymentStatus={paymentStatus}/>
                    </CustomTabPanel>
                    <CustomTabPanel value={value} index={3}>
                      <AuditGrid paymentStatus={paymentStatus} flag={flag}/>
                    </CustomTabPanel>
                    <ConfirmDialog open={isDialogOpen} dialogData={dialogData} onClose={closeConfirm} onConfirm={handleConfirm} />
                </Box>
            </div>
            </>
        }
        </>
    )
}