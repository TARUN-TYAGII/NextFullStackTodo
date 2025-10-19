"use client";

import React, { useEffect, useState } from "react";
import TodoList from "./TodoList";
import { useAppDispatch, useAppSelector } from "@/app/store/hooks";
import { addTodo, fetchTodos, deleteTodo, updateTodo, startEditing, cancelEditing } from "@/app/store/slices/todoSlice";

const AddingTodo = () => {
  const [text, setText] = useState<string>("");
  
  // Redux state aur dispatch hooks
  const dispatch = useAppDispatch();
  const { todos, loading, error, editingTodoId } = useAppSelector((state) => state.todos);

  // Component mount hone pe todos fetch karta hai
  useEffect(() => {
    dispatch(fetchTodos());
  }, [dispatch]);

  const handleClick = async () => {
    if (text.trim()) {
      try {
        await dispatch(addTodo({ name: text })).unwrap();
        setText(""); // Success ke baad input clear kar deta hai
      } catch (err) {
        console.log("Error in adding todo ", err);
      }
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleClick();
    }
  };

  const handleRemove = async (id: string) => {
    try {
      await dispatch(deleteTodo(id)).unwrap();
    } catch (err) {
      console.log("error in deleting todo ", err);
      alert("Error deleting todo");
    }
  };

  // Edit todo functions
  const handleEdit = (id: string) => {
    dispatch(startEditing(id));
  };

  const handleCancelEdit = () => {
    dispatch(cancelEditing());
  };

  const handleSaveEdit = async (id: string, newName: string) => {
    if (newName.trim()) {
      try {
        await dispatch(updateTodo({ id, updates: { name: newName.trim() } })).unwrap();
      } catch (err) {
        console.log("error in updating todo ", err);
        alert("Error updating todo");
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 py-12 px-6">
      <div className="max-w-3xl mx-auto space-y-10">
        {/* Add Todo */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 transition-transform hover:-translate-y-1 hover:shadow-xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center shadow-md">
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                />
              </svg>
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-gray-800">Add New Todo</h2>
              <p className="text-sm text-gray-500 mt-1">
                Keep track of your daily tasks
              </p>
            </div>
          </div>

          <textarea
            onChange={(e) => setText(e.target.value)}
            value={text}
            onKeyPress={handleKeyPress}
            placeholder="Type your task here..."
            rows={4}
            className="w-full resize-none rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 p-4 text-gray-700 placeholder-gray-400 transition-all"
          />
          <div className="flex items-center justify-between mt-5">
            <span className="text-xs text-gray-500">
              Press <kbd>Enter</kbd> to add
            </span>
            <button
              type="submit"
              onClick={handleClick}
              disabled={!text.trim() || loading}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-sm font-medium transition-all duration-200 ${
                text.trim() && !loading
                  ? "bg-indigo-600 hover:bg-indigo-700 shadow-md hover:shadow-lg"
                  : "bg-gray-300 cursor-not-allowed"
              }`}
            >
              {loading ? (
                <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              ) : (
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                  />
                </svg>
              )}
              {loading ? "Adding..." : "Add Task"}
            </button>
          </div>
        </div>

        {/* Error Display */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-red-700 text-sm font-medium">Error: {error}</p>
            </div>
          </div>
        )}

        {/* Todo List */}
        <TodoList 
          todos={todos} 
          handleRemove={handleRemove} 
          loading={loading}
          editingTodoId={editingTodoId}
          handleEdit={handleEdit}
          handleCancelEdit={handleCancelEdit}
          handleSaveEdit={handleSaveEdit}
        />
      </div>
    </div>
  );
};

export default AddingTodo;
