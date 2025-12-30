import { useState } from "react";

import "./App.css";
import MyInput from "./MynewIn";

function App() {
  const [Name, setName] = useState("Sajjad");
  console.log("render");
  function sajjad() {
    if (Name == "Sajjad") {
      setName("Said Mohammed");
    } else {
      setName("Sajjad");
    }
  }

  return (
    <>
      <div>
        <button onClick={sajjad}>Click Me</button>
        <h1>{Name}</h1>
      </div>
      <MyInput />
    </>
  );
}

export default App;
