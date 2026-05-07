import { createSlice } from "@reduxjs/toolkit";

const userSlice  =createSlice({
    name : "user",
    initialState:{
        userData:null,
        otherUsers:null,
        loading: true ,  // ✅ add this
        selectedUser:null
    },
    reducers:{
        setUserData:(state,action)=>{
            state.userData = action.payload
            state.loading = false   // ✅ API done
        },
        setOtherUsers:(state,action)=>{
            state.otherUsers = action.payload
        },
        setSelectedUser:(state,action)=>{
            state.selectedUser = action.payload
        }
    }
})

export const {setUserData,setOtherUsers,setSelectedUser} = userSlice.actions

export default userSlice.reducer