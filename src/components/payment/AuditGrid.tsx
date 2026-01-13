'use client'

import { SharedService } from "@/services/shared.service";
import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from "@mui/material";
import { useEffect, useState } from "react";
import LoaderComponent from "../common/LoaderComponent";

interface AuditComp{
    paymentStatus:any,
    flag:any
}
const AuditGrid : React.FC<AuditComp> = ({paymentStatus, flag})=> {
    const sharedService = SharedService.prototype
    const columns =  [{name:'Message',key:'message'},{name:'Created date',key:'created_timestamp'}]
    const [tableData,setTableData] = useState<any[]>([])
    const [isLoading, setLoading] = useState(true);
    
    useEffect(()=>{
        getTableData()
    },[])

    function getTableData() {
        setLoading(true)
        sharedService.get(`audit/payment/details`,{}).then((res) => {
          setTableData(res.data);
          setLoading(false)
        }).catch(err=>{
          setLoading(false)
        });
    }

    return (
      <>
        <TableContainer component={Paper} className='table-container' style={{maxHeight:'calc(100vh - 200px)',minHeight:'150px',overflow:'auto',width:'100%',borderTop:'0px'}}>
            <Table>
                <TableHead className="stick-top">
                    <TableRow style={{ background: '#efefef' }}>
                    {columns.map((col: any, index) => (
                        <TableCell key={index} style={{ fontWeight: "bold" }}>
                            {col.display_name || col.name}
                        </TableCell>
                    ))}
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
                            {(col.key!=='created_timestamp')
                                &&
                                row[col.key]
                            }
                            {(col.key=='created_timestamp') &&
                                sharedService.showDate(row[col.key] * 1000)
                            }
                            </>
                            }
                        </TableCell>
                        ))}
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
export default AuditGrid;