import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Link, Outlet } from "react-router-dom";

function Home() {
  return <h1>Home Page</h1>
}

function About() {
  return (
    <div>
      <h1>About Page</h1>
      <nav>
        <Link to="/about/ceo">Ceo</Link>
      </nav>
      <Outlet />
    </div>
  )
}

function Contact() {
  return <h1>Contact Page</h1>
}

function AboutCeo() {
  return <h2>About / Ceo</h2>
}

function App() {
  return (
    <BrowserRouter>
      {/* Navigation */}
      <nav>
        <Link to="/">홈</Link> | {" "}
        <Link to="/about">회사소개</Link> | {" "}
        <Link to="/contact">문의하기</Link> |
      </nav>
      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />}>
          <Route path="ceo" element={<AboutCeo />} />
        </Route>
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  )
}

createRoot(document.getElementById('root')).render(<App />)