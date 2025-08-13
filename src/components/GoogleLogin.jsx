import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../supabase/SupaBaseClient';

const GoogleLogin = () => {
  const navigate = useNavigate();

  const handleLogin = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
    });

    if (error) console.error('Error logging in:', error.message);
  };

  useEffect(() => {
    const { data: authListener } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (event === 'SIGNED_IN') {
          console.log('User signed in:', session?.user);
          navigate('/dashboard'); // ✅ Navigate to dashboard or any page
        }
      }
    );

    // Cleanup the listener on component unmount
    return () => {
      authListener.subscription.unsubscribe();
    };
  }, [navigate]);

  return (
    <div className="flex justify-center gap-1 max-w-[200px] text-sm rounded-md border-[2px] border-gray-500 px-3 py-2">
      <img src='https://cdn1.iconfinder.com/data/icons/google-s-logo/150/Google_Icons-09-512.png' className='h-[25px] w-[25px]' />
      <button
        className=""
        onClick={handleLogin}
      >
        
        Sign in with Google
      </button>
    </div>
  );
};

export default GoogleLogin;
