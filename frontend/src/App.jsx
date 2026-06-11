import { Navigate, Route, Routes } from "react-router-dom";
import Login from "./pages/Login.jsx";
import SignUp from "./pages/SignUp.jsx";
import GetCurrentUser from "./customHook/GetCurrentUser.jsx";
import { useDispatch, useSelector } from "react-redux";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import GetOtherUsers from "./customHook/GetOtherUsers.jsx";
import {io} from "socket.io-client";
import { useEffect } from "react";
import { serverUrl } from './main';
import { setOnlineUsers, setSocket } from "./redux/userSlice.js";

function App() {
  let { userData,socket, loading } = useSelector((state) => state.user);
  let dispatch = useDispatch()
  useEffect(() => {
    if(userData){
          const socketio = io(`${serverUrl}`,{
      query:{
        userId:userData?._id
      }
    });

    dispatch(setSocket(socketio))
    socketio.on("getOnlineUsers",(users)=>{
      dispatch(setOnlineUsers(users))
    })

    return () => {
    socketio.off("getOnlineUsers");
    socketio.close();
};
    }else{
      if(socket){
        socket.close()
        dispatch(setSocket(null))
      }
    }

  }, [userData]);
  return (
    <>
      <GetCurrentUser />
      {userData && <GetOtherUsers />}

      {/* 🔥 sabse important */}
      {loading ? (

        <p>Loading...</p>
      ) : (
        <Routes>
          <Route
            path="/login"
            element={!userData ? <Login /> : <Navigate to="/" />}
          />
          <Route
            path="/signup"
            element={!userData ? <SignUp /> : <Navigate to="/profile" />}
          />
          <Route
            path="/"
            element={userData ? <Home /> : <Navigate to="/login" />}
          />
          <Route
            path="/profile"
            element={userData ? <Profile /> : <Navigate to="/signup" />}
          />
        </Routes>
      )}
    </>
  );
}

export default App;
