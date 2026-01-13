import React from "react";
import TodoItem from "./TodoItem.jsx";

const TodoList = ({todos,onDelete}) => {
  return (
    <ul>
      {todos.map((todo) => (
        <TodoItem key={todo.id} todoText={todo.text} id={todo.id} onDelete={onDelete}/>
      ))}
    </ul>
  );
};

export default TodoList;
