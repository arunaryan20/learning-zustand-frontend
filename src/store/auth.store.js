import { create } from "zustand";

import { loginApi,signupApi } from "../api/auth.api";

const useAuthStore= create((set)=>({
    user:null,
    token: localStorage.getItem("token") || null,
    loading:false,
    signup: async(data,navigate)=>{
        try{
              set({loading:true});
              await signupApi(data);
              navigate("/");
        }catch(err){
           console.log(err);
        }finally{
            set({loading:false});
        }
    },
    login: async(data,navigate)=>{
        try{
              set({loading:true});
              const res=await loginApi(data);
              const userData=res.data;
              localStorage.setItem("token",userData.token);
              set({
                user:{name:userData?.name,email:userData?.email},
                token:userData?.token
              })
              navigate("/home");
        }catch(err){
            console.log(err);
        }finally{
            set({loading:false});
        }
    }
}))

export default useAuthStore;