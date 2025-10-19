import { NextRequest, NextResponse } from 'next/server';
import connectToDB from '../../../lib/mongodb'
import Todo from '../../../models/Todo';

export async function GET(req, { params }) {
  try {
  const {id} = await params
    await connectToDB();
    const todo = await Todo.findById(id);
    
    if (!todo) {
      return NextResponse.json(
        { error: 'Todo not found' },
        { status: 404 }
      );
    }
    return NextResponse.json({ data: todo, message: "Todo found" });
  } catch (error) {
    console.error('Error fetching todo:', error);
    return NextResponse.json(
      { error: 'Failed to fetch todo' },
      { status: 500 }
    );
  }
}

export async function PUT(req, { params }) {
  try {
    const {id} = await params
    await connectToDB();
    const { name, completed } = await req.json();
    
    const updateData = {};
    if (name !== undefined) updateData.name = name.trim();
    if (completed !== undefined) updateData.completed = completed;
    
    const todo = await Todo.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    );
    
    if (!todo) {
      return NextResponse.json(
        { error: 'Todo not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json(
      { data: todo, message: 'Todo updated successfully' }
    );
  } catch (error) {
    console.error('Error updating todo:', error);
    return NextResponse.json(
      { error: 'Failed to update todo' },
      { status: 500 }
    );
  }
}

export async function DELETE(req, { params }) {
  try {
  const {id} = await params
    await connectToDB();
    const todo = await Todo.findByIdAndDelete(id);
    if (!todo) {
      return NextResponse.json(
        { error: 'Todo not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json(
      { message: 'Todo deleted successfully' }
    );
  } catch (error) {
    console.error('Error deleting todo:', error);
    return NextResponse.json(
      { error: 'Failed to delete todo' },
      { status: 500 }
    );
  }
}
