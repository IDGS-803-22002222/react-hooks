import React, { useEffect, useState } from "react";

function StateHook() {
  //definimos un estado para el componente
  const [count, setCount] = useState(0);

  //definimos il hook useEffect
  useEffect(() => {
    //actualizar el titulo del documento
    document.title = `You clicked ${count} times`;
  });
  return (
    <div>
      <p>You clicked {count} items </p>
      <button onClick={() => setCount(count + 1)}>Click me</button>
    </div>
  );
}

export default StateHook;
