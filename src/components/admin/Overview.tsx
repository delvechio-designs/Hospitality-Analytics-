'use client'

import { SharedService } from "@/services/shared.service";
import { Search } from "@mui/icons-material";
import EditIcon from '@mui/icons-material/Edit';
import { IconButton, InputAdornment, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TableSortLabel, TextField,Tooltip,Typography } from "@mui/material";
import _ from "lodash";
import { useEffect, useState } from "react";
import LoaderComponent from "../common/LoaderComponent";
import EditTrialDays from "../modals/EditTrialDays";
import './admin.css';

const AdminOverview: React.FC<{}> = () => {
    const sharedService=SharedService.prototype
    const [kpiData,setKpi]=useState<any>({})
    const [userList,setUserList]=useState<any[]>([])
    const [tableData,setTableData]=useState<any[]>([])
    const [searchQuery,setSearchValue]=useState<any>('')
    const [isLoading,setLoading]=useState<any>(true)
    const [payEnabled,setPayEnabled]=useState<any>(true)
    const [sortBy, setSortBy] = useState<string | null>(null);
    const [sortOrder, setSortOrder] = useState<any>('asc');
    const [isEditTrialOpen, setEditTrialOpen] = useState(false);
    const [dialogData, setDialogData] = useState<any>({});

    const [columns,setColumns]=useState([
        {name:'name',display_name:'Name'},
        {name:'email',display_name:'Email'},
        {name:'trial_days_left',display_name:'Trial days left'},
        {name:'created_timestamp',display_name:'Created date'},
        {name:'payment_status',display_name:'Payment status'},
        {name:'account_status',display_name:'Account status'},
        {name:'plan_details',display_name:'Price per user'},
        {name:'plan',display_name:'Subscription'},
    ])

    const handleEditForm = () => {
        setEditTrialOpen(false);
        getTableData();
    };
    
    const openEditForm = (data:any) =>{
        let dialogObject:any={
            action:'add',
            title:`Set trial days`,
            data:data
        }
        setDialogData(dialogObject)
        setEditTrialOpen(true);
    };

    const closeEditForm = () => {
        setEditTrialOpen(false);
    };

    useEffect(()=>{
        getKpiData()
        getTableData()
    },[])

    const getKpiData = () => {
        sharedService.get('client/kpi').then((res:any)=>{
            setKpi(res)
        })
    }

    const getTableData = () => {
        setLoading(true)
        sharedService.get('client/info').then((res:any)=>{
            let usersList=res||[]
            if(usersList.length){
                let keys = Object.keys(usersList[0])
                let paymentEnabled=keys.includes('payment_status')
                if(!paymentEnabled){
                    setPayEnabled(false)
                    setColumns(columns.slice(0,2))
                }
            }
            usersList.sort((a:any,b:any)=>(b.created_timestamp-a.created_timestamp))
            setTableData(usersList || [])
            setUserList(usersList || [])
            setLoading(false)
        })
    }

    const handleFilterChange = (e:any) => {
        setSearchValue(e.target.value)
    }

    useEffect(()=>{
        let data=_.cloneDeep(userList)
        if(searchQuery?.trim()?.length && searchQuery){
            data=data.filter((item:any)=>{
                let flag=false
                columns.forEach((col:any)=>{
                    let val:string|null=null
                    if(col.name=='name' || col.name=='email' || col.name=='trial_days_left' || col.name=='plan' || col.name=='payment_status' || col.name=='account_status'){
                        val=String(item[col.name] )
                        val=val.trim()?.toLowerCase() || null
                    }
                    else if(col.name=='created_timestamp'){
                        val=sharedService.showDate(item[col.name]*1000).toLowerCase()
                        
                    }
                    else if(col.name=='plan_details'){
                        val=item.plan_details?.currency+item.plan_details?.actual_price
                    }
                    if(val && val?.includes(searchQuery)){
                        flag=true
                    }
                })
                return flag ? item : 0
            })
        }
        setTableData(data)
    },[searchQuery])

    const handleSort = (column:string|null) => {
        let sortDir=''
        if(column!=''){
            if (sortBy === column) {
              sortDir=sortOrder === 'asc' ? 'desc' : 'asc'
              setSortOrder(sortDir);
            } else {
              sortDir='asc'
              setSortBy(column);
              setSortOrder(sortDir);
            }
        }
        else{
            column=sortBy
            sortDir=sortOrder
        }
        const data = _.cloneDeep(tableData)
        let sortedData = []
        if (!column || sortDir === '') {
            setTableData(data)
            return
        }
        sortedData = data.sort((a:any, b:any) => {
            const isAsc = (sortDir === 'asc')
            if(column=='plan_details'){
                return (sharedService.compare((a[column]['actual_price'] || ''), (b[column]['actual_price'] || ''), isAsc) || 0)
            }
            return (column=='action' || column==null) ? 0 : (sharedService.compare((a[column] || ''), (b[column] || ''), isAsc) || 0)
        })
        setTableData(sortedData)
    };

    if (isLoading) {
        return (
            <LoaderComponent/>
        );
    }
    return (
        <>
            <div className="row mx-0">
                <div className="col-12 mb-3 d-flex flex-wrap">
                    <div className="w-fit border-end px-3">
                        <Typography component={"h4"} variant={'subtitle1'} className="mb-0">No. of clients</Typography>
                        <Typography component={"h1"} variant={"h5"} className="font-primary fw-bold mb-0">{kpiData?.no_of_clients || 0}</Typography>
                    </div>
                    {
                        payEnabled && 
                        <>
                            <div className="w-fit border-end px-3">
                                <Typography component={"h4"} variant={'subtitle1'} className="mb-0">No. of Paid clients</Typography>
                                <Typography component={"h1"} variant={"h5"} className="font-primary fw-bold mb-0">{kpiData?.no_of_paid_clients || 0}</Typography>
                            </div>
                            <div className="w-fit border-end px-3">
                                <Typography component={"h4"} variant={'subtitle1'} className="mb-0">No. of Trials</Typography>
                                <Typography component={"h1"} variant={"h5"} className="font-primary fw-bold mb-0">{kpiData?.no_of_trials || 0 }</Typography>
                            </div>
                            <div className="w-fit border-end px-3">
                                <Typography component={"h4"} variant={'subtitle1'} className="mb-0">Signups this month</Typography>
                                <Typography component={"h1"} variant={"h5"} className="font-primary fw-bold mb-0">{kpiData?.no_of_signups?.configured ? (kpiData?.no_of_signups?.count || 0) : 'N/A'}</Typography>
                            </div>
                        </>
                    }
                </div>
                <div className="col-12 d-flex justify-content-end align-items-between">
                        <TextField
                            label={`Search`}
                            type="search"
                            variant="filled"
                            value={searchQuery}
                            className="col-2"
                            placeholder="Search"
                            InputProps={{
                                startAdornment: (
                                  <InputAdornment position="start">
                                    <Search />
                                  </InputAdornment>
                                ),
                              }}
                            onChange={(e)=>handleFilterChange(e)}
                        />
                </div>
                <div className="col-12 my-3">
                    <TableContainer component={Paper} className="table-container" elevation={3} style={{maxHeight:'calc(100vh - 300px)',minHeight:'150px',overflow:'auto',width:'100%'}}>
                        <Table>
                            <TableHead className="stick-top">
                                <TableRow>
                                {columns.map((col: any, index) => (
                                    <TableCell key={index} style={{ fontWeight: "bold",background: '#efefef' }} onClick={() => handleSort(col.name)}>
                                        <TableSortLabel active={sortBy === col.name} direction={sortBy === col.name ? sortOrder : 'asc'}>
                                        {col.display_name || col.name}
                                        </TableSortLabel>
                                    </TableCell>
                                ))}
                                {
                                    payEnabled &&
                                    <TableCell style={{ fontWeight: "bold",background: '#efefef' }}>
                                        Actions
                                    </TableCell>
                                }
                                </TableRow>
                            </TableHead>
                            {!isLoading &&
                                <TableBody>
                                    {tableData.map((row,indx) => (
                                    <TableRow key={indx}>
                                        {columns.map((col: any, index) => (
                                        <TableCell key={index} sx={{py:2}}>
                                            {
                                            (col.name=='name' || col.name=='email' || col.name=='trial_days_left' || col.name=='plan') && 
                                            row[col.name]
                                            }
                                            {
                                            (col.name=='created_timestamp') && 
                                            sharedService.showDate(row[col.name]*1000)
                                            }
                                            {
                                            (col.name=='plan_details') && 
                                            <>
                                            {row.plan_details?.currency || ''}{row.plan_details?.actual_price}
                                            </>
                                            }
                                            {
                                            (col.name=='account_status') && 
                                            <>
                                                {
                                                    row.account_status=='Active'
                                                    &&
                                                    <span className="badge rounded-pill bg-primary-n">Active</span>
                                                }
                                                {
                                                    row.account_status=='Trial'
                                                    &&
                                                    <span className="badge rounded-pill bg-warning">Trial</span>
                                                }
                                                {
                                                    row.account_status=='Trial expired'
                                                    &&
                                                    <span className="badge rounded-pill bg-danger">Trial expired</span>
                                                }
                                            </>
                                            }
                                            {
                                            (col.name=='payment_status') && 
                                            <>
                                                {
                                                    row.payment_status=='Paid'
                                                    &&
                                                    <span className="badge rounded-pill bg-success">Paid</span>
                                                }
                                                {
                                                    row.payment_status=='Overdue'
                                                    &&
                                                    <span className="badge rounded-pill bg-danger">Overdue</span>
                                                }
                                            </>
                                            }
                                        </TableCell>
                                        ))}
                                        {
                                            payEnabled &&
                                            <TableCell sx={{py:1}}>
                                                <Tooltip title={row.account_status=='Active' ? 'Edit trial days : Not allowed for active accounts' : 'Edit trial days'}>
                                                    <span>
                                                        <IconButton
                                                        color="primary"
                                                        disabled={row.account_status=='Active'}
                                                        onClick={() => openEditForm(row)}
                                                        >
                                                        <EditIcon />
                                                        </IconButton>
                                                    </span>
                                                </Tooltip>
                                            </TableCell>
                                        }
                                    </TableRow>
                                    ))}
                                </TableBody>
                            }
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
                </div>
            </div>
            <EditTrialDays open={isEditTrialOpen} dialogData={dialogData} onClose={closeEditForm} onEditTrial={handleEditForm} />

        </>
    )
}

export default AdminOverview;