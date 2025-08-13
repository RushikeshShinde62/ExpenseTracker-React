// src/components/Login.jsx
import React, { useState } from "react";
import { supabase } from "../../supabase/SupaBaseClient";
import { Link, useNavigate } from "react-router";
import GoogleLogin from "../../components/GoogleLogin";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState("");

  const [success, SetSuccess] = useState("");

  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

const handleForgotPassword = async (e) => {
  e.preventDefault();
  setError("");
  SetSuccess("");

  if (!email) {
    setError("Please enter your email.");
    return;
  }

  const { data, error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${import.meta.env.VITE_PUBLIC_APP_URL}`
  });

  if (error) {
    console.error("Password reset error:", error.message);
    setError("Error sending reset email: " + error.message);
    return;
  }

  SetSuccess("Password reset email sent. Check your inbox.");
};

 

  return (
    <div>
      <img src="/logos/main.png" className="w-[150px]  p-2" />

      <div className="flex items-center justify-center">
        <div
          className="bg-white font-inter p-8 rounded-lg border h-[512px] w-[417px] shadow-[0_0_30px_5px_rgba(232,219,248,1)] 
 text-[24px] font-semibold "
        >
          <div className="flex justify-center mt-20 gap-2">
            <h2 className="text-2xl font-semibold text-[#4b5563] mb-8 text-center">
              Forgot Password ?
            </h2>
          </div>
          <h2 className="flex justify-center -mt-5 ml-10 items-center font-normal text-[14px] text-[#4b5563] text-center max-w-[250px] ">
            We will send information to your Registered E-mail...
          </h2>

          <form onSubmit={handleForgotPassword} className="h-[412px]">
            <div className="mb-8 mt-5 font-normal">
              <input
                type="email"
                className="p-3 border mt-5 rounded-lg w-[350px] h-[49px] text-lg leading-[49px] focus:outline-none focus:ring-2 focus:ring-blue-400"
                value={email}
                placeholder="Email"
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
              />
            </div>

            {success && (
              <div className="text-green-500 text-sm flex justify-center items-center mb-2">
                Email has been sent to your Registered Email Address
              </div>
            )}
 
  
            {error && (
              <div className="text-red-500 text-sm flex justify-center items-center mb-2">
                Error while login plz try again later
              </div>
            )}

            <div className="flex justify-center items-center mt-5">
             <button
                type="submit"
                className="w-full h-[48.4px] font-semibold text-[18px] bg-customPurple text-white rounded-lg disabled:opacity-50"
                disabled={loading}
              >
                {loading ? "Send..." : "Send"}
              </button>
            
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
