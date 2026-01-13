/* eslint-disable react-hooks/rules-of-hooks */
'use client'
import { SharedService } from "@/services/shared.service"
import { Box, Tabs, Tab } from "@mui/material"
import { useSearchParams } from "next/navigation"
import { useEffect, useState } from "react"
import CrudTable from "./common/CrudTable"
import LoaderComponent from "./common/LoaderComponent"
import Navbar from "./common/Navbar"
import Sidebar from "./common/Sidebar"
import './Settings.css';


export default function settingsComponent() {
  const [mainTables, setMainData] = useState<any[]>([])
  const [lookupTables, setLookupData] = useState<any[]>([])
  const [virtualTables, setVirtualData] = useState<any[]>([])
  const [isLoading, setLoading] = useState(true)
  const [tableChange, setTableChange] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedTable, setSelectedTable] = useState<any | null>(null);
  const [selectedVirtualData, setSelectedVirtualData] = useState<any | null>(null);
  const [tabValue, setTabValue] = useState(0);
  const [updateTab, setUpdateTab] = useState(false);
  const sharedService=SharedService.prototype

  const handleToggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  interface SidebarProps {
    isOpen: boolean;
    isDarkmode?: boolean;  // This should make the property optional
    virtualTables: any[];
    mainTables: any[];
    lookupTables: any[];
    onItemSelected: (item: any) => void;
    selectedTable: any;
    tabIndex: number | null;
    handleSidebarWidthChange: (expanded: boolean) => void;
    mainSidebarChange: (expanded1: boolean) => void;
  }
  

  const handleTableSelected = (item: any) => {
    setTableChange(item!==selectedTable)
    if(item.type==4){
      selectVirtualData(null)
      setUpdateTab(tabValue!==0)
      setTabValue(0)
    }
    // if(tab){
    //   setUpdateTab(Number(tab)!==tabValue)
    //   setTabValue(Number(tab))
    // }
    setSelectedTable(item);
    setTimeout(() => {
      setUpdateTab(false)
      setTableChange(false)
    }, 50);
  };

  const loadPage = () => {
    setMainData(sharedService.mainTableList || [])
    setLookupData(sharedService.lookupTableList || [])
    setVirtualData(sharedService.virtualTableList || [])
    setSelectedTable(sharedService.mainTableList?.[0] || sharedService.lookupTableList?.[0] || sharedService.virtualTableList[0] || null);
    setLoading(false)
  }

  function a11yProps(index: number) {
    return {
      id: `simple-tab-${index}`,
      'aria-controls': `simple-tabpanel-${index}`,
    };
  }

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setUpdateTab(newValue!==tabValue)
    setTabValue(newValue);
    setTimeout(() => {
      setUpdateTab(false)
    }, 50);
  };

  useEffect(() => {
    if(!sharedService.schema){
     sharedService.getSchema().then(()=> loadPage())
    }
    if(sharedService.schema){
      loadPage()
    }
  }, [])

  const selectVirtualData = (data:any) =>{
    console.log(data,'sssssssss')
    setSelectedVirtualData(data)
  }

  return (
    <div style={{ display: 'flex' , overflow: 'hidden'}}>
      <div style={{ flex: 1}}>
        <Navbar handleToggleSidebar={handleToggleSidebar} settingsPage={true} />
        <div className="row mx-0 curve" style={{ display: 'flex' ,maxWidth: '100vw',backgroundColor: '#EDE9E7'}}>
          {isLoading && 
            <LoaderComponent/>
          }
          {
            !isLoading && !mainTables.length && !lookupTables.length && 
            <p>No tables data</p>
          }
          { !isLoading && (mainTables.length || lookupTables.length) &&
            <>
            {
            sidebarOpen 
            && 
            <div className="col-xl-2 col-md-3 px-0" style={{backgroundColor:'white', borderTopLeftRadius: '50px'}}>
              <Sidebar 
                isOpen={sidebarOpen} 
                virtualTables={virtualTables} 
                mainTables={mainTables} 
                lookupTables={lookupTables} 
                onItemSelected={handleTableSelected} 
                selectedTable={selectedTable} 
                tabIndex={selectedTable.type == 4 ? tabValue : null} 
                handleSidebarWidthChange={function (expanded: boolean): void {} } 
                mainSidebarChange={function (expanded1 : boolean): void {}}
                isDarkmode={false} // Add this line
              />
            </div>
            }
            {(selectedTable && !tableChange &&
            (
            <div className={`${sidebarOpen ? 'col-xl-10 col-md-9 px-4' : 'col-xl-12 col-md-12'}`} style={{ transition: 'all .3s' ,padding:'0px',backgroundColor:'white', borderTopRightRadius :'50px' }}>
              {
                selectedTable.type!==4 && 
                <CrudTable table={selectedTable} />
              }
              {
                selectedTable.type==4 && 
                <>
                {/* <Box sx={{ width: '100%' }}>
                    <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                        <Tabs value={tabValue} onChange={handleTabChange} className='mx-0 mb-0' variant="scrollable" scrollButtons="auto" aria-label="basic tabs example">
                          {selectedTable.children.map((table: any, cIndex: any) => (
                            <Tab className="col-6" key={cIndex} label={(table.display_name || table.name)} {...a11yProps(cIndex)} />
                          ))}
                        </Tabs>
                    </Box>
                </Box> */}
                {
                  !updateTab && 
                  <>
                  {selectedTable.children.map((table: any, cIndex: any) => (
                    <div className="mb-3 border-bottom" key={cIndex} >
                      <CrudTable 
                      table={table} 
                      isVirtual={cIndex==0 ? table : null} 
                      virtualParent={cIndex==0 ? null : selectedTable?.children[0]} 
                      virtualSelected = {cIndex==0 ? null : selectedVirtualData}
                      onVirtualSelect={(data:any)=>{
                        if(cIndex==0){
                          selectVirtualData(data)
                        }
                      }}/>
                    </div>
                  ))}
                  </>
                }
                </>
              }
            </div>
            ))}
            </>
          }
        </div>
      </div>
    </div>
  );
}