'use client'
import CrudTable from "@/components/common/CrudTable"
import { SharedService } from "@/services/shared.service"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"

export default function Page() {
  const pathname = usePathname()
  const sharedService = SharedService.prototype;
  const [selectedTable,setSelectedTable]=useState<any>(null)
  const [selectedVirtualData, setSelectedVirtualData] = useState<any | null>(null);

  useEffect(() => {
    let tableName = pathname.split('/').pop()
    let tableList = [...sharedService.mainTableList,...sharedService.lookupTableList,...sharedService.virtualTableList,...sharedService.childrenTables]
    setSelectedTable(tableList.find(item=>item.name==tableName))
  }, [])

  const selectVirtualData = (data:any) =>{
    setSelectedVirtualData(data)
  }
  
  return (
      selectedTable && 
      <>
      {
        selectedTable.type==4 && 
        <>
          {selectedTable.children.map((table: any, cIndex: any) => (
            <div className="mb-3 border-bottom" key={cIndex} >
              <CrudTable 
              table={table} 
              isVirtual={cIndex==0 ? table : null} 
              virtualParent={cIndex==0 ? null : selectedTable?.children[0]} 
              virtualSelected = {cIndex==0 ? null : selectedVirtualData}
              virtualName = {selectedTable.name}
              onVirtualSelect={(data:any)=>{
                if(cIndex==0){
                  selectVirtualData(data)
                }
              }}/>
            </div>
          ))}
        </>
      }
      {
        selectedTable.type!==4 && 
        <CrudTable table={selectedTable} />
      }
      </>
  )
}