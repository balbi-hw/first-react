import { useState } from "react";
import { createRoot } from "react-dom/client";

function App() {
  const [flower, setFlower] = useState({});

  const handleChange = (e) => {
    const name = e.target.name;
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setFlower( values => ( {...values, [name]: value} ) );
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    let option = "";
    let result = "";
    if (flower.wrap) option += ' 선물 포장 해주세요. ';
    if (flower.home) option += ' 배달 해주세요. ';
    result = `${flower.color} ${flower.kind} 을`;
    if (option) {
      result += ' 옵션사항 :' + option;
    }
    alert(result);
  }

  return (
    <form onSubmit={handleSubmit}>
      Color : <input 
      type="text" 
      name="color"
      value={flower.color}
      onChange={handleChange}
      />
       Kind : <input 
       type="text"
       name="kind"
       value={flower.kind}
       onChange={handleChange}
       />
       <label>선물 포장 희망
        <input type="checkbox" 
          name="wrap"
          checked={flower.wrap}
          onChange={handleChange}
        />
       </label>
       <label>배달 희망
        <input type="checkbox" 
          name="home"
          checked={flower.home}
          onChange={handleChange}
        />
       </label>
       <button>Submit</button>
       <p>{flower.color} {flower.kind}</p>
    </form>
  )
}

createRoot(document.getElementById('root')).render(
  <App />
)
