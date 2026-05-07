import MessageArea from '../components/MessageArea';
import SideBar from './../components/SideBar';

const Home = () => {
  return (
    <div className='w-full h-[100vh] flex '>
        <SideBar/>
        <MessageArea/>
    </div>
  )
}

export default Home