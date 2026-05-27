import API from "./axios";

export const signupApi=async(data)=>{
    return API.post("/auth/register",data);
}

export const loginApi=async(data)=>{
    return API.post("/auth/login",data);
}