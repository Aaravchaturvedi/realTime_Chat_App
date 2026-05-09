import { Navigate, Route, Routes } from 'react-router-dom'
import Login from './pages/Login.jsx'
import SignUp from './pages/SignUp.jsx'
import GetCurrentUser from './customHook/GetCurrentUser.jsx'
import { useSelector } from 'react-redux'
import Home from './pages/Home';
import Profile from './pages/Profile';
import GetOtherUsers from './customHook/GetOtherUsers.jsx'


function App() {
  //GetCurrentUser()
  let {userData,loading} = useSelector(state=>state.user)
  return (
    // <Routes>
    //   <Route path='/login' element={!userData?<Login/>:<Navigate to="/"/>} />
    //   <Route path='/signup' element={!userData?<SignUp/>:<Navigate to="/profile"/>} />
    //   <Route path='/' element={userData?<Home/>:<Navigate to="/login" />} />
    //   <Route path='/profile' element={userData?<Profile/>:<Navigate to="/signup"/>} />
    // </Routes>
      <>
      <GetCurrentUser />
      { userData && <GetOtherUsers />}

      {/* 🔥 sabse important */}
      {loading ? (
        <p>Loading...</p>
      ) : (
        <Routes>
          <Route path='/login' element={!userData ? <Login /> : <Navigate to="/" />} />
          <Route path='/signup' element={!userData ? <SignUp /> : <Navigate to="/profile" />} />
          <Route path='/' element={userData ? <Home /> : <Navigate to="/login" />} />
          <Route path='/profile' element={userData ? <Profile /> : <Navigate to="/signup" />} />
        </Routes>
      )}
    </>
  )
}

export default App