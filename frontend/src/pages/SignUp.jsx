import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { serverUrl } from './../main';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { setUserData } from '../redux/userSlice';

function SignUp() {
  let navigate = useNavigate()
  let dispatch = useDispatch()

  // Form Data
  let [userName, setUserName] = useState("")
  let [email, setEmail] = useState("")
  let [password, setPassword] = useState("")
  let [otp, setOtp] = useState("")

  // UI Control
  let [step, setStep] = useState(1); // 1 = Email step, 2 = OTP/Details step
  let [loading, setLoading] = useState(false);
  let [err, setErr] = useState("")

  // FUNCTION 1: Request OTP from Backend
  const handleSendOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErr("");
    try {
      // Calls the new route you added to your authRouter
      await axios.post(`${serverUrl}/api/auth/send-otp`, { email });
      setStep(2); // Success! Move to the next step
    } catch (error) {
      setErr(error?.response?.data?.message || "Failed to send OTP. Try again.");
    } finally {
      setLoading(false);
    }
  }

  // FUNCTION 2: Submit final details + OTP
  const handleSignUp = async (e) => {
    e.preventDefault()
    setLoading(true)
    setErr("")
    try {
      let result = await axios.post(`${serverUrl}/api/auth/signup`, {
        userName, email, password, otp
      }, { withCredentials: true })

      // This part stays exactly the same as your old code
      dispatch(setUserData(result.data))
      navigate("/profile")
    } catch (error) {
      setErr(error?.response?.data?.message || "Verification failed");
      // Optional: If the error is "Expired OTP", you could automatically setStep(1)
      // but it's usually better to let the user click a "Go Back" button manually.
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='w-full h-[100vh] bg-slate-200 flex items-center justify-center'>
      <div className='w-full max-w-[500px] min-h-[500px] bg-white rounded-lg shadow-gray-400 shadow-lg flex flex-col gap-[30px] pb-10'>
        <div className='w-full h-[180px] bg-[#20c7ff] rounded-b-[30%] shadow-gray-400 shadow-lg flex items-center justify-center'>
          <h1 className='text-gray-600 font-bold text-[30px]'>
            Welcome to <span className='text-white'> JustChat</span>
          </h1>
        </div>

        {/* STEP 1: ONLY EMAIL INPUT */}
        {step === 1 && (
          <form className='w-full flex flex-col gap-[20px] items-center' onSubmit={handleSendOtp}>
            <p className='text-gray-500 font-semibold'>Verify your email to continue</p>
            <input 
              type="email" placeholder='Enter your email' required
              className='w-[90%] h-[60px] outline-none border-2 border-[#20c7ff] px-[20px] bg-white rounded-lg shadow-gray-200 shadow-lg text-gray-700 text-[19px]' 
              onChange={(e) => setEmail(e.target.value)} value={email} 
            />
            {err && <p className='text-red-500'>*{err}</p>}
            <button className='px-[20px] py-[10px] bg-[#20c7ff] rounded-2xl shadow-lg text-[20px] w-[200px] mt-[10px] font-semibold text-white' disabled={loading}>
              {loading ? "Sending..." : "Get OTP"}
            </button>
          </form>
        )}

        {/* STEP 2: OTP, USERNAME, PASSWORD */}
        {step === 2 && (
          <form className='w-full flex flex-col gap-[15px] items-center' onSubmit={handleSignUp}>
             <input 
              type="text" placeholder='Enter OTP' required
              className='w-[90%] h-[60px] outline-none border-2 border-orange-400 px-[20px] bg-orange-50 rounded-lg shadow-lg text-gray-700 text-[19px]' 
              onChange={(e) => setOtp(e.target.value)} value={otp} 
            />
            <input 
              type="text" placeholder='Username' required
              className='w-[90%] h-[60px] outline-none border-2 border-[#20c7ff] px-[20px] bg-white rounded-lg shadow-lg text-gray-700 text-[19px]' 
              onChange={(e) => setUserName(e.target.value)} value={userName} 
            />
            <input 
              type="password" placeholder='Password' required
              className='w-[90%] h-[60px] outline-none border-2 border-[#20c7ff] px-[20px] bg-white rounded-lg shadow-lg text-gray-700 text-[19px]' 
              onChange={(e) => setPassword(e.target.value)} value={password} 
            />
            {err && <p className='text-red-500'>*{err}</p>}
            <button className='px-[20px] py-[10px] bg-[#20c7ff] rounded-2xl shadow-lg text-[20px] w-[200px] mt-[10px] font-semibold text-white' disabled={loading}>
              {loading ? "Verifying..." : "Sign Up"}
            </button>
            <p className='text-xs text-gray-400 cursor-pointer hover:underline' 
            onClick={() => {setStep(1)   // Go back to email step
                setErr("")    // Clear any previous errors
                setOtp("")
            }
    }>Changed your mind? Edit email</p>
          </form>
        )}

        <p className='cursor-pointer text-center' onClick={() => navigate("/login")}>
          Already have an account? <span className='text-[#20c7ff] font-bold'>Login</span>
        </p>
      </div>
    </div>
  )
}

export default SignUp