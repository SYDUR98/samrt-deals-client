import axios from "axios";
import useAuth from "./useAuth";
import { useEffect } from "react";
import { useNavigate } from "react-router";

const instance = axios.create({
    baseURL: 'https://smart-deals-api-server-nu.vercel.app'
})



const useAxiosSecure = () =>{
    const {user,logOut} = useAuth()
    const navigate = useNavigate()
    
  useEffect(()=>{

    // request interceptor 
     const requestInterceptor =  instance.interceptors.request.use((config)=>{
        // console.log('config status:',config)
        const token = user.accessToken;
        if(token){
          config.headers.Authorization = `Bearer ${token}`
        }
        return config
    })

    // response interceptor 

   const responseInterseptor =  instance.interceptors.response.use(res=>{
      return res
    },err=>{
      // console.log('error insite the interseptors',err)
      const status = err.status;
      if(status === 401 || status === 403){
        console.log('log out the user for request')
        logOut()
        .then(()=>{
          // navigate user to the login page
          navigate('/register')

        })
      }

    })


    return () =>{
        instance.interceptors.request.eject(requestInterceptor)
        instance.interceptors.response.eject(responseInterseptor)
    }

  },[user])
    return instance
}

export default useAxiosSecure;