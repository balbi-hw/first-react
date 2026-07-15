import { useState } from "react";
import { createRoot } from "react-dom/client";

function Conponent1() {
  const [user, setUser] = useState('linux');

  return (
    <>
    <h1>{`안녕 나는 ${user}`}</h1>
    <Conponent2 user={user} />
    </>
  );
}

function Conponent2({ user }) {
  return (
    <>
      <h1>Component2</h1>
      <Component3 user={user} />
    </>
  )
}

function Component3 ( {user }) {
  return (
    <>
    <h1>Component3</h1>
    <h2>{`hello ${user} agin !`}</h2>
    </>
  )
}

createRoot(document.getElementById('root')).render(
  <Conponent1 />
)