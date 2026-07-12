import { createRoot } from "react-dom/client";
import { useState } from "react";

function MyCar() {
  const [car, setCar] = useState(
    {
      brand: "현대",
      model: "아반떼",
      year: 2010,
      color: "black"
    }
  );

  const updateColor = () => {
    setCar(previousState => {
      return { ... previousState, color: "blue"}
    })
  }

  return (
    <>
      <h1>My {car.brand}</h1>
      <p>
        이 차는 {car.color} {car.model} {car.year} 년식입니다.
      </p>
      <button tyle="button" onClick={updateColor}>
        파랑으로 변경
      </button>
    </>
  )
}

createRoot(document.getElementById('root')).render(
  <MyCar />
)