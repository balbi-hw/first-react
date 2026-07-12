import { createRoot } from "react-dom/client";

// 3.
// import './style1.css'

// 4.
import styles from './style1.module.css';

function App() {

  // 2.
  // const style1 = {
  //   color: "white",
  //   backgroundColor: "red",
  //   padding: "5px"
  // }

  return (
    // 1.
    // <>
    //   <h1 style={{ color: "blue" }}>Inline Style1</h1>
    //   <p>리액트 기초</p>
    // </>

    // 2.
    // <>
    //   <h1 style={style1}>Inline Style2</h1>
    //   <p>리액트 기초</p>
    // </>

    // 3.
    // <>
    //   <h1>Inline Style</h1>
    //   <p>리액트 기초</p>
    // </>

    // 4.
    <>
      <h1 className={styles.title}>Inline Style</h1>
      <p>리액트 기초</p>
    </>
  )
}

createRoot(document.getElementById('root')).render(
  <App />
)