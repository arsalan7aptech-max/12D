import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../api/api";

const  initialState={
        userData:"",
        loading:false,
        error:"",
         isLoggedin:false,
        isAdmin:false
    }
//register
export const registerUser=createAsyncThunk(
    'auth/registeruser',
    async (userData,{rejectWithValue})=>{
        try {
            const res=await api.post("/user/register",userData)
            return res.data
        } catch (error) {
            return rejectWithValue(error)
        }
    }
)
//login
export const loginUser=createAsyncThunk(
    'auth/loginuser',
    async (userData,{rejectWithValue})=>{
        try {
            const res=await api.post("/user/login",userData)
            return res.data
        } catch (error) {
            return rejectWithValue(error)
        }
    }
)


export const userSlice=createSlice({
    name:"user",
 initialState,
 reducers:{
    logout:state=>{
        state.loading=false,
        state.error=null,
        state.userData="",
        state.isLoggedin=false,
        state.isAdmin=false
    }
 },
 extraReducers:(builder)=>{
    builder
    .addCase(registerUser.pending,(state)=>{
        state.loading=true,
        state.error=null
    })
    .addCase(registerUser.fulfilled,(state,actions)=>{
        state.loading=false;
        state.error=null,
        state.userData=actions.payload
    })
    .addCase(registerUser.rejected,(state,actions)=>{
        state.loading=false;
        state.error=actions.payload
    })
    .addCase(loginUser.pending,(state)=>{
        state.loading=true,
        state.error=null
    })
    .addCase(loginUser.fulfilled,(state,actions)=>{
        state.loading=false;
        state.error=null,
        state.userData=actions.payload,
        state.isLoggedin=true
    })
    .addCase(loginUser.rejected,(state,actions)=>{
        state.loading=false;
        state.error=actions.payload
    })
 }
})

export const {logout}=userSlice.actions
export default userSlice.reducer