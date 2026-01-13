'use client'

import { SharedService } from "@/services/shared.service";
import { Delete, Edit } from "@mui/icons-material";
import { Button, IconButton, Tooltip } from "@mui/material";
import { useEffect, useState } from "react";
import AddIcon from '@mui/icons-material/Add';
import LoaderComponent from "../common/LoaderComponent";
import Image from "next/image";
import moment from 'moment';
import './payment.css';
import ConfirmDialog from "../modals/ConfirmDialog";
import { showToast } from "../common/toast";


interface CardsListComp{
    paymentStatus:any
}
const CardsList : React.FC<CardsListComp> = ({paymentStatus})=> {
    const sharedService = SharedService.prototype
    const [tableData,setTableData] = useState<any[]>([])
    const [isLoading, setLoading] = useState(true);

    const [isConfirmDialogOpen, setConfirmDialogOpen] = useState(false);
    const [confirmDialogData, setConfirmDialogData] = useState<any>({});

    useEffect(()=>{
        getTableData()
    },[])


    function getTableData() {
        setLoading(true)
        sharedService.get(`payment/methods`).then((res) => {
            const cardsData = res['data'];
            cardsData.sort((a:any, b:any) => {
                return a.is_default - b.is_default ? 0 : a.is_default ? -1 : 1;
            });
            cardsData.forEach((item:any) => {
                item.display_month = moment()
                .month((item.exp_month || 1) - 1)
                .format('MMM');
            });
          setTableData(cardsData);
          setLoading(false)
        }).catch(err=>{
          setLoading(false)
        });
    }

    const addCard = () =>{
        sharedService.post('payment/create_checkout_session', null).then(
            (res: any) => {
              window.open(res?.url || '', '_self');
            },
            (err) => {
            },
        );
    }

    const editCard = (card:any) =>{
        sharedService.put(`${card.id}/payment/method`, null).then(
            (res: any) => {
              window.open(res?.url || '', '_self');
            },
            (err) => {
            },
        );
    }

    const deleteCard = (card:any) =>{
        const confirmObj = {
            page: 'delete_card',
            title: 'Delete card',
            message: 'Are you sure you want to delete this card?',
            data:card,
            action: 'Delete',
        };
        setConfirmDialogData(confirmObj)
        setConfirmDialogOpen(true)
    }

    const defaultCard = (card:any) =>{
        const confirmObj = {
            page: 'mark_default',
            title: 'Mark default',
            message: 'Mark this card as default card',
            data:card,
            action: 'Yes',
        };
        setConfirmDialogData(confirmObj)
        setConfirmDialogOpen(true)
    }

    const closeConfirm = () => {
        setConfirmDialogOpen(false)
    }

    useEffect(()=>{
        if(!isConfirmDialogOpen){
            setConfirmDialogData({})
        }
    },[isConfirmDialogOpen])

    const handleConfirm = () => {
        const data=confirmDialogData?.data
        if(data && confirmDialogData.page=='delete_card'){
            sharedService.delete(`${data.id}/payment/method`).then(
                (res) => {
                    setConfirmDialogOpen(false)
                    getTableData();
                },
                (error) => {
                    setConfirmDialogOpen(false)
                    showToast(error.data?.message || error.data.error?.message, 'error')
                },
            );
        }
        else if(data && confirmDialogData.page=='mark_default'){
            sharedService.put(`${data.id}/default/payment/method`, null).then(
                (res) => {
                    setConfirmDialogOpen(false)
                    getTableData();
                },
                (error) => {
                    showToast(error.data?.message || error.data.error?.message, 'error')
                },
            );
        }
    }

    return (
      <>
        <div className="row mt-3 mx-0">
            <div className="col-md-12 d-flex justify-content-end">
                <Button type="button" className="button-custom" onClick={addCard} startIcon={<AddIcon />} color="primary" variant="contained">
                    Card
                </Button>
            </div>
        </div>
        {
            !isLoading && 
            <div className="row mx-0 mt-3">
                <div className="col-12">
                    {
                        tableData.map((card,index) => (
                            <div key={index} className="card custom-card p-2 w-100 mb-2">
                                <div className="d-flex w-100">
                                    <div className="logo-img border d-flex flex-wrap align-items-end rounded-3 bg-secondary bg-gradient">
                                        <span className="px-2 text-light w-100">**** **** </span>
                                        <span className="p-2 bg-light mb-2 w-100"></span>
                                    </div>
                                    <div className="content w-60 row mx-0 align-items-center">
                                        <div className="title w-100">
                                            {card.brand}
                                            &nbsp;<span className="secure">****</span>&nbsp;
                                            {card.last4}&nbsp;
                                            {
                                                card.is_default && 
                                                <span className="badge text-bg-primary ml-2">
                                                    Default
                                                </span>
                                            }
                                        </div>
                                        <div className="title w-100">
                                            {card.billing_details?.name}
                                        </div>
                                        <div className="sub-title w-100">
                                            Expires {card.display_month} {card.exp_year}
                                        </div>
                                    </div>
                                    <div className="actions d-flex align-items-center ms-auto">
                                        
                                        <Tooltip title='Click to mark default'>
                                            <span>
                                                <Button variant="contained" color="primary" className="button-custom me-5" onClick={()=>defaultCard(card)} disabled={card.is_default}>
                                                    Mark Default
                                                </Button>
                                            </span>
                                        </Tooltip>
                                        <Tooltip title='Click to edit'>
                                            <span>
                                                <IconButton onClick={()=>editCard(card)} color="primary" >
                                                    <Edit/>
                                                </IconButton>
                                            </span>
                                        </Tooltip>
                                        <Tooltip title='Click to delete'>
                                            <span>
                                                <IconButton color="error" onClick={()=>deleteCard(card)} disabled={card.is_default}>
                                                    <Delete/>
                                                </IconButton>
                                            </span>
                                        </Tooltip>
                                    </div>
                                </div>
                            </div>
                        ))
                    }
                </div>
            </div>
        }
        {
            isLoading && 
            <div className="mt-4">
                <LoaderComponent/>
            </div>
        }
        <ConfirmDialog open={isConfirmDialogOpen} dialogData={confirmDialogData} onClose={closeConfirm} onConfirm={handleConfirm} />
      </>
    );
}
export default CardsList;