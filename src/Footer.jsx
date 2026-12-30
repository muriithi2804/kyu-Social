import {useState} from "react"
function MyFooter(){
    const []= useState()
    return (
     <div className="Footer">
            <div className="Navigations">
                <p>Home</p>
                <p>Contacts</p>
                <p>Masomo</p>
                <p>Settings</p>
                <p>Profile</p>
                </div>
            <div className="HyperLinks">
                <p>Search</p>
                <p>Student_Portal</p>
                <p>Welfare</p>
            </div>
            <div className ="SocialMedia">
                 <div className="Facebook">
                    <img src="Facebook.png"></img>
                      <p className="Footer_p">Facebook</p>
                </div>
                <div  className="Whatsapp">
                    
                   <img src="Whatsapp.png"></img>
                    <p className="Footer_p">Whatsapp</p>
                </div>
                  <div className="Gmail">
                  
                     <img src="Gmail_icon_(2026).svg.webp"></img> 
                      <p className="Footer_p">Gmail</p>
                </div>
                    <div className="Twitter">
                       <img src="Twitter.png"></img>
                            <p className="Footer_p">Twitter/X</p>
                       </div>  
                       
            </div>
            <div className="Copyrights">
                <p>@Copyright</p>
                <p>Privacy policy</p>
                <p>Terms Of Service</p>
            </div>
        </div>
       
    )
}
export default MyFooter