import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import { supabase } from "../../supabase/SupaBaseClient";


export default function ResetEmail() {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading ,SetLoading] = useState("");
  const navigate = useNavigate();

  // Optional: ensure session exists from reset link
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (!data.session) {
        setError("Invalid or expired reset link.");
      }
    });
  }, []);

  const handleUpdatePassword = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!newPassword || !confirmPassword) {
      setError("Please fill in both fields.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    const { data, error } = await supabase.auth.updateUser({
      password: newPassword,
    });

    if (error) {
      setError(error.message);
      return;
    }

    setSuccess("Password updated successfully.");
    setTimeout(() => {
      navigate("/"); // or "/dashboard" if you want auto-login
    }, 1500);
  };

    useEffect(() => {
  if (error) {
    const timer = setTimeout(() => {
      setError("");
    }, 3000);
    return () => clearTimeout(timer);
  }
}, [error]);

  return (
    // <div className="max-w-sm mx-auto mt-20 p-4 border rounded">
    //   <h2 className="text-xl font-bold mb-4">Reset Your Password</h2>
    //   {error && <p className="text-red-500 mb-2">{error}</p>}
    //   {success && <p className="text-green-500 mb-2">{success}</p>}

    //   <form onSubmit={handleUpdatePassword}>
    //     <input
    //       type="password"
    //       placeholder="New password"
    //       className="border p-2 w-full mb-2"
    //       value={newPassword}
    //       onChange={(e) => setNewPassword(e.target.value)}
    //     />
    //     <input
    //       type="password"
    //       placeholder="Confirm new password"
    //       className="border p-2 w-full mb-4"
    //       value={confirmPassword}
    //       onChange={(e) => setConfirmPassword(e.target.value)}
    //     />
    //     <button
    //       type="submit"
    //       className="bg-blue-500 text-white w-full py-2"
    //     >
    //       Update Password
    //     </button>
    //   </form>
    // </div>
   
     <div>
      <img src="/logos/main.png" className="w-[150px]  p-2" />
    <div className="flex items-center justify-center">
        <div
          className="bg-white font-inter p-8 rounded-lg border h-[512px] w-[417px] shadow-[0_0_30px_5px_rgba(232,219,248,1)] 
 text-[24px] font-semibold "
        >
          <div className="flex justify-center mt-24 gap-2">
            <h2 className="text-2xl font-semibold text-[#4b5563] mb-8 text-center">
             Reset Your Password
            </h2>
          </div>
          {error && <p className="text-red-500 text-sm flex justify-center items-center mb-2">{error}</p>}
{success && <p className="text-green-500 text-sm flex justify-center items-center mb-2">{success}</p>}
  
          {/* <h2 className="flex justify-center -mt-5 ml-10 items-center font-normal text-[14px] text-[#4b5563] text-center max-w-[250px] ">
            We will send information to your Registered E-mail...
          </h2> */}

          <form onSubmit={handleUpdatePassword} className="h-[412px]">
            <div className=" font-normal">
              <input
                type="password"
                className="p-3 border mt-5 rounded-lg w-[350px] h-[49px] text-lg leading-[49px] focus:outline-none focus:ring-2 focus:ring-blue-400"
                 placeholder="New Password"
                 value={newPassword}
               onChange={(e) => setNewPassword(e.target.value)}
                required
              />
            </div>
                 <div className="mb-8  font-normal">
              <input
                type="password"
                className="p-3 border mt-5 rounded-lg w-[350px] h-[49px] text-lg leading-[49px] focus:outline-none focus:ring-2 focus:ring-blue-400"
                 placeholder="Confirm New Password"
                 value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>

           

            <div className="flex justify-center items-center mt-5">
             <button
                type="submit"
                className="w-full h-[48.4px] font-semibold text-[18px] bg-customPurple text-white rounded-lg disabled:opacity-50"
                disabled={loading}
              >
                {loading ? "Login..." : "Update Password"}
              </button>
            
            </div>
          </form>
        </div>
      </div>
    </div>

  );
}






