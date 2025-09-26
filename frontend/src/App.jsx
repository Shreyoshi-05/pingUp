import React from "react";
import { Route, Routes } from "react-router-dom";
import Feed from "./components/pages/Feed";
import Message from "./components/pages/Message";
import ChatBox from "./components/pages/ChatBox";
import Connections from "./components/pages/Connections";
import Login from "./components/pages/Login";
import Discover from "./components/pages/Discover";
import Profile from "./components/pages/Profile";
import CreatePost from "./components/pages/CreatePost";
import { useUser } from "@clerk/clerk-react";
import Layout from "./components/pages/Layout";

const App = () => {
  const { user } = useUser();

  return (
    <div>
      {/* <Right /> */}
      <Routes>
        <Route path="/" element={user ? <Layout /> : <Login />}>
          <Route index element={<Feed />} />
          <Route path="messages" element={<Message />} />
          <Route path="messages/:id" element={<ChatBox />} />
          <Route path="connections" element={<Connections />} />
          <Route path="discover" element={<Discover />} />
          <Route path="profile" element={<Profile />} />
          <Route path="profile/:id" element={<Profile />} />
          <Route path="create-post" element={<CreatePost />} />
        </Route>
      </Routes>
    </div>
  );
};

export default App;
