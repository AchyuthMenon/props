import Yt from "../assets/yt.png"
import icon from"../assets/whiteiconnew.png"

function Header(){
    return(
        <>
        <div id="headercon">

        <img    id="logo" src={Yt} />
        <h2 id="logoname">YOUTUBE</h2>

        <input type="text" id="searchbar" placeholder="Search"/>
        <button id="createbtn">Create</button>
        <img  id="profileicon" src={icon} />

        </div>
        
        
        
        </>

    )



}
export default Header