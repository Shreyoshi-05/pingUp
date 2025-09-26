import React, { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { dummyStories } from "../../assets/DummyData";

const StoriesBar = () => {
  const [stories, setStories] = useState([]);

  async function fetchStories() {
    setStories(dummyStories);
  }

  useEffect(() => {
    fetchStories();
  }, []);

  return (
    // <div className="w-screen sm:w-[calc(100vw-240px)] lg:max-w-2xl no-scrollbar overflow-x-auto px-4 flex ">
    //   {/* Create Story Card */}

    //   {/* User Stories */}

    // </div>
    <div className="w-full ">
      <div></div>
      <div></div>
    </div>
  );
};

export default StoriesBar;
