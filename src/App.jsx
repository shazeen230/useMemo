import { useState, useMemo } from "react";
import './style.css'

function App() {

  const [number, setNumber] = useState("");
  const [numbers, setNumbers] = useState([]);
  const [name, setName] = useState("");

  function addNumber() {
    setNumbers([...numbers, Number(number)]);
    setNumber("");
  }


  const evenNumbers = useMemo(() => {
    return numbers.filter((num) => num % 2 === 0);
  }, [numbers]);


  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">

      <div className="bg-white p-8 rounded-xl shadow-lg w-[400px]">

        <h1 className="text-3xl font-bold text-center mb-6">
          Even Number Filter
        </h1>


        {/* Number Input */}
        <div className="flex gap-3 mb-4">

          <input
            type="number"
            placeholder="Enter number"
            value={number}
            onChange={(e) => setNumber(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2 w-full outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            onClick={addNumber}
            className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
          >
            Add
          </button>

        </div>


        {/* Name Input */}
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border border-gray-300 rounded-lg px-4 py-2 w-full mb-6 outline-none focus:ring-2 focus:ring-green-500"
        />


        <div className="grid grid-cols-2 gap-5">


          {/* All Numbers */}
          <div>
            <h2 className="font-bold text-xl mb-3">
              All Numbers
            </h2>

            {
              numbers.map((num,index)=>(
                <p 
                key={index}
                className="bg-gray-200 rounded-md px-3 py-1 mb-2">
                  {num}
                </p>
              ))
            }

          </div>



          {/* Even Numbers */}
          <div>

            <h2 className="font-bold text-xl mb-3">
              Even Numbers
            </h2>

            {
              evenNumbers.map((num,index)=>(
                <p 
                key={index}
                className="bg-green-200 rounded-md px-3 py-1 mb-2">
                  {num}
                </p>
              ))
            }

          </div>


        </div>


      </div>

    </div>
  );
}

export default App;