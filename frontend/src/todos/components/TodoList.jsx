import React from "react";
import TodoItem from "./TodoItem.jsx";

const TodoList = ({todos}) => {
  return (
    <ul>
      {todos.map((todo) => (
        <TodoItem key={todo.id} todoText={todo.text} />
      ))}
    </ul>
  );
};

export default TodoList;
