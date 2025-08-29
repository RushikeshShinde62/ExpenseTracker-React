// src/components/Signup.jsx
import React, { useState } from 'react';
import { supabase } from '../../supabase/SupaBaseClient';
import { Link, useNavigate } from 'react-router';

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
  const [success, setSuccess] = useState('');

  const handleSignup = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    // Validate passwords match
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    // Validate password strength
    if (password.length < 6) {
      setError('Password must be at least 6 characters long');
      setLoading(false);
      return;
    }

    // Validate username
    if (username.trim().length < 2) {
      setError('Username must be at least 2 characters long');
      setLoading(false);
      return;
    }

    try {
      // 1. Create user in Supabase Auth
      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: {
            username: username.trim()
          }
        }
      });
        console.log(data);
      if (error) {
        console.error("Signup error:", error.message);
        
        setError(error.message);
        setLoading(false);
        return;
      }

      const user = data?.user;
      if (user) {
        // 2. Insert into profiles table
        const { error: insertError } = await supabase
          .from("profiles")
          .insert([
            {
              id: user.id,
              username: username.trim(),
              email: email.trim(),
            },
          ]);

        if (insertError) {
          console.error("Profile insert error:", insertError);
          
          // More specific error handling
          if (insertError.code === '23505') { // Unique constraint violation
            if (insertError.message.includes('username')) {
              setError("Username already taken. Please choose another.");
            } else if (insertError.message.includes('email')) {
              setError("Email already registered. Please use a different email.");
            } else {
              setError("Account already exists with these details.");
            }
          } else {
            setError(`Profile creation failed: ${insertError.message}`);
          }
        } else {
          setSuccess("Confirmation email sent! Please check your inbox.");
          // Clear form
          setEmail('');
          setPassword('');
          setConfirmPassword('');
          setUsername('');
          
          // Navigate after a short delay to show success message
          setTimeout(() => {
            navigate('/confirm');
          }, 2000);
        }
      }
    } catch (err) {
      console.error("Unexpected error:", err);
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(true);
    setTimeout(() => {
      setShowPassword(false);
    }, 2500);
  };

  const toggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword(true);
    setTimeout(() => {
      setShowConfirmPassword(false);
    }, 2500);
  };

  return (
    <div>
      <img src="/logos/main.png" className="w-[150px] p-1" />
      <div className="flex items-center xl:-mt-10 2xl:-mt-0 justify-center">
        <div className="bg-white font-inter p-8 rounded-lg border w-[417px] shadow-[0_0_30px_5px_rgba(232,219,248,1)]">
          <div className='text-[24px] font-semibold flex gap-1 flex-row justify-center mt-4'>
            <h2 className="text-2xl font-semibold mb-4 text-center">Sign Up To</h2>
            <h2 className="text-customPurple text-center">Vyay</h2>
          </div>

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
                className="p-3 border rounded-lg w-[350px] h-[49px] text-lg leading-[49px] focus:outline-none focus:ring-2 focus:ring-blue-400"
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

            <div className="flex justify-center items-center mb-4">
              {success && (
                <div className='bg-green-400 text-white px-4 py-2 max-w-[350px] rounded-md text-center'>
                  {success}
                </div>    
              )}

              {error && (
                <div className='bg-red-500 text-white px-4 py-2 max-w-[350px] rounded-md text-center'>
                  {error}
                </div>    
              )}
            </div>

            <div className="flex justify-center items-center">
              <button
                type="submit"
                className="h-[48.4px] font-semibold text-[18px] w-[350px] bg-customPurple text-white rounded-lg disabled:opacity-50"
                disabled={loading}
              >
                {loading ? "Signing Up..." : "Sign Up"}
              </button>
            </div>
          </form>
          
          <p className="text-center text-[13.81px] mt-4 font-normal">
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