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
        <button className="btn btn-secondary">Secondary</button>
        <button className="btn btn-accent">Accent</button>
        <button className="btn btn-info">Info</button>
        <button className="btn btn-success">Success</button>
        <button className="btn btn-warning">Warning</button>
        <button className="btn btn-error">Error</button>
      </div>
    </>
  );
}

export default App
