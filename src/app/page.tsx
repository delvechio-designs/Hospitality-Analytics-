'use client'
import { redirect } from 'next/navigation'

export default function App() {
  let token:any= localStorage.getItem('token')
  if(token){
    redirect('/settings')
  }
  else{
    redirect('/login')
  }
}