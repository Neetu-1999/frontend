// import React from 'react'

// import type { ReactNode } from 'react'

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { storeTokens, refreshToken } from "../utils/auth";


interface LoginPageProps {
  onLogin?: () => void;
}

const LoginPage = ({ onLogin }: LoginPageProps) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  // periodically refresh token while this component is mounted
  useEffect(() => {
    const interval = setInterval(() => {
      refreshToken();
    }, 1000 * 60 * 4); // every 4 minutes
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    try {
      const apiUrl = `${import.meta.env.VITE_API_BASE_URL}auth/login/`;
      const res = await fetch(apiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data?.detail || "Login failed");
      }

      // assuming the response contains auth token or user info
      const data = await res.json();
      console.log("login success", data);
      // save tokens if provided
      if (data.access || data.refresh) {
        storeTokens(data);
      }
      if (onLogin) onLogin();
      navigate("/dashboard");
    } catch (err: unknown) {
      console.error(err);
      if (err instanceof Error) {
        setError(err.message || "An error occurred");
      } else {
        setError("An unexpected error occurred");
      }
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 dark:bg-slate-950">
      <div className="flex h-screen flex-col lg:flex-row">

        {/* LEFT PANEL */}
        <div className="flex flex-1 flex-col z-10 bg-white dark:bg-slate-950">
          
          <div className="flex flex-1 items-center w-full max-w-md mx-auto px-6 pb-10">
            <div className="w-full">
              <div className="mb-6 sm:mb-8">
                <h1 className="mb-2 text-2xl font-semibold text-gray-800 dark:text-white/90 sm:text-3xl">
                  Sign In
                </h1>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Enter your email and password to sign in.
                </p>
              </div>

              {/* Social Buttons
              
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5">
              <button className="inline-flex items-center justify-center gap-3 py-3 text-sm font-normal text-gray-700 transition-colors bg-gray-100 rounded-lg px-7 hover:bg-gray-200 hover:text-gray-800 dark:bg-white/5 dark:text-white/90 dark:hover:bg-white/10">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M18.7511 10.1944C18.7511 9.47495 18.6915 8.94995 18.5626 8.40552H10.1797V11.6527H15.1003C15.0011 12.4597 14.4654 13.675 13.2749 14.4916L13.2582 14.6003L15.9087 16.6126L16.0924 16.6305C17.7788 15.1041 18.7511 12.8583 18.7511 10.1944Z"
                    fill="#4285F4"
                  />
                  <path
                    d="M10.1788 18.75C12.5895 18.75 14.6133 17.9722 16.0915 16.6305L13.274 14.4916C12.5201 15.0068 11.5081 15.3666 10.1788 15.3666C7.81773 15.3666 5.81379 13.8402 5.09944 11.7305L4.99473 11.7392L2.23868 13.8295L2.20264 13.9277C3.67087 16.786 6.68674 18.75 10.1788 18.75Z"
                    fill="#34A853"
                  />
                  <path
                    d="M5.10014 11.7305C4.91165 11.186 4.80257 10.6027 4.80257 9.99992C4.80257 9.3971 4.91165 8.81379 5.09022 8.26935L5.08523 8.1534L2.29464 6.02954L2.20333 6.0721C1.5982 7.25823 1.25098 8.5902 1.25098 9.99992C1.25098 11.4096 1.5982 12.7415 2.20333 13.9277L5.10014 11.7305Z"
                    fill="#FBBC05"
                  />
                  <path
                    d="M10.1789 4.63331C11.8554 4.63331 12.9864 5.34303 13.6312 5.93612L16.1511 3.525C14.6035 2.11528 12.5895 1.25 10.1789 1.25C6.68676 1.25 3.67088 3.21387 2.20264 6.07218L5.08953 8.26943C5.81381 6.15972 7.81776 4.63331 10.1789 4.63331Z"
                    fill="#EB4335"
                  />
                </svg>
                Sign in with Google
              </button>
              <button className="inline-flex items-center justify-center gap-3 py-3 text-sm font-normal text-gray-700 transition-colors bg-gray-100 rounded-lg px-7 hover:bg-gray-200 hover:text-gray-800 dark:bg-white/5 dark:text-white/90 dark:hover:bg-white/10">
                <svg
                  width="21"
                  className="fill-current"
                  height="20"
                  viewBox="0 0 21 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M15.6705 1.875H18.4272L12.4047 8.75833L19.4897 18.125H13.9422L9.59717 12.4442L4.62554 18.125H1.86721L8.30887 10.7625L1.51221 1.875H7.20054L11.128 7.0675L15.6705 1.875ZM14.703 16.475H16.2305L6.37054 3.43833H4.73137L14.703 16.475Z" />
                </svg>
                Sign in with X
              </button>
            </div> */}


              {/* Divider */}
              {/* <div className="relative py-4 sm:py-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200 dark:border-gray-800" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="bg-white px-3 text-gray-400 dark:bg-slate-950">
                    Or
                  </span>
                </div>
              </div> */}

              {/* FORM */}
              <form className="space-y-6" onSubmit={handleSubmit}>
                {error && (
                  <p className="text-red-500 text-sm">{error}</p>
                )}
                <div>
                  <label className="mb-1 block text-sm font-semibold text-slate-700 dark:text-gray-200">
                    Email <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="email"
                    placeholder="info@gmail.com"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 focus:border-violet-500 focus:ring-2 focus:ring-violet-200 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-semibold text-slate-700 dark:text-gray-200">
                    Password <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="password"
                      placeholder="Enter your password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 focus:border-violet-500 focus:ring-2 focus:ring-violet-200 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                    />
                    <span className="absolute inset-y-0 right-4 flex items-center text-gray-400 text-base">
                      👁
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <label className="inline-flex items-center gap-2 text-gray-700 dark:text-gray-400">
                    <input
                      type="checkbox"
                      className="h-4 w-4 rounded border-slate-300 text-violet-500"
                    />
                    Keep me logged in
                  </label>
                  <button
                    type="button"
                    className="font-medium text-violet-600 dark:text-violet-400 hover:text-violet-700"
                  >
                    Forgot password?
                  </button>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-violet-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/40 hover:bg-violet-500"
                >
                  Sign in
                </button>
              </form>

              <p className="mt-5 text-center text-sm text-gray-700 dark:text-gray-400">
                Don’t have an account?{" "}
                <button
                  type="button"
                  onClick={() => navigate('/signup')}
                  className="font-semibold text-violet-600 hover:text-violet-700 dark:text-violet-400"
                >
                  Sign Up
                </button>
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT PANEL WITH VIDEO */}
        <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 h-full w-full object-cover"
          >
            <source src="/images/globe.mp4" type="video/mp4" />
          </video>

          <div className="absolute inset-0 bg-black/40" />
            <div className="relative z-10 flex flex-col items-center justify-center gap-4 px-6 text-center text-white h-full w-full">
{/*               
              adding the image */}
              {/* <img
              src="/images/logo/auth-logo.svg"
              alt="ValueConv"
              className="mb-2 h-12"
            /> */}

            <p className="max-w-xs text-sm text-white/100">
              Welcome to ValueConv. A virtual conversation agent specialized in logistics.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default LoginPage;
