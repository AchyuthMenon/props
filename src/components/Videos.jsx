import Thumbnail from "../assets/download.jpeg"
import Thumbnail2 from "../assets/download2.jpeg"
import Thumbnail3 from "../assets/download3.jpeg"
import Thumbnail4 from "../assets/download4.jpeg"
import Thumbnail5 from "../assets/download5.jpeg"
import Thumbnail6 from "../assets/download6.jpeg"
import Thumbnail7 from "../assets/download7.jpeg" 
import Thumbnail8 from "../assets/download8.jpeg"/*
import Thumbnail7 from "../assets/download9.jpeg"*/









function Videos(){
    return(


        <>
        
        <div id="videocon">
            
            <div className="Video">

            <img src={Thumbnail} className="videothumb" />
            <h4 className="videotitle">Monke</h4>
            <p className="videouploader">Pewdiepie</p>
            <p className="videoviews">1.5M views • 1 month ago</p>


            </div>
            
             <div className="Video">

            <img src={Thumbnail2} className="videothumb" />
            <h4 className="videotitle">Dawn</h4>
            <p className="videouploader">Clicks</p>
            <p className="videoviews">1M views • 1 day ago</p>


            </div>
             <div className="Video">

            <img src={Thumbnail3} className="videothumb" />
            <h4 className="videotitle">Camera</h4>
            <p className="videouploader">Flickshots</p>
            <p className="videoviews">891k views • 10 days ago</p>


            </div>
             <div className="Video">

            <img src={Thumbnail4} className="videothumb" />
            <h4 className="videotitle">Camera tutorial</h4>
            <p className="videouploader">Vlogsmz</p>
            <p className="videoviews">271k views • 8 day ago</p>


            </div>
             <div className="Video">

            <img src={Thumbnail5} className="videothumb" />
            <h4 className="videotitle">Best photos of 2025</h4>
            <p className="videouploader">NewYear</p>
            <p className="videoviews">1M views • 1 day ago</p>


            </div>
             <div className="Video">

            <img src={Thumbnail6} className="videothumb" />
            <h4 className="videotitle">Tree</h4>
            <p className="videouploader">Jacksepticeye</p>
            <p className="videoviews">8M views • 12 days ago</p>


            </div>
             <div className="Video">

            <img src={Thumbnail7} className="videothumb" />
            <h4 className="videotitle">KFC</h4>
            <p className="videouploader">Markiplier</p>
            <p className="videoviews">5M views • 5 days ago</p>


            </div>
             <div className="Video">

            <img src={Thumbnail8} className="videothumb" />
            <h4 className="videotitle">Mice</h4>
            <p className="videouploader">Tom</p>
            <p className="videoviews">1M views • 1 day ago</p>



            </div>
            
            
            
            
            
            </div>        
        
        
        
        </>
    )
}   export default Videos;