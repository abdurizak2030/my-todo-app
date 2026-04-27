// TodoForm.jsx
import { useState, useContext } from 'react';
import TodoContext from './TodoContext';


const TodoForm = () => {
  const [text, setText] = useState('');
  const { dispatch } = useContext(TodoContext);

  const handleAdd = () => {
    if (text.trim()) {
      const newTodo = {
        id: Date.now(),
        text,
        completed: false,
      };
      dispatch({ type: 'add', payload: newTodo });
      setText('');
    }
  };

  return (
    <div className='flex gap-2' >
      <input className='bg-gray-100 flex-1 px-4 py-2 border border-red-100 rounded outline-none focus:ring-2 focus:ring-gray-50'
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter a new todo"
      />
      <button  onClick={handleAdd} className='bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600'>
        Add
      </button>
    </div>
  );
};

export default TodoForm;