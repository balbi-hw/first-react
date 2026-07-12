import { createRoot } from "react-dom/client";
import styles from './Button.module.css'

function Button() {
  return (
    <div>
      <button className={styles.btn}>My button</button>

      <button className={`${styles.btn} ${styles.primary}`}>My button</button>
      <button className={`${styles.btn} ${styles.secondary}`}>My button</button>

      {/* Adopt composes */}
      <button className={styles.primary}>My button</button>
      <button className={styles.secondary}>My button</button>

      {/* Global Class */}
      <h1 className="myheader">타티티</h1>
    </div>
  )
}

createRoot(document.getElementById('root')).render(
  <Button />
)