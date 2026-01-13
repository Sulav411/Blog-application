import React, { useState } from "react";
import Newtodo from "../components/Newtodo";
import TodoList from "../components/TodoList";



const TodoPage = () => {
  const [toggleForm, setToggleForm] = useState(false);

  function toggleFormHandler(){
    setToggleForm((prevState) => !prevState);
  }
  const todos = [
    { id:1, text: 'Learn React'},
    { id:2, text: 'Master JavaScript'},
    { id:3, text: 'Build a Todo App'},
  ]


  return <div className="max-w-[60vw] bg-gray-100 mx-auto my-24 p-10 rounded-lg">
    <div className="flex justify-between items-center">
      <h1 className="text-3xl uppercase font-bold">Todos</h1>
      <button
       onClick={toggleFormHandler} 
       className="px-7 py-3 rounded-xl bg-purple-700 text-white cursor-pointer" >
        Open form
      </button>
    </div>
    {toggleForm && <Newtodo />}

    <div className="p-8 bg-white my-6 rounded">
      <TodoList todos={todos} />  
    </div>
  </div>;
};

export default TodoPage;
