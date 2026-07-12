import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import "./NavBar.css"

function Home() {
  return <h1>Home Page</h1>
}

function About() {
  return <h1>About Page</h1>
}

function Contact() {
  return <h1>Contact Page</h1>
}

function App() {
  return (
    <BrowserRouter>
      {/* Navigation */}
      {/* <nav>
        <NavLink to="/">홈</NavLink> | {" "}
        <NavLink to="/about">회사소개</NavLink> | {" "}
        <NavLink to="/contact">문의하기</NavLink> |
      </nav> */}
      <nav>
        <NavLink to="/" className={({isActive}) => (isActive ? "active-link" : "inactive-link")}>홈</NavLink> | {" "}
        <NavLink to="/about" className={({isActive}) => (isActive ? "active-link" : "inactive-link")}>회사소개</NavLink> | {" "}
        <NavLink to="/contact" className={({isActive}) => (isActive ? "active-link" : "inactive-link")}>문의하기</NavLink> |
      </nav>
      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  )
}

createRoot(document.getElementById('root')).render(
  <App />
)