import { useState, useEffect } from 'react'
import './App.css'
import UserHeader from './UserHeader';
import Feed from "./Feed";
import { type user } from './types';

function App() {
  const [user, setUser] = useState<user | undefined>();

  function loadUser() {
    const loginDetails = localStorage.getItem("whatsfeed.login.details");
    if (loginDetails) {
      setUser(JSON.parse(loginDetails));
    }
  }

  useEffect(() => {
    loadUser();

  }, []);

  return (
    <>
      <h1>WhatsFeed</h1>
      <UserHeader user={user} setUser={setUser} />
      {user && <Feed user={user} />}
    </>
  )
}

export default App
