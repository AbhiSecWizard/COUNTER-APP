import { useState } from "react";

export const Counter = () => {
  const [counter, setCounter] = useState(0);

  function btnDecrease() {
    setCounter(counter - 1);
  }

  function btnIncrease() {
    setCounter(counter + 1);
  }

  function btnReset() {
    setCounter(0);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white px-4">
      <div className="bg-gray-900 p-8 rounded-xl shadow-xl w-full max-w-sm text-center">
        <h1 className="text-3xl font-bold mb-6">Counter App</h1>
        
        <div className="text-6xl font-bold mb-8">{counter}</div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <button 
            onClick={btnDecrease} 
            className="bg-red-600 hover:bg-red-700 transition-all py-2 px-4 rounded-lg font-semibold"
          >
            Decrease
          </button>

          <button 
            onClick={btnReset} 
            className="bg-gray-700 hover:bg-gray-800 transition-all py-2 px-4 rounded-lg font-semibold"
          >
            Reset
          </button>

          <button 
            onClick={btnIncrease} 
            className="bg-green-600 hover:bg-green-700 transition-all py-2 px-4 rounded-lg font-semibold"
          >
            Increase
          </button>
        </div>
      </div>
    </div>
  );
};
