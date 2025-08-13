// src/components/Signup.jsx
import React, { useState } from 'react';
import { supabase } from '../../supabase/SupaBaseClient';
import { Link, useNavigate } from 'react-router';

// const Signup = () => {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');

//     const [error ,setError] = useState('');
//   const [loading ,setLoading] = useState('');

//   const [success ,SetSuccess] = useState('');

//   const navigate =useNavigate();

// const handleSignup = async (e) => {
//   e.preventDefault();
//   setError('');
//   SetSuccess('');

//   const { data, error } = await supabase.auth.signUp({
//     email,
//     password,
//   });

//   if (error) {
//     console.error("Signup error:", error.message);
//     setError(error.message); // Show specific error to user
//     return;
//   }

//   console.log("Signup success:", data);
//   SetSuccess("Confirmation email sent! Please check your inbox.");
//   setEmail('');
//   setPassword('');
//   navigate('/confirm');
// };



//   return (
//     <div>
//          <img src="/sidebar/mainlogo.png" className="w-[123px] p-3" />
//       <div className="flex items-center justify-center">
//         <div className="bg-white font-inter p-8 rounded-lg border w-[417px] shadow-[0_0_30px_5px_rgba(180,120,255,0.4)]">
//           <h2 className="text-2xl font-semibold mb-8 text-center">Signup now </h2>
//           <form onSubmit={handleSignup} className='h-[412px]'>
//             <div className="mb-8 mt-5">
//               <input
//                 type="email"
//                 className="p-3 border mt-5 rounded-lg w-[350px] h-[49px] text-lg leading-[49px] focus:outline-none focus:ring-2 focus:ring-blue-400"
//                 value={email}
//                 placeholder="Email"
//                 onChange={(e) => setEmail(e.target.value)}
//                 autoComplete="email"
//                 required
//               />
//             </div>

//             <div className="mb-6 flex items-center">
//               <input
//                 type="password"
//                 placeholder="Password"
//                 className="p-3 border rounded-lg w-[350px] h-[49px] text-lg leading-[49px] focus:outline-none focus:ring-2 focus:ring-blue-400"
//                 value={password}
//                 autoComplete="current-password"
//                 onChange={(e) => setPassword(e.target.value)}
//                 required
//               />
            
//             </div>
//    {success && (
//     <div className='bg-green-400 text-white px-2 py-2  max-w-[400px] rounded-md'>
//             {success}
//       </div>    
//       )}

//        {error && (
//     <div className='bg-red-500 text-white px-2 py-2  max-w-[400px] rounded-md'>
//           {error}
//       </div>    
//       )}
           
//            <div className="flex justify-center items-center mt-10">
//  <button
//               type="submit"
//               className="w-full h-[48.4px] font-semibold text-[18px] bg-customPurple text-white rounded-lg disabled:opacity-50"
//               disabled={loading}
//             >
//               {loading ? "Signing in..." : "Signin"}
//             </button>
//            </div>


// <Link to="/">
// <div className='flex justify-center items-center mt-7 text-customPurple cursor-pointer underline-offset-1 underline '>
// <p>Already have an account ? Login !! </p>
// </div>
// </Link>


//            </form>

//            </div>
//            </div>
//  </div>
//   );
// };


function Signup() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

    const [success ,SetSuccess] = useState('');


const handleSignup = async (e) => {
  e.preventDefault();
  setError('');
  SetSuccess('');

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  });

  if (error) {
    console.error("Signup error:", error.message);
    setError(error.message); // Show specific error to user
    return;
  }

  console.log("Signup success:", data);
  SetSuccess("Confirmation email sent! Please check your inbox.");
  setEmail('');
  setPassword('');
  navigate('/confirm');
};


  const togglePasswordVisibility = () => {
    setShowPassword(true);
  
    // Automatically hide the password after 2.5 seconds
    setTimeout(() => {
      setShowPassword(false);
    }, 2500); //

  };

  const toggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword(true);
  
    // Automatically hide the password after 2.5 seconds
    setTimeout(() => {
      setShowConfirmPassword(false);
    }, 2500); // 2.5 seconds
  };

  return (
    <div>
         <img src="/logos/main.png" className="w-[150px] p-1 " />
    <div className=" flex items-center xl:-mt-10  2xl:-mt-0 justify-center">
    <div className="bg-white font-inter p-8 rounded-lg border w-[417px] shadow-[0_0_30px_5px_rgba(232,219,248,1)] ">
     <div className='text-[24px] font-semibold flex gap-1 flex-row justify-center mt-4'>
       <h2 className="text-2xl font-semibold mb-4 text-center"> Sign Up To</h2>
          <h2 className=" text-customPurple text-center"> Vyay</h2>
          
     </div>
        {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>}
        <form onSubmit={handleSignup}>
          <div className="mb-2 mt-5">
            <input
              type="text"
              placeholder='Name'
              className="p-3 border rounded-lg w-[350px] h-[48px] text-lg leading-[48px] focus:outline-none focus:ring-2 focus:ring-blue-400 mb-3"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="name"
              required
            />
          </div>
          <div className="mb-5">
            <input
             type="email"
                className="p-3 border  rounded-lg w-[350px] h-[49px] text-lg leading-[49px] focus:outline-none focus:ring-2 focus:ring-blue-400"
                value={email}
                placeholder="Email"
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
            />
          </div>
          <div className="mb-5 flex items-center">
            <input
              type={showPassword ? "text" : "password"}
              placeholder='Choose Password'
              className="p-3 border rounded-lg w-[350px] h-[48px] text-lg leading-[48px] focus:outline-none focus:ring-2 focus:ring-blue-400"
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
          <div className="mb-5 flex items-center">
            <input
              type={showConfirmPassword ? "text" : "password"}
              placeholder='Confirm Password'
              className="p-3 border rounded-lg w-[350px] h-[48px] text-lg leading-[48px] focus:outline-none focus:ring-2 focus:ring-blue-400"
              value={confirmPassword}
              autoComplete="new-password"
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
             <img 
               src="/logos/eye.png" 
               className="h-[14.71px] w-[25px] cursor-pointer -ml-10" 
               onClick={toggleConfirmPasswordVisibility}
               alt={showConfirmPassword ? "Hide password" : "Show password"}
             />
          </div>
                      <div className="flex justify-center items-center"> 
         {success && (
    <div className='bg-green-400 text-white px-2 py-2  max-w-[400px] rounded-md'>
            {success}
      </div>    
      )}

       {error && (
    <div className='bg-red-500 text-white px-2 py-2  max-w-[400px] rounded-md'>
          {error}
      </div>    
      )}
           
           <div className="flex justify-center items-center ">
 <button
              type="submit"
              className=" h-[48.4px] font-semibold text-[18px] w-[350px] bg-customPurple text-white rounded-lg disabled:opacity-50"
              disabled={loading}
            >
              {loading ? "Signing Up..." : "Sign Up"}
            </button>
           </div>
          </div>
        </form>
        <p className="text-center text-[13.81px] mt-1 font-normal">
          Already have an account?{' '}
          <Link to="/" className="text-customPurple font-bold">
            Login
          </Link>
        </p>
      
      </div>
      </div>
    </div>
  );
}

export default Signup;
