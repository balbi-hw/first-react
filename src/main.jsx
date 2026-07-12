import { useState } from "react";
import { createRoot } from "react-dom/client";

function App() {

  const [myFlower, setMyFlower] = useState("무궁홖꽃");

  const handleChange = ( e ) => {
    setMyFlower(e.target.value);
    alert(e.target.value);
  }

  return (
    <form>
      <select value={myFlower} onChange={handleChange}>
      {/* <select value="민들레" onChange={handleChange}> */}
        <option value="장미꽃">장미꽃</option>
        <option value="국화">국화</option>
        <option value="민들레">민들레</option>
      </select>
    </form>
  );
};

createRoot(document.getElementById('root')).render(
  <App />
);