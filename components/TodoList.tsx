import React, { useState } from "react";
import { Todo } from "@/app/store/slices/todoSlice";

interface TodoListProps {
  todos: Todo[];
  handleRemove: (text: string) => void;
  loading?: boolean;
  editingTodoId: string | null;
  handleEdit: (id: string) => void;
  handleCancelEdit: () => void;
  handleSaveEdit: (id: string, newName: string) => void;
}

const TodoList = ({ 
  todos, 
  handleRemove, 
  loading = false, 
  editingTodoId, 
  handleEdit, 
  handleCancelEdit, 
  handleSaveEdit 
}: TodoListProps) => {
  const [editText, setEditText] = useState<string>("");

  // Edit functions
  const startEdit = (todo: Todo) => {
    setEditText(todo.name);
    handleEdit(todo._id);
  };

  const cancelEdit = () => {
    setEditText("");
    handleCancelEdit();
  };

  const saveEdit = (id: string) => {
    if (editText.trim()) {
      handleSaveEdit(id, editText);
      setEditText("");
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>, id: string) => {
    if (e.key === "Enter") {
      saveEdit(id);
    } else if (e.key === "Escape") {
      cancelEdit();
    }
  };

  // Loading state display
  if (loading && todos?.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-12 text-center">
        <div className="mx-auto w-16 h-16 rounded-full bg-gradient-to-br from-indigo-100 to-indigo-200 flex items-center justify-center mb-5">
          <svg className="w-8 h-8 text-indigo-500 animate-spin" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-gray-700 mb-1">Loading todos...</h3>
        <p className="text-gray-500 text-sm">Please wait while we fetch your tasks</p>
      </div>
    );
  }

  if (todos?.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-12 text-center">
        <div className="mx-auto w-16 h-16 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center mb-5">
          <svg
            className="w-8 h-8 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2"
            />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-gray-700 mb-1">No tasks yet</h3>
        <p className="text-gray-500 text-sm">
          Start by adding your first todo above!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {todos.map((todo: Todo, index: number) => (
        <div
          key={todo._id}
          className="bg-white border border-gray-100 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 p-5 group flex items-start justify-between"
          style={{ animationDelay: `${index * 100}ms` }}
        >
          <div className="flex-1">
            {editingTodoId === todo._id ? (
              // Edit mode - input field
              <div className="space-y-3">
                <input
                  type="text"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  onKeyDown={(e) => handleKeyPress(e, todo._id)}
                  className="w-full px-3 py-2 border border-indigo-300 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 text-gray-800 font-medium"
                  autoFocus
                />
                <div className="flex gap-2">
                  <button
                    onClick={() => saveEdit(todo._id)}
                    className="px-3 py-1 bg-indigo-600 text-white text-sm rounded-lg hover:bg-indigo-700 transition-colors"
                  >
                    Save
                  </button>
                  <button
                    onClick={cancelEdit}
                    className="px-3 py-1 bg-gray-500 text-white text-sm rounded-lg hover:bg-gray-600 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              // Normal mode - display todo
              <>
                <p className="text-gray-800 font-medium leading-relaxed mb-2">
                  {todo.name}
                </p>
                <div className="text-xs text-gray-500 flex gap-4">
                  <span>Added: {new Date(todo.createdAt).toLocaleDateString()}</span>
                  <span>{todo.name.length} characters</span>
                </div>
              </>
            )}
          </div>
          
          {/* Action buttons */}
          <div className="ml-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-200">
            {editingTodoId !== todo._id && (
              <button
                onClick={() => startEdit(todo)}
                className="text-gray-400 hover:text-blue-500 hover:bg-blue-50 p-2 rounded-lg transition-all duration-200"
                title="Edit todo"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                  />
                </svg>
              </button>
            )}
            <button
              onClick={() => handleRemove(todo._id)}
              className="text-gray-400 hover:text-red-500 hover:bg-red-50 p-2 rounded-lg transition-all duration-200"
              title="Delete todo"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                />
              </svg>
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TodoList;
