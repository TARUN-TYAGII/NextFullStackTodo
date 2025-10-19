import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';

// Todo ka interface - yeh define karta hai ki todo object mein kya kya hoga
export interface Todo {
  _id: string;
  name: string;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
}

// Initial state - Redux store ka starting state
interface TodoState {
  todos: Todo[];
  loading: boolean;
  error: string | null;
  editingTodoId: string | null; // Currently editing todo ka ID
}

const initialState: TodoState = {
  todos: [],
  loading: false,
  error: null,
  editingTodoId: null,
};

// Async Thunk Actions - yeh API calls handle karte hain

// 1. Fetch Todos - saare todos ko API se fetch karta hai
export const fetchTodos = createAsyncThunk(
  'todos/fetchTodos',
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch('/api/todos');
      if (!response.ok) {
        throw new Error('Failed to fetch todos');
      }
      const data = await response.json();
      return data.data; // API response se data array return karta hai
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Unknown error');
    }
  }
);

// 2. Add Todo - naya todo create karta hai
export const addTodo = createAsyncThunk(
  'todos/addTodo',
  async (todoData: { name: string }, { rejectWithValue }) => {
    try {
      const response = await fetch('/api/todos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: todoData.name, completed: false }),
      });
      
      if (!response.ok) {
        throw new Error('Failed to add todo');
      }
      
      const data = await response.json();
      return data.data; // naya created todo return karta hai
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Unknown error');
    }
  }
);

// 3. Delete Todo - todo ko delete karta hai
export const deleteTodo = createAsyncThunk(
  'todos/deleteTodo',
  async (todoId: string, { rejectWithValue }) => {
    try {
      const response = await fetch(`/api/todos/${todoId}`, {
        method: 'DELETE',
      });
      
      if (!response.ok) {
        throw new Error('Failed to delete todo');
      }
      
      return todoId; // deleted todo ka ID return karta hai
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Unknown error');
    }
  }
);

// 4. Update Todo - existing todo ko update karta hai
export const updateTodo = createAsyncThunk(
  'todos/updateTodo',
  async ({ id, updates }: { id: string; updates: Partial<Todo> }, { rejectWithValue }) => {
    try {
      const response = await fetch(`/api/todos/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates),
      });
      
      if (!response.ok) {
        throw new Error('Failed to update todo');
      }
      
      const data = await response.json();
      return data.data; // updated todo return karta hai
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Unknown error');
    }
  }
);

// Todo Slice - yeh hamara main slice hai jo state aur actions define karta hai
const todoSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    // Clear error - error ko clear karne ke liye
    clearError: (state) => {
      state.error = null;
    },
    // Set loading - manual loading state set karne ke liye
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    // Start editing - todo edit mode start karne ke liye
    startEditing: (state, action: PayloadAction<string>) => {
      state.editingTodoId = action.payload;
    },
    // Cancel editing - edit mode cancel karne ke liye
    cancelEditing: (state) => {
      state.editingTodoId = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Todos cases
      .addCase(fetchTodos.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTodos.fulfilled, (state, action) => {
        state.loading = false;
        state.todos = action.payload;
        state.error = null;
      })
      .addCase(fetchTodos.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      
      // Add Todo cases
      .addCase(addTodo.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addTodo.fulfilled, (state, action) => {
        state.loading = false;
        state.todos.unshift(action.payload); // naya todo list ke top pe add karta hai
        state.error = null;
      })
      .addCase(addTodo.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      
      // Delete Todo cases
      .addCase(deleteTodo.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteTodo.fulfilled, (state, action) => {
        state.loading = false;
        state.todos = state.todos.filter(todo => todo._id !== action.payload);
        state.error = null;
      })
      .addCase(deleteTodo.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      
      // Update Todo cases
      .addCase(updateTodo.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateTodo.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.todos.findIndex(todo => todo._id === action.payload._id);
        if (index !== -1) {
          state.todos[index] = action.payload;
        }
        state.editingTodoId = null; // Edit mode close kar deta hai
        state.error = null;
      })
      .addCase(updateTodo.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

// Actions export kar rahe hain
export const { clearError, setLoading, startEditing, cancelEditing } = todoSlice.actions;

// Reducer export kar rahe hain
export default todoSlice.reducer;
