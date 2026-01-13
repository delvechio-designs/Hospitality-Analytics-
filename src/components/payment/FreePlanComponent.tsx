'use client'

import { SharedService } from "@/services/shared.service";
import { Button, FormControl, FormControlLabel, FormLabel, Radio, RadioGroup, Tooltip, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import ConfirmDialog from "../modals/ConfirmDialog";
import axiosInterceptor from "@/interceptors/axiosInterceptor";
import { showToast } from "../common/toast";
import logo from '../../../public/images/logo.svg'
import Image from "next/image";


interface freePlan{
    paymentStatus:any
}
const FreePlanComponent : React.FC<freePlan> = ({paymentStatus})=> {
    const sharedService = SharedService.prototype
    const [value, setValue] = useState('');
    const [submitted, setSubmitted] = useState(false);
    const [isDialogOpen,setDialogOpen]=useState(false)
    const [dialogData,setDialogData]=useState<any>({})
    const [memberList,setMemberList]=useState<any[]>([])
    const [memberTooltip,setMemberTooltip]=useState<string>('')
    const handleChange = (plan:any) => {
      setValue(plan);
    };

    useEffect(()=>{
      if(value){
        checkPlan()
      }
    },[value])

    const closeConfirm = () => {
      setDialogOpen(false)
    }
  
    const handleConfirm = () => {
      setDialogOpen(false)
      checkout()
    }
  
    useEffect(()=>{
        if(!isDialogOpen){
            setDialogData({})
        }
    },[isDialogOpen])

    useEffect(()=>{
      if(sharedService.memberSubscription){
        getMembers()
      }
    },[])

    const checkPlan=()=>{
      if(sharedService.paymentStatus?.trial_days_left && sharedService.paymentStatus?.trial_days_left > 0){
        const confirmObj = {
          page: 'confirm-banner',
          title: 'Buy Plan',
          message: `Your account currently has ${sharedService.paymentStatus?.trial_days_left} remaining trial days. Upon selecting a plan, the corresponding amount will be debited once the trial period concludes.`,
          action: 'Buy plan',
        };
        setDialogData(confirmObj)
        setDialogOpen(true)
      }
      else{
        checkout()
      }
    }
    
    const checkout=async()=>{
      setSubmitted(true)
      const payload:any={plan:value}
      if(sharedService.memberSubscription){
        payload['no_of_users']=memberList.length
      }
      try {
        const response = await axiosInterceptor.post('create_checkout_session', payload);
        let res: any = response.data
        window.open(res.url,'_self')
      } catch (error: any) {
        // Handle the error here
        showToast(error.data?.message || error.data.error?.message, 'error')
        setSubmitted(false)
      }
    }

    const getMembers=()=>{
      let memberTable=sharedService.tableList?.find(item=>item.member)
      if(memberTable){
        let displayMemberKey = memberTable.columns?.find((item:string)=>{
          return item?.toLowerCase()=='name'
        })
        if(!displayMemberKey){
          displayMemberKey = memberTable.columns?.find((item:string)=>{
            return item?.toLowerCase()=='email'
          })
        }
        sharedService.get(memberTable.name).then(
          (res:any)=>{
            let dataList=res.data
            dataList=dataList?.filter((item:any)=>item?.joined)
            if(displayMemberKey){
              let toolTip= dataList.map((item:any)=>(item[displayMemberKey]))?.join('\n')
              setMemberTooltip(toolTip || '')
            }
            setMemberList(dataList)
          }
        )
      }
    }

    return (
      <>
        <div className="container d-flex justify-content-center mt-4">
          <div className="p-4 card-fix-width Free-Plan">
            <Typography
              component={"h4"}
              variant={"h4"}
              className="fw-bold mb-0"
            >
              Free trial 
            </Typography>
            <Typography
              component={"p"}
              className="text-muted mb-3 f-small"
            >
              Please subscribe to continue using tools.
              <b>{paymentStatus?.trial_days_left || 0} day(s)</b> left before
              trial expires.
              {
                sharedService.memberSubscription && 
                <>
                For <Tooltip title={memberTooltip} classes={{popper:"line-broken-tooltip"}}><b>{memberList.length || 0} user(s).</b></Tooltip>
                </>
              }
            </Typography>
            <div className="row">
              {
                paymentStatus?.plans?.map((plan:any,index:number)=>(
                  <div className="col-6" key={index}>
                    <div className="card w-100">
                      <div className="d-flex w-100 px-3 pt-3">               
                        <Image src={logo} alt="Logo" width={44} height={44} />
                        <div className="px-2">
                          <Typography
                            component={"h5"}
                            variant={"h5"}
                            className="text-capitalize fw-bold mb-0"
                          >
                            {plan.value} - {plan.currency}{plan.amount}
                          </Typography>
                          <Typography
                            component={"p"}
                            className="text-muted mb-3 f-small"
                          >
                            per /{plan.text || '-'}
                          </Typography>
                        </div>
                      </div>
                      <div onClick={()=>handleChange(plan.value)} className="font-primary border-top subscribe-plan text-center p-2 fw-bold" role="button">
                        Choose a plan
                      </div>
                    </div>
                  </div>
                ))
                }
            </div>
          </div>
        </div>
        <ConfirmDialog open={isDialogOpen} dialogData={dialogData} onClose={closeConfirm} onConfirm={handleConfirm} />
      </>
    );
}
export default FreePlanComponent;