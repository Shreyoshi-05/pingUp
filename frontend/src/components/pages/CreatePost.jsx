import { Cross, Video } from 'lucide-react'
import React, { useState } from 'react'
import '../css/createpost.css'
import { FaArrowUpFromBracket, FaLeftRight } from 'react-icons/fa6';
import { RiArrowLeftFill } from "react-icons/ri";
import { GrTextAlignLeft } from "react-icons/gr";
import { FaWandMagicSparkles } from "react-icons/fa6";
import { BsArrowLeft } from "react-icons/bs";
import { ImArrowLeft } from "react-icons/im";

const CreatePost = ({setCreate}) => {
  const [mode,setMode] = useState("");
  const[text,setText] = useState("");
  const [color, setColor] = useState(0);
  const [url,setUrl] = useState(null)
  const [media, setMedia] = useState();
  

  const colors = [
  "#660B05", // Light Pink
  "#FD8D14", // Lavender
  "#0B2F9F", // Pink
  "#F75270", // Peach Puff
  "#06923E" // Warm Sand
];
function handelFileChange(e){
   const file = e.target.files[0];
   if(file){
    setMode("media")
    setMedia(file);
    setUrl(URL.createObjectURL(file));
   }
}

  return (
    <div className="create-page">
      
        <div className="create-container">
          <div className="back">
            <ImArrowLeft onClick={()=>setCreate(false)} className='arrow'/>
              <h1>create Post</h1>
          </div>
          <div style={{backgroundColor:colors[color]}} className="textarea">
           { mode == "text" && <textarea placeholder="Write something..."></textarea>}
           { mode == "media" && url &&media?.type.startsWith('image') ?  <img src={url} alt="" />: <video src={url}></video>  }
          </div>
        <div className="colors">
          {
            colors.map((item,idx) => {
              return <div onClick={()=>setColor(idx)} key={idx} style={{backgroundColor:item}} className='col'></div>
            })
          }
        </div>
        <div className="upload_btn" onClick={()=>setMode("text")}>
          <label className='text' >
            <GrTextAlignLeft />
            Text
          </label>
          <label className='media' >
            <FaArrowUpFromBracket />
            <input type="file" hidden accept='image/*, video/*' onChange={handelFileChange}/>
            Photo/Vedio
          </label>
        </div>
        <div className="create-btn">
          
          Create Story
          <FaWandMagicSparkles size={18}/>
        </div>
        </div>
        
    </div>
  )
}

export default CreatePost