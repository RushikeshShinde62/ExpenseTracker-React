// src/components/Login.jsx
import React, { useEffect, useState } from 'react';
import { supabase } from "@/supabase/SupaBaseClient";
import { Link, useNavigate } from 'react-router-dom';
import GoogleLogin from '../../components/GoogleLogin';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error ,setError] = useState('');
  const [loading ,setLoading] = useState('');

  const [success ,SetSuccess] = useState("");

    const [showPassword, setShowPassword] = useState(false);
  

  const navigate =useNavigate();


const handleLogin = async (e) => {
  e.preventDefault();
  setError('');
  SetSuccess('');

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    console.error("Login error:", error.message);

    if (error.message.includes("Email not confirmed")) {
      setError("Please confirm your email before logging in.");
    } else if (error.message.includes("Invalid login credentials")) {
      setError("Invalid email or password.");
    } else {
      setError("Login failed. " + error.message);
    }
    return;
  }

  SetSuccess("Login successful! Redirecting...");
  setTimeout(() => {
    SetSuccess('');
    navigate('/app/home');
  }, 3000);
};


 useEffect(() => {
  if (error) {
    const timer = setTimeout(() => {
      setError("");
    }, 3000);
    return () => clearTimeout(timer);
  }
}, [error]);

 useEffect(() => {
  if (success) {
    const timer = setTimeout(() => {
      SetSuccess("");
    }, 3000);
    return () => clearTimeout(timer);
  }
}, [success]);

  const togglePasswordVisibility = () => {
    setShowPassword(true);
  
    // Automatically hide the password after 2.5 seconds
    setTimeout(() => {
      setShowPassword(false);
    }, 2500); //

  };



  return (
    <div className='min-h-screen'>
      <img src="/logos/main.png" className="w-[150px]  p-2" />
   

       
       

      <div className="flex items-center justify-center">
        <div className="bg-white dark:bg-white font-inter p-8 rounded-lg border h-[512px] w-[417px] shadow-[0_0_30px_5px_rgba(232,219,248,1)] 
 text-[24px] font-semibold ">
          <div className='flex justify-center  gap-2'>
            <h2 className="text-2xl font-semibold mb-8 text-center">Welcome to </h2> <p className='text-[#662CAA] text-[24px] font-semibold'>Vyay </p> 
          </div>
                       <h2 className='flex justify-center -mt-6'>for Business !</h2>
                       
  {success && (
         <div className='text-green-500 -mb-3 mt-2 text-sm flex justify-center'>
            Login Success Navigating to dashboard 
      </div>    
      )}

       {error && (
        <div className='text-red-500 -mb-3 mt-2 text-sm flex justify-center'>
           Error while login plz try again later
      </div>    
      )}

          <form onSubmit={handleLogin} className='h-[412px]'>
            <div className="mb-8 mt-5 font-normal">
              <input
                type="email"
                className="p-3 border dark:bg-white mt-5 rounded-lg w-[350px] h-[49px] text-lg leading-[49px] focus:outline-none focus:ring-2 focus:ring-blue-400"
                value={email}
                placeholder="Email"
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
              />
            </div>

            <div className="flex items-center font-normal">
            <input
              type={showPassword ? "text" : "password"}
              placeholder='Choose Password'
              className="p-3 border dark:bg-white rounded-lg w-[350px] h-[48px] text-lg leading-[48px] focus:outline-none focus:ring-2 focus:ring-blue-400"
              value={password}
              autoComplete="new-password"
              onChange={(e) => setPassword(e.target.value)}
              required
            />
             <img 
               src="/logos/eye.png" 
               className="h-[14.71px] w-[25px] cursor-pointer -ml-10" 
               onClick={togglePasswordVisibility}
               alt={showPassword ? "Hide password" : "Show password"}
             />
            </div>
                     <Link to="/forgot"> 
                     <p className='text-[12px] font-medium text-customPurple p-1'>Forgot your password ?</p></Link>

 
          
           
           <div className="flex justify-center items-center mt-10">
 <button
              type="submit"
              className="w-full h-[48.4px] font-semibold text-[18px] bg-customPurple text-white rounded-lg disabled:opacity-50"
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login"}
            </button>
           </div>

        

<Link to="/signup">
<div className='flex justify-center items-center mt-2 '>
<p className='text-[13px] font-normal'>Don’t have an account?  </p> <p className='text-customPurple font-bold text-[13px]'>SignUp</p> 
</div>
</Link>

          </form>
          <div className='-mt-[6rem] ml-[70px]' >
            <GoogleLogin/>
        </div>
        </div>
      </div>
    </div>


     

   
 



  );
};

export default Login;
