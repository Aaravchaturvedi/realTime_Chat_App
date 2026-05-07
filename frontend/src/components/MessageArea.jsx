import { IoIosArrowRoundBack } from "react-icons/io";
import dp from "../assets/dp.png";

const MessageArea = () => {
  return (
    <div className="lg:w-[70%] hidden lg:flex w-full h-full bg-slate-200 border-l-2 border-gray-300 ">
      <div className="w-full h-[100px] bg-[#1797c2] rounded-b-[30px] shadow-gray-400 shadow-lg gap-[20px] flex items-center px-[20px]">
        <div className="cursor-pointer ">
          <IoIosArrowRoundBack className="w-[40px] h-[40px] text-white" />
        </div>
        <div className="w-[50px] h-[50px] rounded-full overflow-hidden flex justify-center items-center bg-white cursor-pointer shadow-gray-500 shadow-lg">
          <img src={dp} alt="" className="w-full h-full object-cover" />
        </div>
        <h1 className="text-white font-semibold text-[20px]">User</h1>
      </div>
    </div>
  );
};

export default MessageArea;
