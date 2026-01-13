'use client'
import dynamic from 'next/dynamic'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useState } from 'react'
const AddPageFormComponent = dynamic(() => import('../../components/common/AddPageFormComponent'))

export default function EditPage() {
    const searchParams=useSearchParams()
    const pathname=usePathname()
    const router=useRouter()
    const [table,setTable]=useState('')
    const [action,setAction]=useState('edit')
    useEffect(()=>{
        let page=searchParams.get('page')
        if(pathname.includes('edit')){
            setAction('edit')
        }
        if(page){
            setTable(page)
        }
        else{
            router.push('settings')
        }
    },[])
    return (
        <>
        <AddPageFormComponent table={table} action={action}></AddPageFormComponent>
        </>
    )
}