import React from 'react'
import { Trash2 } from 'lucide-react';

const TodoItem = ({ todoText }) => {
  return (
     <li className='flex justify-between bg-purple-100 my-2 p-4 rounded items-center'>
        <p className='text-xl'>{todoText}</p>
        <button className='px-7.5 py-3 rounded-xl bg-red-700 text-white cursor-pointer'>
            <Trash2/>
        </button>
     </li>
  )
}

export default TodoItem