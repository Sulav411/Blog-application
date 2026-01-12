import React, { useState } from "react";

const NewTodo = ({onAddTodo}) => {
  const [todoText, setTodoText] = useState("");
  const [isDisabled, setIsDisabled] = useState(true);
  function saveTodoHandler() {
    if (todoText.trim().length === 0) {
      setIsDisabled(false);
      return;
    }
    //save the data logic
    onAddTodo(todoText);
    // reset form
    setTodoText("");
  }
  return (
    <div className="p-8 bg-white my-6 rounded">
      <h1 className="my-4 text-center text-2xl uppercase font-bold">
        New Todo Item
      </h1>
      <div className="flex justify-between gap-4 px-4">
        <input
          type="text"
          placeholder="Enter your task"
          value={todoText}
          className="flex-1 px-4 rounded-xl focus:border-none focus:outline-none bg-gray-200"
          onChange={(e) => {
            setTodoText(e.target.value);
            todoText.trim().length === 0 ? setIsDisabled(true) : setIsDisabled(false);
          }}
        />
        <button
          onClick={saveTodoHandler}
          className={`px-7.5 py-3 rounded-xl bg-purple-700 text-white cursor-pointer ${
            isDisabled ? "opacity-50 cursor-not-allowed" : ""
          }`}
          disabled={isDisabled}
        >
          Save
        </button>
      </div>
    </div>
  );
};

export default NewTodo;
