// TodoItem.jsx
import { useContext } from 'react';
import TodoContext from './TodoContext';


const TodoItem = ({ todo }) => {
  const { dispatch } = useContext(TodoContext);

  return (
    <li className=' bg-gray-100 flex items-center justify-between p-1 my-4 border-b border-gray-200'>
     <div className='flex items-center gap-2'>
       <input 
        type="checkbox" 
        name="" 
        id={`todo-${todo.id}`} 
        checked={todo.completed}
        onChange={() => dispatch({ type: 'toggle', payload: todo.id })}
      />
      <span 
        style={{
          textDecoration: todo.completed ? 'line-through' : 'none',
          cursor: 'pointer',
        }}
        onClick={() => dispatch({ type: 'toggle', payload: todo.id })}
      >
        {todo.text}
      </span>
     </div>
      <button className=' text-red-600 px-4 py-2 rounded hover:text-red-200' onClick={() => dispatch({ type: 'delete', payload: todo.id })}>
        Delete
      </button>
    </li>
  );
};

export default TodoItem;