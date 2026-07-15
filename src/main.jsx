import { useState, useReducer } from "react";
import { createRoot } from "react-dom/client";

function warehouseReducer(state, action) {
  switch(action.type) {
    case "IN":
      return { ...state, stock: state.stock + action.payload};
    case "OUT":
      return { ...state, stock: Math.max(0, state.stock - action.payload)};
    default:
      return state;
  }
}

function Warehouse() {
  const [state, dispatch] = useReducer(warehouseReducer, { stock:0 });
  const [inputValue, setInputValue] = useState("");

  const handleChange = (e) => {
    const val = parseInt(e.target.value, 10);
    setInputValue(isNaN(val) ? 0 : val);
  }

  return (
    <div>
      <h1>창고 재고 : {state.stock}</h1>
      <p>
        <input type="number" value={inputValue} onChange={handleChange} placeholder="수량 입력" />
      </p>
      <button onClick={ () => dispatch( {type: "IN", payload: inputValue}) }>입고</button>
      <button onClick={ () => dispatch( {type: "OUT", payload: inputValue}) }>출고</button>
    </div>
  )
}

createRoot(document.getElementById('root')).render(<Warehouse />)