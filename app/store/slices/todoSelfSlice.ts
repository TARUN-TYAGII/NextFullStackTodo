import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';


interface Todo{
    _id: string;
    name: string;
    completed: boolean;
    createdAt: string;
    updatedAt: string;
}

interface TodoState{
    todos: Todo[],
    loading: boolean,
    error: string | null
}

const initialState: TodoState = {
    todos:[],
    loading:false,
    error:null
}


export const addTodo = createAsyncThunk(
    'todos/addTodo',
    async (todoData: {name:string, completed?: boolean}, {rejectWithValue}) =>{
        try{
            const response = await fetch('/api/todos', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(todoData)
            });

            if(!response.ok){
                throw new Error('Failed to add todo')

            }
            const data = await response.json();
            return data.data;
        }catch(err){
            return rejectWithValue(err instanceof Error ? err.message : 'unknown error')
        }
    }
)

export const fetchTodos = createAsyncThunk(
    'todos/fetchTodos',
    async () => {
        try{
            const response = await fetch('/api/todos');
            if(!response.ok) throw new Error('Failed to fetch the todos')
            const data = await response.json();
            return data.data;

        }catch(err){
            console.log("Error in fetching the todos ",err)
        }
    }
)

export const updateTodo = createAsyncThunk(
    'todos/updateTodo',
    async ({todoId, newTodo}: {todoId:string, newTodo:Todo}, {rejectWithValue})=>{
        try{
            const response = await fetch(`/api/todos/${todoId}`,{
                method :'PUT',
                body: JSON.stringify(newTodo)
            })

            if(!response.ok){
                throw new Error("Error in updating the todo");
            }

            const data = await response.json();
            return data;
        }catch(err){
            return rejectWithValue(err instanceof Error ? err.message : 'Unknown error')
        }
    }
)

export const deleteTodo = createAsyncThunk(
    'todos/deleteTodo',
    async (todoId: string, {rejectWithValue}) => {
        try{
            const res = await fetch(`/api/todos/${todoId}`,{
                method: 'DELETE',
              })

            if(!res.ok){
                throw new Error("Failer to delete the todo");
            }

            return todoId;

        }catch(err){
            return rejectWithValue(err instanceof Error ?  err.message : 'Unknown Error')
        }
    }
)


const todoSlice = createSlice({
    name:'todos',
    initialState,
    reducers: {},
    extraReducers: (builder) =>{
        builder
        .addCase(addTodo.pending, (state) =>{
            state.loading=true;
            state.error = null;
        })
        .addCase(addTodo.fulfilled, (state, action)=>{
            state.loading=false;
            state.todos.unshift(action.payload)
            state.error = null;
        })
        .addCase(addTodo.rejected,(state,action)=>{
            state.loading = false;
            state.error = action.payload as string
        })
        .addCase(fetchTodos.pending, (state) =>{
            state.loading=true;
            state.error=null;
        })
        .addCase(fetchTodos.fulfilled, (state,action) =>{
            state.loading=false;
            state.todos= action.payload
        })
        .addCase(fetchTodos.rejected, (state,action) =>{
            state.loading=false;
            state.error= action.error as string
        })
        .addCase(updateTodo.pending, (state) =>{
            state.loading=true;
            state.error = null;
        })
        .addCase(updateTodo.fulfilled, (state, action)=>{
            state.loading=false;
            const index = state.todos.findIndex(todo => todo._id === action.payload._id);
            if(index !== -1){
                state.todos[index] = action.payload
            }
            state.error = null;
        })
        .addCase(updateTodo.rejected,(state,action)=>{
            state.loading = false;
            state.error = action.payload as string
        })
        .addCase(deleteTodo.pending, (state) =>{
            state.loading=true;
            state.error=null;
        })
        .addCase(deleteTodo.fulfilled, (state,action) =>{
            state.loading = false;
            state.todos = state.todos.filter(todo => todo._id != action.payload);
            state.error = null;
        })
        .addCase(deleteTodo.rejected, (state,action) =>{
            state.loading=false;
            state.error= action.error as string
        })
        

    }
})

export default todoSlice.reducer;