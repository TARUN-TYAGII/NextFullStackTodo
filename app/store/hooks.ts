import { useDispatch, useSelector, TypedUseSelectorHook } from 'react-redux';
import type { RootState, AppDispatch } from './store';

// Typed hooks - yeh TypeScript ke liye proper typing provide karte hain
// useAppDispatch - dispatch function ke liye typed hook
export const useAppDispatch = () => useDispatch<AppDispatch>();

// useAppSelector - selector ke liye typed hook
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
