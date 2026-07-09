import axios from "axios";
import { useNavigate } from "react-router-dom";
import { serverUrl } from "../main";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { setUserData } from "../redux/userSlice";
import { FaEye, FaEyeSlash } from "react-icons/fa";

function Login() {
  let navigate = useNavigate();
  let [email, setEmail] = useState("");
  let [password, setPassword] = useState("");
  let [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  let [err, setErr] = useState("");
  let dispatch = useDispatch();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      let result = await axios.post(
        `${serverUrl}/api/auth/login`,
        {
          email,
          password,
        },
        { withCredentials: true },
      );
      dispatch(setUserData(result.data));
      navigate("/");
      setEmail("");
      setPassword("");
      setLoading(false);
      setErr("");
    } catch (error) {
      console.log(error);
      setLoading(false);
      setErr(error.response.data.message);
    }
  };
  return (
    <div className="w-full h-[100vh] bg-slate-200 dark:bg-[#181818] flex items-center justify-center">
      <div className="w-full max-w-[500px] h-[600px] bg-white dark:bg-[#1f1f1f] rounded-lg shadow-gray-400 shadow-lg dark:shadow-none dark:border dark:border-gray-700 flex flex-col gap-[30px]">
        <div className="w-full h-[200px] bg-[#20c7ff] rounded-b-[30%] shadow-gray-400 shadow-lg dark:shadow-none dark:border dark:border-gray-700 flex items-center justify-center">
          <h1 className="text-gray-600 dark:text-white font-bold text-[30px]">
            Login to
            <span className="text-white"> JustChat</span>
          </h1>
        </div>
        <form
          className="w-full flex flex-col gap-[20px] items-center"
          onSubmit={handleLogin}
        >
          <input
            type="email"
            placeholder="email"
            className="w-[90%] h-[60px] outline-none border-2 border-[#20c7ff] px-[20px] py-[10px] bg-white dark:bg-[#1f1f1f] rounded-lg shadow-gray-200 shadow-lg dark:shadow-none dark:border dark:border-gray-700 text-gray-700 dark:text-white text-[19px]"
            onChange={(e) => setEmail(e.target.value)}
            value={email}
          />
          <div className="w-[90%] h-[60px] relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="password"
              className="w-full h-full outline-none border-2 border-[#20c7ff] px-[20px] pr-[50px] py-[10px] bg-white dark:bg-[#1f1f1f] rounded-lg shadow-gray-200 shadow-lg dark:shadow-none dark:border dark:border-gray-700text-gray-700 dark:text-white text-[19px]"
              onChange={(e) => setPassword(e.target.value)}
              value={password}
            />

            <div
              className="absolute right-[15px] top-[50%] -translate-y-1/2 cursor-pointer text-gray-600 dark:text-white"
              onClick={() => setShowPassword((prev) => !prev)}
            >
              {showPassword ? <FaEyeSlash size={20} /> : <FaEye size={20} />}
            </div>
          </div>
          {err && <p className="text-red-500">*{err}</p>}
          <button
            className="px-[20px] py-[10px] bg-[#20c7ff] rounded-2xl shadow-gray-200 shadow-lg dark:shadow-none dark:border dark:border-gray-700 text-[20px] w-[200px] mt-[20px] font-semibold hover:shadow-inner  "
            disabled={loading}
          >
            {loading ? "Loading..." : "login"}
          </button>
          <p className="cursor-pointer" onClick={() => navigate("/signup")}>
            Want to create a new account ?{" "}
            <span className="text-[#20c7ff] font-bold ">Sign up</span>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;
