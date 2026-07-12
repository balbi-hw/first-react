import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Link, useParams } from "react-router-dom";

function Info() {
  const {name} = useParams();
  return <h1>저는 {name} 입니다.</h1>
}

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to='/customer/홍길동'>홍길동</Link> | {" "}
        <Link to='/customer/김철수'>김철수</Link> | {" "}
        <Link to='/customer/정숙'>정숙</Link>
      </nav>
      <Routes>
        <Route path="/customer/:name" element={<Info />} />
      </Routes>
    </BrowserRouter>
  )
}

createRoot(document.getElementById('root')).render(
  <App />
)