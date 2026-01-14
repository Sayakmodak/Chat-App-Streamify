import { useQueries, useQuery } from '@tanstack/react-query';
import { useState } from 'react'

function App() {
  let [count, setCount] = useState(0);
  
  function increment(){
    count++;
    setCount(count);
  }

  function handleReset(){
    setCount(0);
  }

  // use queries
  const getTodos = async () =>{
    const data = await fetch("https://jsonplaceholder.typicode.com/todos/");
    return data;
  }

  const {query} = useQuery({queryKey: ["todos"], queryFn: getTodos});

  console.log(query);
  return (
    <>
      <div>
        <button
          className="text-center border border-red-600 ml-175 mt-20 mb-10 font-medium text-4xl"
          onClick={increment}
        >
          Click
        </button>
        <button
          className="text-center border border-red-600 ml-175 mb-10 font-medium text-4xl"
          onClick={handleReset}
        >
          Reset
        </button>
        <h1 className="font-bold text-5xl text-center">{count}</h1>
      </div>

      <div data-theme="night" className='border border-green-800'>
        <button className="btn btn-neutral">Neutral</button>
        <button className="btn btn-primary">Primary</button>
      </div>
    </>
  );
}

export default App
