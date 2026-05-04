import { Route, Routes } from 'react-router-dom'
import Login from './pages/Login.jsx'
import SignUp from './pages/SignUp.jsx'
import GetCurrentUser from './customHook/GetCurrentUser.jsx'


function App() {
  GetCurrentUser()
  return (
    <Routes>
      <Route path='/login' element={<Login/>} />
      <Route path='/signup' element={<SignUp/>} />
    </Routes>
  )
}

export default App