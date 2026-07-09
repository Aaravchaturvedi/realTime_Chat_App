import { useDispatch, useSelector } from "react-redux";
import dp from "../assets/dp.png";
import { IoIosSearch } from "react-icons/io";
import { RxCross2 } from "react-icons/rx";
import { BiLogOutCircle } from "react-icons/bi";
import { useEffect, useState } from "react";
import axios from "axios";
import { serverUrl } from "../main";
import {
  setOtherUsers,
  setSearchData,
  setSelectedUser,
  setUserData,
} from "../redux/userSlice";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../context/useTheme";
import { FaMoon, FaSun } from "react-icons/fa";

const SideBar = () => {
  let { userData, otherUsers, selectedUser, onlineUsers, searchData } =
    useSelector((state) => state.user);
  let [search, setSearch] = useState(false);
  let [input, setInput] = useState("");
  let dispatch = useDispatch();
  let navigate = useNavigate();

  const { darkMode, setDarkMode } = useTheme();

  const handleLogOut = async () => {
    try {
      await axios.get(`${serverUrl}/api/auth/logout`, {
        withCredentials: true,
      });
      dispatch(setUserData(null));
      dispatch(setOtherUsers(null));
      dispatch(setSelectedUser(null));
      navigate("/login");
    } catch (error) {
      console.log("handle logout error", error);
    }
  };
  const handleSearch = async () => {
    try {
      let result = await axios.get(
        `${serverUrl}/api/user/search?query=${input}`,
        {
          withCredentials: true,
        },
      );
      dispatch(setSearchData(result.data));
    } catch (error) {
      console.log("handle search error", error);
    }
  };
  useEffect(() => {
    if (input.length > 0) {
      handleSearch();
    }
  }, [input]);

  return (
    <div
      className={`lg:w-[30%] w-full h-full overflow-hidden lg:block bg-slate-200 dark:bg-[#181818] relative ${!selectedUser ? "block" : "hidden"}`}
    >
      <div className="w-full h-[300px] bg-[#20c7ff] rounded-b-[30%] shadow-gray-400 shadow-lg dark:shadow-none dark:border dark:border-gray-700 flex flex-col  justify-center px-[20px]">
        <div className="w-full flex justify-between items-center">
          <h1 className="text-white font-bold text-[25px]">JustChat</h1>

          <button
            onClick={handleLogOut}
            className="w-[40px] h-[40px] rounded-full overflow-hidden flex justify-center items-center bg-[#d5e2e6] shadow-gray-500 text-gray-700 dark:text-white shadow-lg dark:shadow-none dark:border dark:border-gray-700 fixed top-[10px] left-[10px] cursor-pointer z-50"
          >
            <BiLogOutCircle className="w-6 h-6 text-gray-700 dark:text-white" />
          </button>
        </div>
        {input.length > 0 && (
          <div className="absolute top-[235px] left-0 w-full max-h-[420px] bg-white dark:bg-[#1f1f1f] shadow-xl rounded-b-2xl overflow-y-auto flex flex-col z-[150]">
            {searchData?.map((user) => (
              <div key={user._id} className="w-full">
                <div
                  onClick={() => {
                    dispatch(setSelectedUser(user));
                    setInput("");
                    setSearch(false);
                  }}
                  className={`w-full h-[70px] flex justify-start items-center gap-[20px] px-[15px] border-b border-gray-300 cursor-pointer transition-all duration-200 ${
                    selectedUser?._id === user._id
                      ? "bg-[#1797c2] text-white"
                      : "bg-white dark:bg-[#1f1f1f] hover:bg-[#78cae5] active:scale-[0.98]"
                  }`}
                >
                  <div className="relative rounded-full bg-white dark:bg-[#1f1f1f] flex justify-center items-center">
                    <div className="w-[60px] h-[60px] rounded-full overflow-hidden flex justify-center items-center">
                      <img
                        src={user.image || dp}
                        alt=""
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {onlineUsers?.includes(user._id) && (
                      <span className="w-[12px] h-[12px] rounded-full absolute bottom-[6px] right-[-1px] bg-[#29f029] shadow-gray-500 shadow-md"></span>
                    )}
                  </div>

                  <h1
                    className={`font-semibold text-[20px] ${
                      selectedUser?._id === user._id
                        ? "text-white"
                        : "text-gray-800 dark:text-white"
                    }`}
                  >
                    {user.name || user.userName}
                  </h1>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="w-full flex justify-between items-center">
  <h1 className="text-gray-800 dark:text-white font-bold text-[25px]">
    Hii , {userData?.name || "User"}
  </h1>

  <div className="flex items-center gap-3">
    <button
      onClick={() => setDarkMode(!darkMode)}
      className="w-[45px] h-[45px] rounded-full bg-white dark:bg-[#2b2b2b] shadow-gray-500 shadow-lg  dark:shadow-none dark:border dark:border-gray-700 flex justify-center items-center hover:scale-105 transition-all"
    >
      {darkMode ? (
  <FaSun size={20} className="text-white" />
) : (
  <FaMoon size={20} className="text-gray-800" />
)}
    </button>

    <div
      className="w-[60px] h-[60px] rounded-full overflow-hidden flex justify-center items-center bg-white dark:bg-[#1f1f1f] cursor-pointer shadow-gray-500 shadow-lg dark:shadow-none dark:border dark:border-gray-700 transition-all duration-200 hover:scale-110 active:scale-95"
      onClick={() => navigate("/profile")}
    >
      <img
        src={userData?.image || dp}
        alt=""
        className="w-full h-full object-cover"
      />
    </div>
  </div>
</div>
        <div className="w-full flex items-center gap-[20px] overflow-y-auto py-[15px]">
          {!search && (
            <div
              className="w-[60px] h-[60px] rounded-full overflow-hidden flex justify-center items-center mt-[10px] bg-white dark:bg-[#1f1f1f] shadow-gray-500 shadow-lg dark:shadow-none dark:border dark:border-gray-700 cursor-pointer"
              onClick={() => setSearch(true)}
            >
              <IoIosSearch className="w-[25px] h-[25px] text-gray-800 dark:text-white" />
            </div>
          )}
          {search && (
            <form
              onSubmit={(e) => e.preventDefault()}
              className="w-full h-[60px]  bg-white dark:bg-[#1f1f1f] shadow-gray-500 shadow-lg dark:shadow-none dark:border dark:border-gray-700 flex items-center gap-[10px] mt-[10px] rounded-full overflow-hidden px-[20px]"
            >
              <IoIosSearch className="w-[25px] h-[25px] text-gray-800 dark:text-white" />
              <input
                type="text"
                placeholder="search users..."
               className="w-full h-full p-[10px] text-[17px] bg-transparent text-gray-800 dark:text-white focus:outline-none border-none"
                onChange={(e) => setInput(e.target.value)}
                value={input}
              />
              <RxCross2
                className="w-[25px] h-[25px] cursor-pointer"
                onClick={() => {
                  setSearch(false);
                  setInput("");
                }}
              />
            </form>
          )}
          {!search &&
            otherUsers?.map(
              (user) =>
                onlineUsers?.includes(user._id) && (
                  <div
                    className="relative rounded-full shadow-gray-500 bg-white dark:bg-[#1f1f1f] shadow-lg dark:shadow-none dark:border dark:border-gray-700 flex justify-center items-center  mt-[10px] cursor-pointer "
                    onClick={() => dispatch(setSelectedUser(user))}
                  >
                    <div
                      key={user._id}
                      className="w-[60px] h-[60px] rounded-full overflow-hidden flex justify-center items-center "
                    >
                      <img
                        src={user.image || dp}
                        alt=""
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className="w-[12px] h-[12px] rounded-full absolute bottom-[6px] right-[-1px] bg-[#29f029] shadow-gray-500 shadow-md"></span>
                  </div>
                ),
            )}
        </div>
      </div>
      <div className="w-full h-[60vh] overflow-auto flex flex-col gap-[20px] items-center mt-[20px]">
        {otherUsers?.map((user) => (
          <div
            key={user._id}
            onClick={() => dispatch(setSelectedUser(user))}
            className={`w-[95%] h-[60px] flex justify-start items-center gap-[20px] shadow-gray-500 shadow-lg dark:shadow-none dark:border dark:border-gray-700 rounded-full cursor-pointer transition-all duration-200

             ${
               selectedUser?._id === user._id
                 ? "bg-[#1797c2] text-white"
                 : "bg-white dark:bg-[#1f1f1f] hover:bg-[#78cae5]  active:scale-[0.98] transition-all duration-150"
             }`}
          >
            <div className="relative rounded-full shadow-gray-500 bg-white dark:bg-[#1f1f1f] shadow-lg dark:shadow-none dark:border dark:border-gray-700 flex justify-center items-center  mt-[10px] ">
              <div
                key={user._id}
                className="w-[60px] h-[60px] rounded-full overflow-hidden flex justify-center items-center "
              >
                <img
                  src={user.image || dp}
                  alt=""
                  className="w-full h-full object-cover"
                />
              </div>
              {onlineUsers?.includes(user._id) && (
                <span className="w-[12px] h-[12px] rounded-full absolute bottom-[6px] right-[-1px] bg-[#29f029] shadow-gray-500 shadow-md"></span>
              )}
            </div>
            <h1
              className={`font-semibold text-[20px] ${
                selectedUser?._id === user._id ? "text-white" : "text-gray-800 dark:text-white"
              }`}
            >
              {user.name || user.userName}
            </h1>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SideBar;
