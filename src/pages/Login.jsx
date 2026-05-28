import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuthStore from "../store/auth.store";
import Loader from "../components/Loader";

const Login = () => {
  const navigate = useNavigate();
  const { login, loading } = useAuthStore();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await login(formData, navigate);
  };
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-slate-300 py-8 px-20 rounded-md">
        <p className="text-2xl font-bold mb-4 text-center">Login</p>
        <form className="flex flex-col w-70">
          <label htmlFor="email" className="text-xl font-semibold">
            Email
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter email"
            className="mt-2 rounded-md px-3 py-2 border border-black border-1 focus:border-orange-500 focus:outline-none "
          />
          <label htmlFor="password" className="text-xl font-semibold pt-4">
            Password
          </label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter password"
            className="mt-2 rounded-md px-3 py-2 border border-black border-1 focus:border-orange-500 focus:outline-none"
          />
          <button
            type="submit"
            onClick={handleSubmit}
            className="flex items-center justify-center bg-orange-500 mt-6 px-4 py-2 rounded-md text-white font-semibold cursor-pointer"
          >
            {loading ? (
              <Loader />
            ) : (
              "Login"
            )}
          </button>
        </form>
        <p className="text-center pt-6">
          Don't have an account?{" "}
          <Link to="/signup" className="text-orange-500 hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
