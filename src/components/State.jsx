import React, { useEffect, useState } from "react";

function State() {
  //agregamos un nuevo estado
  //const state = useState(0);
  const [state, setState] = useState(2);

  //console.log(state);

  /*setInterval(() => {
    console.log(state);
    setState(state + 1);
  }, 2000);*/

  //usando useEfect para controlar la ejecucion de consol.log
  //[] lista de dependencias
  useEffect(() => {
    console.log(state);
  }, [state]);

  const headleClick = () => {
    setState(state + 1);
  };

  return (
    <div>
      <h1>useState</h1>
      <h1>Cuenta: {state}</h1>
      <button onClick={headleClick}>aumentar</button>
    </div>
  );
}

export default State;
