import { useDispatch, useSelector } from "react-redux";
import dp from "../assets/dp.png"
import { IoCameraOutline} from "react-icons/io5";
import { IoIosArrowRoundBack } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import { useRef, useState } from "react";
import { setUserData } from '../redux/userSlice'
import axios from "axios";
import { serverUrl } from "../main";
import toast from "react-hot-toast";


const Profile = () => {
  let {userData} = useSelector(state=>state.user)
  let dispatch  = useDispatch()
  let navigate = useNavigate()
  let image = useRef()
  let [saving,setSaving] = useState(false)

  let [name,setName] = useState(userData?.name || "")
  let [frontendImage,setFrontendImage] = useState(userData?.image || dp)
  let [backendImage,setBackendImage] = useState(null)
 

  const handleImage =(e)=>{
    let file = e.target.files[0]
    setBackendImage(file)
    setFrontendImage(URL.createObjectURL(file))
  }
  const handleProfile = async (e)=>{
    e.preventDefault()
    setSaving(true)
    try {
      let formData = new FormData()
      formData.append("name",name)
      if(backendImage){
        formData.append("image",backendImage)
      }

      let result = await axios.put(`${serverUrl}/api/user/profile`,formData,{withCredentials:true})
      setSaving(false)
      dispatch(setUserData(result.data))
      toast.success("Profile Updated Successfully")
    } catch (error) {
      console.log("error from handleProfile" + error)
      setSaving(false)
    }
  }
  return (
    <div className="w-full h-[100vh] bg-slate-200 dark:bg-[#181818] flex flex-col justify-center items-center gap-[20px]">
      <div className="fixed top-[20px] left-[20px] cursor-pointer ">
        <IoIosArrowRoundBack className="w-[50px] h-[50px] text-gray-600 dark:text-white" onClick={()=>navigate("/")} />
      </div>
      <div className=" bg-white dark:bg-[#1f1f1f] border-4 border-[#20c7ff] rounded-full shadow-gray-400 shadow-lg dark:shadow-none dark:border dark:border-gray-700 relative" onClick={()=>{image.current.click()}}>
        <div className="w-[200px] h-[200px] rounded-full overflow-hidden flex justify-center items-center">
          <img src={frontendImage} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="absolute bottom-4 text-gray-700 dark:text-white right-4 w-[35px] h-[35px] rounded-full bg-[#20c7ff] flex justify-center items-center shadow-gray-400 shadow-lg dark:shadow-none dark:border dark:border-gray-700" >
          <IoCameraOutline className=" text-gray-700 dark:text-white w-[25px] h-[25px] cursor-pointer " />
        </div>
      </div>
      <form className="w-[95%]  max-w-[500px] flex flex-col gap-[20px] items-center justify-center " onSubmit={handleProfile}>
        <input type="file" accept="image/*" ref={image} hidden onChange={handleImage} />
        <input type="text" placeholder="Enter your name" className='w-[90%] h-[60px] outline-none border-2 border-[#20c7ff] px-[20px] py-[10px] bg-white dark:bg-[#1f1f1f] rounded-lg shadow-gray-400 shadow-lg dark:shadow-none dark:border dark:border-gray-700 text-gray-700 dark:text-white text-[19px]' onChange={(e)=>setName(e.target.value)} value={name}/>
        <input type="text" readOnly className='w-[90%] h-[60px] outline-none border-2 border-[#20c7ff] px-[20px] py-[10px] bg-white dark:bg-[#1f1f1f] rounded-lg shadow-gray-400 shadow-lg dark:shadow-none dark:border dark:border-gray-700 text-gray-400 dark:text-white text-[19px]' value={userData?.userName}/>
        <input type="email"  readOnly className='w-[90%] h-[60px] outline-none border-2 border-[#20c7ff] px-[20px] py-[10px] bg-white dark:bg-[#1f1f1f] rounded-lg shadow-gray-400 shadow-lg dark:shadow-none dark:border dark:border-gray-700 text-gray-400 dark:text-white text-[19px]' value={userData?.email}/>
        <button className='px-[20px] py-[10px] bg-[#20c7ff] rounded-2xl shadow-gray-400 shadow-lg dark:shadow-none dark:border dark:border-gray-700 text-[20px] w-[200px] mt-[20px] font-semibold hover:shadow-inner' disabled={saving}>{saving?"Saving":"Save Profile"}</button>
      </form>
    </div>
  )
}

export default Profile