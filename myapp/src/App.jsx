import React from 'react'
import Home from "./pages/Home"
import { TooltipProvider } from "@/components/ui/tooltip"
import Dashboard from './pages/dashboard/Dashboard'
import { Routes, Route, Navigate } from "react-router";
import DashboardLayout from './layout/DashboardLayout';
import Counter from './pages/dashboard/Counter';
import Signup from './pages/Signup';
import UserData from './pages/dashboard/UserData';
import Data from './pages/dashboard/Data';
import Login from './pages/Login';
import { useSelector } from 'react-redux';
const App = () => {
  const isloggedin = useSelector(state=>state.user.isLoggedin)
  return (
    <>
    <TooltipProvider>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/signup' element={<Signup/>}/>
        <Route path='/login' element={<Login/>}/>

        <Route path='/Dashboard' element={isloggedin?<DashboardLayout/>:<Navigate to={'/'}/>}>
        <Route index element={<Dashboard/>}/>
        <Route path='counter' element={<Counter/>}/>
        <Route path='userData' element={<UserData/>}/>
        <Route path='data' element={<Data/>}/>
        </Route>
      </Routes>
    {/* <Home/> */}
    {/* <Dashboard /> */}
    </TooltipProvider>
    </>
    
  )
}

export default App
