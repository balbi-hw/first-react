import { useState } from "react";
import { createRoot } from "react-dom/client";

function App() {
  const [flower, setFlower] = useState({});
  // flower 객체 최초 생성, setFlower 와 flower 는 연결되어 있음

  const handleChange = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setFlower( values => ( {...values, [name]: value} ) );
    // values 는 previous Flower 의 속성,
    // { previousFlowerAttribute, [name]: value }
  }

  return (
    <form>
      Color : <input 
      type="text" 
      name="color"
      value={flower.color}
      onChange={handleChange}
      // handleChange 가 호출되며
      // flower.color ( flower.${name} ) 에 value 할당
      // flower.color = value
      // 기존의 flower.previousColor 는 덮어씌워짐
      />
       Kind : <input 
       type="text"
       name="kind"
       value={flower.kind}
       onChange={handleChange}
       />
       <p>{flower.color} {flower.kind}</p>
    </form>
  )
}

createRoot(document.getElementById('root')).render(
  <App />
)
