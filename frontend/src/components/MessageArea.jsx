import { IoIosArrowRoundBack } from "react-icons/io";
import dp from "../assets/dp.png";
import { useDispatch, useSelector } from "react-redux";
import { setSelectedUser } from "../redux/userSlice";
import { RiEmojiStickerLine } from "react-icons/ri";
import { FaImages } from "react-icons/fa6";
import { RiSendPlane2Fill } from "react-icons/ri";
import { useRef, useState } from "react";
import EmojiPicker from "emoji-picker-react";
import SenderMessage from "./SenderMessage";
import ReceiverMessage from "./ReceiverMessage";
import { serverUrl } from "./../main";
import axios from "axios";
import { addMessage} from "../redux/messageSlice";
import { useEffect } from "react";

const MessageArea = () => {
  let { selectedUser, userData ,socket } = useSelector((state) => state.user);
  let { messages } = useSelector((state) => state.message);
  let dispatch = useDispatch();
  let [showPicker, setShowPicker] = useState(false);
  let [input, setInput] = useState("");
  let [frontendImage, setFrontendImage] = useState(null);
  let [backendImage, setBackendImage] = useState(null);
  let image = useRef();
  const handleImage = (e) => {
    let file = e.target.files[0];
    if (!file) return;
    setBackendImage(file);
    setFrontendImage(URL.createObjectURL(file));
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    try {
      if(!input.trim() && !backendImage) return
      let formData = new FormData();
      formData.append("message", input);
      if (backendImage) {
        formData.append("image", backendImage);
      }
      let result = await axios.post(
        `${serverUrl}/api/message/send/${selectedUser._id}`,
        formData,
        { withCredentials: true },
      );
      dispatch(addMessage(result.data))
      setInput("");
      setFrontendImage(null);
      setBackendImage(null);
    } catch (error) {
      console.log(error);
    }
  };
  const onEmojiClick = (emojiData) => {
    setInput((prevInput) => prevInput + emojiData.emoji);
  };

  

  useEffect(() => {
    if (!socket) return;

    const handleMessage = (mess) => {
        dispatch(addMessage(mess));
    };

    socket.on("newMessage", handleMessage);

    return () => {
        socket.off("newMessage", handleMessage);
    };
}, [socket, dispatch]);

  return (
    <div
      className={`lg:w-[70%] relative ${selectedUser ? "flex" : "hidden"} lg:flex w-full h-full bg-slate-200 dark:bg-[#181818] border-l-2 border-gray-300 `}
    >
      {selectedUser && (
        <div className="w-full h-[100vh] flex flex-col">
          <div className="w-full h-[100px] bg-[#1797c2] rounded-b-[30px] shadow-lg shadow-gray-500  dark:shadow-none dark:border dark:border-gray-700 gap-[20px] flex items-center px-[20px] ">
            <div
              className="cursor-pointer "
              onClick={() => dispatch(setSelectedUser(null))}
            >
              <IoIosArrowRoundBack className="w-[40px] h-[40px] text-white" />
            </div>
            <div className="w-[50px] h-[50px] rounded-full overflow-hidden flex justify-center items-center bg-white dark:bg-[#1f1f1f] cursor-pointer shadow-gray-500 shadow-lg dark:shadow-none dark:border dark:border-gray-700">
              <img
                src={selectedUser?.image || dp}
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
            <h1 className="text-white font-semibold text-[20px]">
              {selectedUser?.name || "User"}
            </h1>
          </div>
          <div className="w-full h-[78vh] flex flex-col py-[50px] px-[20px] overflow-auto gap-[20px]">
            {showPicker && (
              <div className="absolute bottom-[120px] left-[20px] z-[100]">
                <EmojiPicker
                  width={250}
                  height={350}
                  className="shadow-lg dark:shadow-none dark:border dark:border-gray-700"
                  onEmojiClick={onEmojiClick}
                />
              </div>
            )}
            {messages?.map((mess) =>
              mess?.sender?.toString() === userData?._id?.toString() ? (
                <SenderMessage
                  key={mess._id}
                  image={mess.image}
                  message={mess.message}
                />
              ) : (
                <ReceiverMessage
                  key={mess._id}
                  image={mess.image}
                  message={mess.message}
                />
              ),
            )}
          </div>
        </div>
      )}

      {!selectedUser && (
        <div className="w-full h-full flex flex-col justify-center items-center">
          <h1 className="text-gray-700 dark:text-white font-bold text-[50px]">
            Welcome to JustChat
          </h1>
          <span className="text-gray-700 dark:text-white font-semibold text-[30px]">
            Start Chatting !
          </span>
        </div>
      )}
      {selectedUser && (
        <div className="w-full absolute bottom-[20px]  flex items-center justify-center ">
          {frontendImage && (
            <img
              src={frontendImage}
              alt=""
              className="w-[80px] absolute bottom-[100px] right-[20%] rounded-lg shadow-gray-400 shadow-lg dark:shadow-none dark:border dark:border-gray-700"
            />
          )}
          <form
            className="w-[95%] lg:w-[70%] h-[60px] bg-[#1797c2] shadow-gray-400 shadow-lg  dark:shadow-none dark:border dark:border-gray-700 rounded-full flex items-center gap-[20px] px-[20px]"
            onSubmit={handleSendMessage}
          >
            <div onClick={() => setShowPicker((prev) => !prev)}>
              <RiEmojiStickerLine className="w-[25px] h-[25px] text-white cursor-pointer" />
            </div>
            <input
              type="file"
              accept="image/*"
              ref={image}
              hidden
              onChange={handleImage}
            />
            <input
              type="text"
              className="w-full h-full px-[10px] outline-none border-0 text-[19px] text-white bg-transparent placeholder-gray-300"
              placeholder="Message"
              onClick={() => setShowPicker(false)}
              onChange={(e) => setInput(e.target.value)}
              value={input}
            />
            <div onClick={() => image.current.click()}>
              <FaImages className="w-[25px] h-[25px] text-white cursor-pointer" />
            </div>
            <button>
              <RiSendPlane2Fill className="w-[25px] h-[25px] text-white cursor-pointer" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default MessageArea;
