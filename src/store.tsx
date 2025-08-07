import { createStore, applyMiddleware  } from "redux";
import { composeWithDevTools } from '@redux-devtools/extension';
import { thunk, type ThunkMiddleware } from "redux-thunk";


// Action Types
const ADD_TASK = 'task/add';
const DELETE_TASK = 'task/delete';
const FETCH_TASKS = 'tasks/fetch';

// Types
type Task = string; // or a more complex type if needed

interface TaskState {
    task: Task[];
}

interface Action {
    type: string;
    payload: any;
}

// Initial State
const initialState: TaskState = {
    task: [],
};

// Reducer
const taskReducer = (state: TaskState = initialState, action: Action): TaskState => {
    switch (action.type) {
        case ADD_TASK:
            return {
                ...state,
                task: [...state.task, action.payload],
            };

        case DELETE_TASK:
            const updated_task = state.task.filter((_, index) => index !== action.payload);
            return {
                ...state,
                task: updated_task,
            };

        case FETCH_TASKS:
            return {
                ...state,
                task: [...state.task, ...action.payload],
            };

        default:
            return state;
    }
};

// Store
export const store = createStore(taskReducer, composeWithDevTools(applyMiddleware(thunk as ThunkMiddleware)));
// console.log('store',store);

//logging the initial state of the store.
console.log("Initial store state:", store.getState());

//action creators for add task
export const addTask = (data:any) => {
    return {type : ADD_TASK, payload: data};
}
//action creator for delete task
export const deleteTask = (id:any) => {
    return {type : DELETE_TASK, payload: id}
}

export const fetchTasks = ():any => {
    return async (dispatch: any) => {
        try {
            const res = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=3');
            const tasks = await res.json();
            console.log('tasks=>', tasks);
            
            dispatch({type : FETCH_TASKS, payload: tasks.map((curele:any) => curele.title)})
        } catch (error) {
            console.error(error);
        }
    }
}

// store.dispatch({type : ADD_TASK, payload: 'this is the first task'});
store.dispatch(addTask('first task'));
console.log('after adding task:', store.getState());

// store.dispatch({type : ADD_TASK, payload: 'this is the second task'});
store.dispatch(addTask('second task'));
store.dispatch(addTask('third task'));
store.dispatch(addTask('fourth task'));

console.log('after adding task:', store.getState());

store.dispatch(deleteTask(1));
console.log('after deleting task at 1', store.getState());

