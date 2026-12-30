import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { BrowserRouter } from 'react-router-dom';
import ProfileDashboard from"./ProfileDashboard"
import MyBody from"./Body"
import MyFooter from"./Footer"
import Investment from"./Investment"
import MyNavigationBar from"./NavigationBar"
import MyHeader from"./Header"
import MyWelfare from "./Welfare"
import './App.css';

function App(){
  
  return(
    <>
    <BrowserRouter>
    <MyHeader/>
    <MyNavigationBar/>
    <Routes>
      <Route path="/" element={<MyBody/>} />
       <Route path="/profile" element={<ProfileDashboard/>}/>
       <Route path="/invest" element={<Investment/>}/>
       <Route path="/Welfare" element={<MyWelfare/>}/>
    </Routes>
    <MyFooter/>
    </BrowserRouter>
    </>
  );
}
export default App