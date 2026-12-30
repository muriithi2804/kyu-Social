import React from "react"
function MyBody(){
    return(
<>  
        <div className="MyBody">
            <div className="backgoundImage">
               <div className="Tab_One">
                <h1 className="Welcome_Mybody">WElCOME</h1>
                <p className="p_Mybody" >Smart money moves for students: learn, save, invest, and build wealth early—no finance degree needed."</p>
                
                   <button className="Joinbtn">Join Us</button>
        
               
               </div>
            </div>
        </div>
          <div className="Tab2">
                <div className="Tab2_Content">
                    <h2 className="Welcome_Mybody">Investments</h2>
                    <p className="p_Mybody">
                        Investing lets students grow small savings<br></br> into lasting wealth by putting money to <br></br>work early, compounding returns steadily <br></br>over time, building confidence and financial <br></br>independence long before graduation.
                    </p>
                </div>
                <img className="Tab2_img" src="pexels-mikhail-nilov-7731323.jpg"></img>
            </div>
            
     <div className="Tab3">
                <div className="Tab3_Content" >
                    <h1 className="Welcome_Mybody" >SAvings</h1>
                    <p className="p_Tab3">
  Savings build financial security offering students<br/>
  peace of mind and freedom from debt<br/> while
  preparing them for future investments<br/> and lifes unexpected surprises
                    </p>
                </div>
                <img className="Tab2_img" src="Savings.jpg"></img>
     </div>
     <div className="Tab4">
        <div className="FamousQuote">
            <p>ghyib</p>
        </div>
        <div className="shortCodes">
            <img  className="shortCodes_img"  src="CashTRansfer.jpg"></img>
             <p>*657#</p>
              <p>*544#</p>
               <p>*890#</p>
        </div>
        <div className="CoreValues">
            <h1>OUR CORE VALUES</h1>
            <p className="pk">Integrity</p>
            <p  className="pk">Empathy</p>
             <p  className="pk">Resilience</p>
              <p  className="pk">Humility</p>
               <p  className="pk">Responsibility</p>
        </div>
     </div>

</>
    )
}
export  default MyBody