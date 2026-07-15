import { useState, useCallback } from "react";
import { createRoot } from "react-dom/client";

function Counter() {
  const [count, setCount] = useState(0);

  const handleClick = useCallback(() => {
    // setCount(count + 1)  // 안 됨
    setCount(prev => prev + 1);
  }, []);

  console.log("컴포 렌더링");

  return (
    <div>
      <h1>Coujnt : {count}</h1>
      <button onClick={handleClick}>+1 증가</button>
    </div>
  )
}

createRoot(document.getElementById('root')).render(<Counter />)