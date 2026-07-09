import { useNavigate } from "react-router-dom";
import axios from "axios";
import { serverUrl } from "./../main";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { setUserData } from "../redux/userSlice";
import toast from "react-hot-toast";

function SignUp() {
  let navigate = useNavigate();
  let dispatch = useDispatch();

  // Form Data
  let [userName, setUserName] = useState("");
  let [email, setEmail] = useState("");
  let [password, setPassword] = useState("");
  let [otp, setOtp] = useState("");

  // UI Control
  let [step, setStep] = useState(1);
  let [loading, setLoading] = useState(false);

  // Separate loading states
  let [otpSending, setOtpSending] = useState(false);
  let [otpVerifying, setOtpVerifying] = useState(false);

  let [err, setErr] = useState("");

  // SEND OTP
  const handleSendOtp = async (e) => {
    if (e) e.preventDefault();

    setOtpSending(true);
    setErr("");

    try {
      await axios.post(`${serverUrl}/api/auth/send-otp`, { email });

      toast.success("OTP has been sent successfully");

      setStep(2);
    } catch (error) {
      setErr(error?.response?.data?.message || "Failed to send OTP");

      toast.error("Failed to send OTP");
    } finally {
      setOtpSending(false);
    }
  };

  // VERIFY OTP
  const handleVerifyOtp = async (e) => {
    e.preventDefault();

    setOtpVerifying(true);
    setErr("");

    try {
      await axios.post(`${serverUrl}/api/auth/verify-otp`, {
        email,
        otp,
      });

      toast.success("OTP verified successfully");

      setStep(3);
    } catch (error) {
      setErr(error?.response?.data?.message || "Invalid OTP");

      toast.error("Invalid OTP");
    } finally {
      setOtpVerifying(false);
    }
  };

  // FINAL SIGNUP
  const handleSignUp = async (e) => {
    e.preventDefault();

    setLoading(true);
    setErr("");

    try {
      let result = await axios.post(
        `${serverUrl}/api/auth/signup`,
        {
          userName,
          email,
          password,
          otp,
        },
        { withCredentials: true },
      );

      dispatch(setUserData(result.data));

      toast.success("Account created successfully");

      navigate("/profile");
    } catch (error) {
      setErr(error?.response?.data?.message || "Registration failed");

      toast.error("Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full h-[100vh] bg-slate-200 dark:bg-[#181818] flex items-center justify-center">
      <div className="w-full max-w-[500px] min-h-[500px] bg-white dark:bg-[#1f1f1f] rounded-lg shadow-gray-400 shadow-lg dark:shadow-none dark:border dark:border-gray-700 flex flex-col gap-[30px] pb-10">
        <div className="w-full h-[180px] bg-[#20c7ff] rounded-b-[30%] shadow-gray-400 shadow-lg dark:shadow-none dark:border dark:border-gray-700 flex items-center justify-center">
          <h1 className="text-gray-600 dark:text-white font-bold text-[30px]">
            Welcome to <span className="text-white"> JustChat</span>
          </h1>
        </div>

        {/* STEP 1 */}

        {step === 1 && (
          <form
            className="w-full flex flex-col gap-[20px] items-center"
            onSubmit={handleSendOtp}
          >
            <p className="text-gray-500 font-semibold">
              Verify your email to continue
            </p>

            <input
              type="email"
              placeholder="Enter your email"
              required
              className="w-[90%] h-[60px] outline-none border-2 border-[#20c7ff] px-[20px] bg-white dark:bg-[#1f1f1f] rounded-lg shadow-gray-200 shadow-lg dark:shadow-none dark:border dark:border-gray-700 text-gray-700 dark:text-white text-[19px]"
              onChange={(e) => setEmail(e.target.value)}
              value={email}
            />

            {err && <p className="text-red-500">*{err}</p>}

            <button
              disabled={otpSending}
              className="px-[20px] py-[10px] bg-[#20c7ff] rounded-2xl shadow-lg dark:shadow-none dark:border dark:border-gray-700 text-[20px] w-[200px] mt-[10px] font-semibold text-white"
            >
              {otpSending ? "Sending OTP..." : "Get OTP"}
            </button>
          </form>
        )}

        {/* STEP 2 */}

        {step === 2 && (
          <form
            className="w-full flex flex-col gap-[15px] items-center"
            onSubmit={handleVerifyOtp}
          >
            <p className="text-gray-500  dark:text-white font-semibold">
              Enter the OTP sent to {email}
            </p>

            <input
              type="text"
              placeholder="Enter OTP"
              required
              className="w-[90%] h-[60px] outline-none border-2 border-orange-400 px-[20px] bg-orange-50 rounded-lg shadow-lg dark:shadow-none dark:border dark:border-gray-700 text-gray-700 dark:text-white text-[19px]"
              onChange={(e) => setOtp(e.target.value)}
              value={otp}
            />

            {err && <p className="text-red-500">*{err}</p>}

            <button
              disabled={otpVerifying}
              className="px-[20px] py-[10px] bg-orange-400 rounded-2xl  dark:shadow-none dark:border dark:border-gray-700 text-[20px] w-[200px] mt-[10px] font-semibold text-white"
            >
              {otpVerifying ? "Verifying..." : "Verify OTP"}
            </button>

            <div className="flex gap-4 mt-2">
              <p
                className="text-sm text-gray-500 dark:text-white cursor-pointer hover:underline hover:text-[#20c7ff]"
                onClick={() => handleSendOtp()}
              >
                {otpSending ? "Sending OTP..." : "Resend OTP"}
              </p>

              <p className="text-sm text-gray-500 dark:text-white">|</p>

              <p
                className="text-sm text-gray-500 dark:text-white cursor-pointer hover:underline"
                onClick={() => {
                  setStep(1);
                  setErr("");
                  setOtp("");
                }}
              >
                Change Email
              </p>
            </div>
          </form>
        )}

        {/* STEP 3 */}

        {step === 3 && (
          <form
            className="w-full flex flex-col gap-[15px] items-center"
            onSubmit={handleSignUp}
          >
            <p className="text-green-500 font-semibold mb-2">
              Email Verified Successfully!
            </p>

            <input
              type="text"
              placeholder="Choose a Username"
              required
              className="w-[90%] h-[60px] outline-none border-2 border-[#20c7ff] px-[20px] bg-white dark:bg-[#1f1f1f] rounded-lg shadow-lg dark:shadow-none dark:border dark:border-gray-700 text-gray-700 dark:text-white text-[19px]"
              onChange={(e) => setUserName(e.target.value)}
              value={userName}
            />

            <input
              type="password"
              placeholder="Create a Password"
              required
              className="w-[90%] h-[60px] outline-none border-2 border-[#20c7ff] px-[20px] bg-white rounded-lg shadow-lg dark:shadow-none dark:border dark:border-gray-700 text-gray-700 dark:text-white text-[19px]"
              onChange={(e) => setPassword(e.target.value)}
              value={password}
            />

            {err && <p className="text-red-500">*{err}</p>}

            <button
              disabled={loading}
              className="px-[20px] py-[10px] bg-[#20c7ff] rounded-2xl  dark:shadow-none dark:border dark:border-gray-700 text-[20px] w-[200px] mt-[10px] font-semibold text-white"
            >
              {loading ? "Creating Account..." : "Sign Up"}
            </button>
          </form>
        )}

        <p
          className="cursor-pointer text-center mt-auto"
          onClick={() => navigate("/login")}
        >
          Already have an account?
          <span className="text-[#20c7ff] font-bold"> Login</span>
        </p>
      </div>
    </div>
  );
}

export default SignUp;
