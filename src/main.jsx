import { useState, createContext, useContext } from "react";
import { createRoot } from "react-dom/client";

const UserContext = createContext();

function Conponent1() {
  const [user, setUser] = useState('linux');

  return (
    <>
    <UserContext.Provider value={user}>
      <h1>{`안녕 나는 ${user}`}</h1>
      <Conponent2 />
    </UserContext.Provider>
    </>
  );
}

function Conponent2() {
  return (
    <>
      <h1>Component2</h1>
      <Component3 />
    </>
  )
}

function Component3 () {
  const user = useContext(UserContext);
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