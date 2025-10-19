import { NextRequest, NextResponse } from 'next/server';
import connectDB from '../../lib/mongodb';
import Todo from '../../models/Todo';

export async function GET(req, res) {
  try {
    await connectDB();
    const todos = await Todo.find({}).sort({ createdAt: -1 });
    if(todos.length == 0 ) return NextResponse.json({data: todos, message :" No todo available"})
    return NextResponse.json({ data: todos, message: "All todos" });
  } catch (error) {
    console.error('Error fetching todos:', error);
    return NextResponse.json(
      { error: 'Failed to fetch todos' },
      { status: 500 }
    );
  }
}

export async function POST(req, res) {
  try {
    await connectDB();
    const { name } = await req.json();
    
    if (!name || name.trim() === '') {
      return NextResponse.json(
        { error: 'Todo name is required' },
        { status: 400 }
      );
    }

    const todo = new Todo({ name: name.trim() });
    await todo.save();
    
    return NextResponse.json(
      { data: todo, message: 'Todo created successfully' },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating todo:', error);
    return NextResponse.json(
      { error: 'Failed to create todo' },
      { status: 500 }
    );
  }
}

