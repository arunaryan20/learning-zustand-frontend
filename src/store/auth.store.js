import { create } from "zustand";
import toast from "react-hot-toast";

import { loginApi, signupApi } from "../api/auth.api";

const useAuthStore = create((set) => ({
  user: null,
  token: localStorage.getItem("token") || null,
  loading: false,
  signup: async (data, navigate) => {
    try {
      set({ loading: true });
      await signupApi(data);
      toast.success("Registration successful");
      navigate("/");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Registration failed");
    } finally {
      set({ loading: false });
    }
  },
  login: async (data, navigate) => {
    try {
      set({ loading: true });
      const res = await loginApi(data);
      const userData = res.data;
      localStorage.setItem("token", userData?.data?.token);
      localStorage.setItem("userId",userData?.data?.userId);
      localStorage.setItem("name",userData?.data?.name);
      localStorage.setItem("email",userData?.data?.email);
      set({
        user: { name: userData?.data?.name, email: userData?.data?.email },
        token: userData?.data?.token,
      });
      toast.success("Login successful");
      navigate("/home");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Login failed");
    } finally {
      set({ loading: false });
    }
  },
}));

export default useAuthStore;
