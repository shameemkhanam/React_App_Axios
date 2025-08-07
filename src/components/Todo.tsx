import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addTask, deleteTask, fetchTasks } from '../store';

const Todo = () => {

    const [task, setTask] = useState("");

    // const state = useSelector((state:any) => (state) );
    // console.log('state',state.task);

    const tasks = useSelector((state: any) => state.task);
    console.log('tasks,', tasks);

    const dispatch = useDispatch();

    const handleFormSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        dispatch(addTask(task));
        return setTask("");
    };

    const handleTaskDelete = (index: number) => {
        return dispatch(deleteTask(index));
    };

    const handleFetchTasks = () => {
        return dispatch(fetchTasks())
    }

    return (
        <>
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-purple-200 p-6">

                <div className="bg-white shadow-xl rounded-xl p-10 w-full max-w-md">
                    <div className="text-center mb-6">
                        <h1 className="text-4xl font-bold text-purple-600 flex items-center justify-center gap-2">
                            <i className="fa-regular fa-pen-to-square"></i> Todo List
                        </h1>
                        <p className="text-sm text-gray-500 mt-2">Organize your day with tasks</p>
                    </div>

                    <form className="flex gap-3 mb-6" onSubmit={handleFormSubmit}>
                        <input
                            type="text"
                            placeholder="Add a new task"
                            value={task}
                            onChange={(e) => setTask(e.target.value)}
                            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
                        />
                        <button
                            type="submit"
                            className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-full transition-all"
                        >
                            Add Task
                        </button>
                    </form>

                    <button onClick={handleFetchTasks} className='bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded transition-all mb-3'>
                        Fetch Tasks from API
                    </button>

                    <ul className="space-y-2">
                        {/* <li className="bg-gray-100 p-3 rounded-lg flex justify-between items-center shadow-sm">
                            <span>Buy groceries</span>
                            <button className="text-red-500 hover:text-red-700">
                                <i className="fa-solid fa-trash"></i>
                            </button>
                        </li> */}
                        {tasks.map((curTask: any, index: number) => {
                            return <li key={index} className="bg-gray-100 p-3 rounded-lg flex justify-between items-center shadow-sm hover:shadow-md">
                                <span>{index} : {curTask}</span>
                                <button onClick={() => handleTaskDelete(index)} className="text-red-500 hover:text-red-700">
                                    <i className="fa-solid fa-trash"></i>
                                </button>
                            </li>
                        })}
                    </ul>
                </div>
            </div>
        </>
    )
}

export default Todo