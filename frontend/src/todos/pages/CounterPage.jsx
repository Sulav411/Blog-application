import React, { useState } from "react";

const CounterPage = () => {
    const [counter, setCounter] = useState(0);
    const [toggle, setToggle] = useState(true);
    const buttonClass = "px-7.5 py-3 rounded-xl bg-purple-700 text-white";

    function incrementHandler(){
        setCounter(counter + 1); //1
    }

    function decrementHandler(){
        setCounter(counter - 1);
    }

    function toggleHandler(){
        setToggle(!toggle);
    }
  return <div className="max-w-[60vw] bg-gray-100 mx-auto my-24 p-10 rounded-lg">
    {toggle && <h1 className="text-center font-bold text-3xl text-purple-500">{counter}</h1>}
    <div className="flex gap-5 justify-center mt-6">
        <button className= {buttonClass} onClick={incrementHandler}>Increment</button>
        <button className= {buttonClass} onClick={decrementHandler}>Decrement</button>
        <button className={buttonClass} onClick={toggleHandler}>Toggle Counter</button>
    </div>
  </div>;
};

export default CounterPage;
