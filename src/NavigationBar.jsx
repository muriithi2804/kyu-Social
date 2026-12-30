import React from 'react';
import { Link } from 'react-router-dom';
    function MyNavigationBar(){
    return(
        <div className="NavigationBar">
        <div className="Home">
                         <Link className="myLinks" to="/">

                                       
            <img src="home_icon.png"></img>
             <p className="nav_p">Home</p>
           </Link>
        </div>
        <div className="Profile">
                <Link className="myLinks" to="/profile">
                 <img src="profile_icon.png"></img>
                  <p className="nav_p">Profile</p>
                </Link> 
        </div>
        <div className="Welfare">
             <Link className="myLinks" to="/Welfare">
             <img src="student_icon.png"></img>
             <p className="nav_p">WellFare</p>
             </Link>
           
        </div>
        <div className="Invest">
            <Link className="myLinks" to="/invest" >
             <img src="money_png.png"></img>
              <p className="nav_p"> Invest</p>
            </Link>
           
        </div>
        <div className="Settings">
            
            <img src="settings.png"></img>
             <p className="nav_p">settings</p>
        </div>
        
        </div>
    )
}
export default  MyNavigationBar