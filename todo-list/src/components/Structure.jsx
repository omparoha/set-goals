import React from 'react'

const Structure = ({ todo, todos, handleChange, handleAdd, handleEdit, handleDelete }) => {
  return (
    <div className='container mx-auto my-5 rounded-xl p-5 bg-violet-100 min-h-[80vh]'>

      {/* Add goals */}
      <div className="addgoals mb-5">
        <h2 className='font-bold text-lg mb-2'>Add Your Goals</h2>
        <input 
          onChange={handleChange} 
          value={todo} 
          type="text" 
          className='w-1/2 border p-2 rounded'
        />
        <button 
          onClick={handleAdd} 
          className='bg-violet-800 rounded-md text-white hover:bg-violet-900 p-2 py-1 mx-5 font-bold'
        >
          Submit
        </button>
      </div>

      {/* Show goals */}
      <div className="yourgoals mb-3">
        <h2 className='text-lg font-bold'>Your Goals</h2>
      </div>

      <div className='todos space-y-3'>
        {todos.map((item, index) => (
          <div 
            key={index} 
            className="todo flex w-1/2 justify-between items-center bg-white p-2 rounded shadow"
          >
            <div className={item.isCompleted ? "line-through text-gray-500" : ""}>
              {item.todo}
            </div>

            <div className="buttons flex">
              <button 
                onClick={() => handleEdit(index)} 
                className='bg-violet-800 rounded-md text-white hover:bg-violet-900 px-3 py-1 mx-2 font-bold'
              >
                Edit
              </button>
              <button 
                onClick={() => handleDelete(index)} 
                className='bg-red-600 rounded-md text-white hover:bg-red-700 px-3 py-1 mx-2 font-bold'
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
      
    </div>
  )
}

export default Structure
