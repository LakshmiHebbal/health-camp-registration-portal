import React, { useState } from "react";
import Login from "./components/Login";
import Register from "./components/Register";
import Participants from "./components/Participants";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(
    sessionStorage.getItem("admin") ? true : false
  );

  return (
    <div>
      <h1>Healthcare & Wellness Camp Portal</h1>

      {!isLoggedIn ? (
        <Login setIsLoggedIn={setIsLoggedIn} />
      ) : (
        <>
          <Register />
          <Participants />
        </>
      )}
    </div>
  );
}

export default App;
