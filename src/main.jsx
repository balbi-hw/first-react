import { createRoot } from "react-dom/client";
import React, { Suspense } from "react";
// import Greeting from './Greeting'  // 즉시

// const LazyGreeting = React.lazy(() => import('./Greeting'))  // 단순 Lazy
const LazyGreeting = React.lazy(  // Promise 지연
  () => new Promise((resolve) => {
    setTimeout(() => resolve(import('./Greeting')), 5000);
  })
);

function App() {
  return (
    <div>
      <Suspense fallback={<div>Loading...</div>}>
        <LazyGreeting />
      </Suspense>
    </div>
  )
}

createRoot(document.getElementById('root')).render(
  <App />
)