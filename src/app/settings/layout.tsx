'use client'
import { SharedService } from "@/services/shared.service"
import { useEffect, useState } from "react"
import LoaderComponent from "../../components/common/LoaderComponent"
import Navbar from "../../components/common/Navbar"
import Sidebar from "../../components/common/Sidebar"
import { usePathname, useRouter } from "next/navigation"
import './layout.css'

export default function SettingsLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const [mainTables, setMainData] = useState<any[]>([])
    const [lookupTables, setLookupData] = useState<any[]>([])
    const [virtualTables, setVirtualData] = useState<any[]>([])
    const [isLoading, setLoading] = useState(true)
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [selectedTable, setSelectedTable] = useState<any | null>(null);
    const [loadSchema, setLoadSchema] = useState(false);
    const [sidebarExpanded, setSidebarExpanded] = useState(false);
    const [sidebarMainExpanded, setMainSidebarExpanded] = useState(false);
    const [isMobile, setIsMobile] = useState(false);

    const router = useRouter();
    const [tabValue, setTabValue] = useState(0);
    const pathname = usePathname()
    const sharedService = SharedService.prototype

    useEffect(() => {
        console.log('pathname:', pathname)
        console.log('pathname:', pathname.split('/').pop())
    }, [pathname])

    useEffect(() => {
        const checkIfMobile = () => setIsMobile(window.innerWidth <= 768);
        checkIfMobile();
        window.addEventListener('resize', checkIfMobile);
        return () => window.removeEventListener('resize', checkIfMobile);
    }, []);

    const handleToggleSidebar = () => {
        setSidebarOpen(!sidebarOpen);
    };

    const handleTableSelected = (item: any) => {
        setSelectedTable(item);
    };

    const loadPage = () => {
        setMainData(sharedService.mainTableList || [])
        setLookupData(sharedService.lookupTableList || [])
        setVirtualData(sharedService.virtualTableList || [])
        let path = pathname.split('/').pop()
        let tables = [...sharedService.mainTableList, ...sharedService.lookupTableList, ...sharedService.virtualTableList, ...sharedService.childrenTables]
        let selectedTable = tables.find(item => (item.name == path)) || tables?.[0] || null
        if (path == 'settings' && selectedTable) {
            router.push(`/settings/${selectedTable.name}`)
            setSelectedTable(selectedTable);
        }
        else {
            router.push(`/settings/${selectedTable.name}`)
            setSelectedTable(selectedTable);
        }
        setLoading(false)
    }

    useEffect(() => {
        if (!loadSchema) {
            sharedService.getSchema().then(() => loadPage())
            setLoadSchema(true)
        }
        if (loadSchema) {
            loadPage()
        }
    }, [])

    const handleSidebarWidthChange = (expanded: boolean) => {
        setSidebarExpanded(expanded);
    };

    const mainSidebarChange = (expanded1: boolean) => {
        if (expanded1) {
            setMainSidebarExpanded(!sidebarMainExpanded);
        } else {
            setMainSidebarExpanded(false);
        }
    };

    return (
        <div style={{ display: 'flex', overflow: 'hidden' }}>
            <div style={{ flex: 1 }}>
                <Navbar handleToggleSidebar={handleToggleSidebar} settingsPage={true} />
                <div className="row mx-0 dark-sidebar1 curveBg" style={{ display: 'flex', maxWidth: '100vw' }}>
                    {isLoading &&
                        <LoaderComponent />
                    }
                    {
                        !isLoading && !mainTables.length && !lookupTables.length &&
                        <p>No tables data</p>
                    }
                    {!isLoading && (mainTables.length || lookupTables.length) &&
                        <>
                            {
                                sidebarOpen &&
                                <div className="col-xl-2 col-md-3 px-0" style={{ 
                                    width: sidebarMainExpanded ? '5%' : (sidebarExpanded ? '22%' : '16.6667%'), 
                                    borderRight: '2px solid var(--bgColor-header)', 
                                    backgroundColor: 'var(--bgColor-header)', 
                                    borderTopLeftRadius: '50px' 
                                }}>
                                    <Sidebar 
                                        isOpen={sidebarOpen} 
                                        virtualTables={virtualTables} 
                                        mainTables={mainTables} 
                                        lookupTables={lookupTables} 
                                        onItemSelected={handleTableSelected} 
                                        selectedTable={selectedTable} 
                                        tabIndex={selectedTable?.type == 4 ? tabValue : null} 
                                        handleSidebarWidthChange={handleSidebarWidthChange} 
                                        mainSidebarChange={mainSidebarChange} 
                                        isDarkmode={false} 
                                    />
                                </div>
                            }

                            {
                                sidebarOpen &&
                                <div 
                                    className={`main-content ${sidebarOpen ? 'col-xl-10 col-md-9' : 'col-xl-12 col-md-12'}`} 
                                    style={{ 
                                        padding: '0px', 
                                        borderTopRightRadius: '50px',
                                        borderTopLeftRadius: isMobile ? '50px' : '0',
                                        backgroundColor: 'var(--bgColor-header)', 
                                        width: sidebarMainExpanded ? '95%' : (sidebarExpanded ? '78%' : '83.3333%') 
                                    }}
                                >
                                    {children}
                                </div>
                            }
                        </>
                    }
                </div>
            </div>
        </div>
    );
}