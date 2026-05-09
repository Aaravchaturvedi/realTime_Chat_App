
import MessageArea from '../components/MessageArea';
import SideBar from './../components/SideBar';
import GetMessages from '../customHook/GetMessages';
import { useDispatch } from 'react-redux';
import { useEffect } from 'react';
import { setSelectedUser } from '../redux/userSlice';

const Home = () => { 
   const dispatch = useDispatch()

   useEffect(()=>{
      dispatch(setSelectedUser(null))
   },[])

  return (
    <div className='w-full h-[100vh] flex overflow-hidden'>
        <GetMessages />
        <SideBar/>
        <MessageArea/>
    </div>
  )
}

export default Home