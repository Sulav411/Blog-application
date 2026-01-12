import React, { useState } from "react";
import TodoItem from "../components/TodoItem";
import TodoList from "../components/TodoList";
import NewTodo from "../components/NewTodo";

const TodoPage = () => {
  const [toggleForm, setToggleForm] = useState(false);

  function toggleFormHandler() {
    setToggleForm((prevState) => !prevState);
  }
  function deleteTodoHandler(todoId) {
    setTodos((prevTodos) =>
      prevTodos.filter((todo) => todo.id !== todoId)
    );
  }
  function addTodoHandler(todoText){
    const newTodo={
      id:Date.now(),
      text:todoText

    };
    setTodos((prevTodos) => [...prevTodos, newTodo]);
  }
  const [todos,setTodos]= useState([
    { id: 1, text: "Learn React" },
    { id: 2, text: "Build a Todo App" },
    { id: 3, text: "Master JavaScript" },
  ]);
  return (
    <div className="max-w-[60vw] bg-gray-100 mx-auto my-24 p-10 rounded-lg">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl uppercase font-bold">Todos</h1>
        <button
          onClick={toggleFormHandler}
          className="px-7.5 py-3 rounded-xl bg-purple-700 text-white cursor-pointer"
        >
          Open Form
        </button>
      </div>
      {toggleForm && <NewTodo onAddTodo={addTodoHandler}/>}

      <div className="p-8 bg-white my-6 rounded">
        <TodoList todos={todos} onDelete={deleteTodoHandler}/>
      </div>
      
    </div>
  );
};

export default TodoPage;
