import React, { useEffect, useState } from "react";
import { Heart, LucideGitCommitVertical, Plus, Share } from "lucide-react";
import moment from "moment";
import { dummyStories } from "../../assets/DummyData";
import "../css/feed.css";
import { dummyPosts } from "../../assets/DummyData";
import { FaComment } from "react-icons/fa6";
import { FaRegHeart } from "react-icons/fa";
import { FaShareAlt } from "react-icons/fa";
import { FaHeart } from "react-icons/fa";
import CreatePost from "./CreatePost";
import StoryViewer from "../other/StoryViewer";


const Feed = () => {
  const [feed, setFeed] = useState([]);
  const [loading, setLoading] = useState(true);
  const [create,setCreate] = useState(false);
  const [storyview  ,setStoryView] = useState(false);


  useEffect(() => {
    // Simulate fetch delay
    setFeed(dummyStories);
    setLoading(false);
  }, []);

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="container">

      <div className="post-content">

        <div className="upper-content">
          <div className="create">
            <div className="create-story">
            <button onClick={()=>setCreate(true)} className="create-story-btn">
              <Plus size={24} />
              <span>Create Story</span>
            </button>
          </div>
          </div>

          <div className="stories-bar">
            {feed.map((ss) => (
              <div key={ss.id} onClick={()=>setStoryView(true)} className="story-card">
                <div className="story-header">
                  <img
                    src="https://i.pinimg.com/736x/cb/8f/c2/cb8fc2d1846deb6150fa1a852541962f.jpg"
                    alt={ss.user.username}
                    className="avatar"
                  />
                  <span className="username">{ss.user.username.split(" ")[0]}</span>
                </div>
                <div className="story-content">{ss.content}</div>
                <div className="story-date">
                  {moment(ss.updatedAt).fromNow()}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="post-content">
          {
            dummyPosts.map((post,idx)=>{
              return(
                <div key={idx} className="single-post">
                  <div className="user_intro">
                    <div className="user-logo">
                      <img src="https://i.pinimg.com/736x/16/74/68/16746852cb1da17d6be0dd8acf804331.jpg" alt="" />
                    </div>
                    <div className="user-info">
                      <h1>{post.name}</h1>
                      <span>{post.username}.{post.datePosted}</span>
                    </div>
                  </div>

                  <div className="user_content">
                    <p>{post.content}</p>
                  </div>

                  <div className="post-img">
                    <img src={post.picture} alt="" />
                  </div>

                  <hr className="hr"/>
                  <div className="feedback">
                    <div className="like">
                      <FaHeart size={17}/>
                      <span>0</span>
                    </div>

                    <div className="comment">
                      <FaComment size={17}/>
                      <span>0</span>
                    </div>

                    <div className="shrare">
                      <FaShareAlt size={17}/>
                      <span>0</span>
                    </div>
                  </div>
                </div>
              )
            })
          }
        </div>
      </div>

      <div className="sidebar">

        <div className="sponsored">
          <img src="https://i.pinimg.com/1200x/b6/dd/39/b6dd390ba44bde3d1be7abf43d38beb0.jpg" alt="" />
          <h1>email marketing</h1>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis, temporibus vero?</p>
        </div>

        <div className="message-div">
        <h1>recent massages</h1>
        <div className="messages">
          {
            Array(5).fill({"name":"sreee","message":"Lorem ipsum dolor sitero?"}).map((usr)=>{
              return(
                <div className="single_msg">
                  <h2>{usr.name}</h2>
                  <p>{usr.message}</p>
                </div>
              )
            })
          }
        </div>

      </div>

      </div>

      {
        create && <CreatePost setCreate={setCreate}/>
      }
      {
        storyview && <StoryViewer storyview={storyview}  setStoryView={setStoryView}/>
      }

      
    </div>
  );
};

export default Feed;
