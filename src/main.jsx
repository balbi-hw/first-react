import { useState, useRef, useEffect } from "react";
import { createRoot } from "react-dom/client";

function App() {
  const [inputValue, setInputValue] = useState("");
  const [renderValue, setRenderValue] = useState(0);
  let cnt = 0;
  const count = useRef(0);

  useEffect(() => {
    console.log(count.current)
    count.current = count.current + 1;
  });

  return (
    <>
      <p>값을 입력하세요.</p>
      <input type="text" value={inputValue} onChange={(e) => setInputValue(e.target.value)} />
      <p>렌더링 횟수 : {count.current}</p>
    </>
  )
}

createRoot(document.getElementById('root')).render(<App />)