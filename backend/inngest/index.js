import { Inngest } from "inngest";
import User from "../models/User.js";

// Create a client to send and receive events
export const inngest = new Inngest({ id: "pingup-app" });

//innges function to save user data in database
const syncUserCreation = inngest.createFunction(
  { id: "sync-user-from-clerk" },
  { event: "clerk/user.created" },
  async ({ event }) => {
    const{id,first_name,last_name,email_addresses,image_url} = event.data;
    let username = email_addresses[0].email_addresses.split("@")[0];

    //check is user is avalible
    const user = await User.findOne({username});

    if(user){
      username = username + Math.floor(Math.random()*10000);
    }

    const userData = {
      _id:id,
      email:email_addresses[0].email_addresses,
      full_name:first_name+" "+last_name,
      profile_pic:image_url,
      uerName:username
    }

    await User.create(userData);
  },
);

//inngest function to update user data indetabase
const updateUserCreation = inngest.createFunction(
  { id: "update-user-from-clerk" },
  { event: "clerk/user.created" },
  async ({ event }) => {
    const{id,first_name,last_name,email_addresses,image_url} = event.data;

    const updatedData = {
      email:email_addresses[0].email_addresses,
      full_name:first_name+" "+last_name,
      profile_pic:image_url,
    }

    await User.findByIdAndUpdate(id,updatedData);
  }
);

//delete user from detabase
const deleteUserFromDatabase = inngest.createFunction(
  { id: "delete-user-from-clerk" },
  { event: "clerk/user.created" },
  async ({ event }) => {
    const{id} = event.data;
    await User.findByIdAndDelete(id);
  }
);

// Create an empty array where we'll export future Inngest functions
export const functions = [
  syncUserCreation,
  updateUserCreation,
  deleteUserFromDatabase
];