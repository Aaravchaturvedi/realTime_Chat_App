import axios from "axios";
import { useEffect } from "react";
import { serverUrl } from "./../main";
import { useDispatch, useSelector } from "react-redux";
import { setMessages } from "../redux/messageSlice";

const GetMessages = () => {
  let dispatch = useDispatch();
  let { selectedUser } = useSelector((state) => state.user);
  useEffect(() => {
    const fetchMessages = async () => {
      if (!selectedUser) return;
      try {
        let result = await axios.get(
          `${serverUrl}/api/message/get/${selectedUser._id}`,
          { withCredentials: true },
        );
        dispatch(setMessages(result.data));
      } catch (error) {
        dispatch(setMessages([]));
        console.log(error);
      }
    };
    fetchMessages();
  }, [selectedUser]);

  return null;
};

export default GetMessages;
