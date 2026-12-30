import {useState} from"react"
function MyHeader(){
    const[contrast,setContrast] = useState(false);
    const[ThreeLines,setThreelines] =useState(false);
   
    function Contrast_button(){
        setContrast(prev =>!prev);
    }
    function Three_line_button(){
        setThreelines(prev =>!prev)
    }
    return(
        <>
        <div className="Header">
        <img className="Three_line" onClick={Three_line_button}
        src={ThreeLines?"Vertical_three_line_icon.png":"Horizontal_three_line_icon.png"}
    
        >
        </img>
         <img className ="Kyu_icon" src="id5PpIxF_P_logos.jpeg"></img>
        <h2 className="kyu_title">KYU SOCIAL</h2>
        <input className="Input_tags" type="text" placeholder="   Ask Anything "></input>
        <h3 className="Search_name">Search</h3>
        <div onClick={Contrast_button} className={`contrast_Div ${contrast ? "lightMode":""}`} >
        <img className="icons"
            src={contrast?"contrast__light_icon.png":"contrast__dark_icon.png"} 
        ></img>
        </div>
        </div>
        </>
    )
}
export default MyHeader