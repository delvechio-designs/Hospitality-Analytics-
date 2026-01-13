'use client'
import { showToast } from "@/components/common/toast";
import { useRouter } from "next/navigation";
import { useSearchParams } from "next/navigation";
// import { useRouter } from "next/router";
import { useEffect } from "react";

const OauthLogin = () => {
    const router = useRouter();
    const searchParams = useSearchParams();
    const searchPage = searchParams?.get('data');
    
    useEffect(() => {
        if (searchPage) {
            const data = JSON.parse(searchPage);
            localStorage.setItem('loginUser', 'true');
            localStorage.setItem('token', data?.token);
            localStorage.setItem('userData', JSON.stringify(data));
            showToast('Login Successfully', 'success')
            if (data.user?.is_admin) {
              router.push('/admin')
            }
            else {
              router.push('/settings')
            }
            // Handle other logic here
        }else{
          showToast('Something went Wrong','error')
        }
    }, [searchPage]);

    return (
        <></>
    )
};

export default OauthLogin;
