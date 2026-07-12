import { useState } from "react";
import { createRoot } from "react-dom/client";

function App() {

  const [name, setName] = useState("");

  function handleChange(e) {
    setName(e.target.value);
  }

  function handleSubmit(e) {
    e.preventDefault();
    alert(name);
  }

  return (
    <form onSubmit={handleSubmit
    }>
      <label>이름 입력 : </label>
      <input 
        type="text" 
        value={name} 
        onChange={handleChange} 
      />
      <input type="submit" />
    </form>
  );
};

createRoot(document.getElementById('root')).render(
  <App />
);