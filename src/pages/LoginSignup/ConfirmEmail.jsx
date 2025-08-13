import React from 'react'
import { useNavigate } from 'react-router'

const ConfirmEmail = () => {
  
   const navigate = useNavigate();
  
  return (
    <div>
       <div className="p-8 h-screen flex flex-col justify-center items-center">
  <div className="flex flex-col items-center">
    {/* Spinner */}
    <div className="w-16 h-16 border-4 border-customPurple border-t-transparent rounded-full animate-spin mb-4"></div>

    <h1 className="text-2xl font-bold  text-center">
      An verification email is sent to your email please confirm that 
    </h1>

    <button
      className="text-blue-500 underline mt-4"
      onClick={() => navigate("/signup")}
    >
      Sign up again
    </button>
  </div>
</div>
    </div>
  )
}

export default ConfirmEmail
