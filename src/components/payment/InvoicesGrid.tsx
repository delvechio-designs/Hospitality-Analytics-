'use client'

import { SharedService } from "@/services/shared.service";
import { Download } from "@mui/icons-material";
import { IconButton, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TableSortLabel, Tooltip, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import LoaderComponent from "../common/LoaderComponent";

interface InvoiceComp{
    paymentStatus:any,
    flag:any
}
const InvoicesGrid : React.FC<InvoiceComp> = ({paymentStatus, flag})=> {
    const sharedService = SharedService.prototype
    const columns =  [{name:'Type',key:'type'},{name:'Amount',key:'amount_in_cents'},{name:'No. of user',key:'quantity'},{name:'Created date',key:'invoice_created_at'},{name:'Paid date',key:'invoice_paid_at'},{name:'Status',key:'status'}]
    const [sortBy, setSortBy] = useState<string | null>(null);
    const [sortOrder, setSortOrder] = useState<any>('asc');
    const [tableData,setTableData] = useState<any[]>([])
    const [isLoading, setLoading] = useState(true);
    
    useEffect(()=>{
        getTableData()
    },[])

    useEffect(()=>{
        if(sortBy){
            getTableData()
        }
    },[sortBy, sortOrder])

    function getTableData() {
        setLoading(true)
        let paramValue:any={}
        if(sortBy && sortOrder){
          paramValue["sort"]=[{"name":sortBy,"order": sortOrder}]
        }
        let params:any={
          taql:JSON.stringify(paramValue)
        }
        sharedService.get(`subscription/invoices`,params).then((res) => {
          setTableData(res.data);
          setLoading(false)
        }).catch(err=>{
          setLoading(false)
        });
      }

    const handleSort = (column:string) => {
        if (sortBy === column) {
            setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
        } else {
            setSortBy(column);
            setSortOrder('asc');
        }
    };

    const downloadInvoice = (element:any) =>{
        sharedService.get(`sinvoice/${element?.stripe_invoice_id}/details`).then(
            res=>{
              window.open(res.invoiceURL, '_blank');
            },
            (err)=>{
              window.open(element.hosted_invoice_url, '_blank');
            }
        );
    }
    return (
      <>
        <TableContainer component={Paper} className='table-container' style={{maxHeight:'calc(100vh - 200px)',minHeight:'150px',overflow:'auto',width:'100%', borderTop: '0px'}}>
            <Table>
                <TableHead className="stick-top">
                    <TableRow style={{ background: '#efefef' }}>
                    {columns.map((col: any, index) => (
                        <TableCell key={index} style={{ fontWeight: "bold" }} onClick={() => handleSort(col.key)}>
                            <TableSortLabel active={sortBy === col.key} direction={sortBy === col.key ? sortOrder : 'asc'}>
                            {col.display_name || col.name}
                            </TableSortLabel>
                        </TableCell>
                    ))}
                    <TableCell style={{ fontWeight: "bold" }}>
                        Actions
                    </TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {!isLoading && tableData.map((row,rindex) => (
                    <TableRow key={rindex}>
                        {columns.map((col: any, index) => (
                        <TableCell key={index}>
                            {
                            !col.reference && 
                            <>
                            {(col.key=='amount_in_cents')
                                &&
                                `${(row[col.key] / 100).toFixed(2)} ${row['currency'].toUpperCase()}`
                            }
                            {!(col.key=='invoice_created_at' || col.key=='invoice_paid_at' || col.key=='status' || col.key=='amount_in_cents')
                                &&
                                row[col.key]
                            }
                            {(col.key=='invoice_created_at' || col.key=='invoice_paid_at') &&
                                sharedService.showDate(row[col.key] * 1000)
                            }
                            {(col.key=='status') &&
                                <>
                                {
                                    row[col.key]=='paid' &&
                                    <span className="badge rounded-pill bg-success">Paid</span>
                                }
                                {
                                    row[col.key]=='open' &&
                                    <span className="badge rounded-pill bg-danger">Open</span>
                                }
                                </>
                            }
                            </>
                            }
                        </TableCell>
                        ))}
                        <TableCell>
                            <Tooltip title='Click to download'>
                                <span>
                                    <IconButton color="primary"onClick={() => downloadInvoice(row)}>
                                        <Download/>
                                    </IconButton>
                                </span>
                            </Tooltip>
                        </TableCell>
                    </TableRow>
                    ))}
                </TableBody>
            </Table>
            {
                isLoading && 
                <LoaderComponent/>
            }
            {
                !tableData.length && !isLoading &&
                <h4 className="w-100 text-center text-muted py-3 my-3">No Records Found...</h4>
            }
        </TableContainer>
      </>
    );
}
export default InvoicesGrid;