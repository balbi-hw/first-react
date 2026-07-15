import { useRef, useState, useEffect } from "react";
import { createRoot } from "react-dom/client";

function App() {
  const [inputValue, setInputValue] = useState("");
  const a = useRef();

  useEffect(() => {
    a.current = inputValue;
  }, [inputValue])

  return (
    <>
      <input type="text" value={inputValue} ref={a} onChange={(e) => setInputValue(e.target.value)}/>
      <h2>현재 값 : {inputValue}</h2>
      <h2>직전 값 : {a.current}</h2>
    </>
  )
}

createRoot(document.getElementById('root')).render(<App />)