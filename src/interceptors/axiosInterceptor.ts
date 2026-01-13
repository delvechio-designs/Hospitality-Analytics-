'use client'
import axios from 'axios';
import { config } from '@/config';
import { usePathname } from 'next/navigation';

console.log('Current baseURL:', config);

const axiosInterceptor = axios.create({
  baseURL: config, // Replace with your API base URL
});


// Request interceptor
axiosInterceptor.interceptors.request.use(
  (con) => {
    // Modify the request config here (add headers, authentication tokens)
    const accessToken = localStorage.getItem("token") ;

    // If token is present add it to request's Authorization Header
    if (accessToken) {
      if (con.headers) con.headers.token = accessToken;
    }

    const accountId = localStorage.getItem("accountId");
    if (accountId) {
      if (con.headers) con.headers.accountId = accountId;
    }

    return con;
  },
  (error) => {
    // Handle request errors here
    return Promise.reject(error);
  }
);
// End of Request interceptor



// Response interceptor
axiosInterceptor.interceptors.response.use(
  (response) => {
    // Modify the response data here

    return response;
  },
  (error) => {
    // Handle response errors here
    if(error.response.status=='401'){
      window.location.href = '/';
    }
    if(error.response.status=='403'){
      logout()
    }
    return Promise.reject(error.response);
  }
);
// End of Response interceptor
function logout(){
  localStorage.clear()
  if(!window.location.href.includes('/login')){
    window.location.href = '/login';
  }
}
export default axiosInterceptor;
