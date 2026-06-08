import {useEffect } from "react";


useEffect(() => { //run this code after the component appears on screen.
  let cancelled = false;

  async function fetchUsers() {
    const res = await fetch("/api/users");
    const data = await res.json();

    if (!cancelled) {
      setUsers(data);
    }
  }

  fetchUsers();

  return () => {
    cancelled = true; // cleanup
  };
}, []); //run only once when component first appears, not every render.




