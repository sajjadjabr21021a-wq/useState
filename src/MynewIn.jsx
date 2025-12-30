import { useState } from "react";

export default function MyInput() {
  const [MyInputValue, SetMyInputValue] = useState("");
  function Thechange(event) {
    SetMyInputValue(event.target.value);
  }

  return (
    <div>
      <label>Your Number</label>
      <input value={MyInputValue} onChange={Thechange} />
    </div>
  );
}
