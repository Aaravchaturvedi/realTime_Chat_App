import { createSlice } from "@reduxjs/toolkit";

const userSlice  =createSlice({
    name : "user",
    initialState:{
        userData:null,
        loading: true   // ✅ add this
    },
    reducers:{
        setUserData:(state,action)=>{
            state.userData = action.payload
            state.loading = false   // ✅ API done
        }
    }
})

export const {setUserData} = userSlice.actions

export default userSlice.reducer