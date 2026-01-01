import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Videos from "./components/Videos";
function App() {
  return(



    <>
    <Header></Header>
    <h2 id="recomended">Recomended For You</h2>
    <div id="sidecon">
    <Sidebar title="Home"></Sidebar>
    <Sidebar title="Shorts"></Sidebar>
    <Sidebar title="Subscriptions"></Sidebar>
    <Sidebar title="Library"></Sidebar>
    <Sidebar title="History"></Sidebar>
    <Sidebar title="Your Videos"></Sidebar>
    <Sidebar title="Watch Later"></Sidebar>
    <Sidebar title="Liked Videos"></Sidebar>
    <Sidebar title="Show More"></Sidebar>
    </div>
    <Videos></Videos>
    
    
    </>
  )




}
export default App;