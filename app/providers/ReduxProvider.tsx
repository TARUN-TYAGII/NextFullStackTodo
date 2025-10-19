"use client";

import { Provider } from 'react-redux';
import { store } from '../store/store';

// Redux Provider component - yeh Redux store ko saare components ke liye available banata hai
interface ReduxProviderProps {
  children: React.ReactNode;
}

export default function ReduxProvider({ children }: ReduxProviderProps) {
  return (
    <Provider store={store}>
      {children}
    </Provider>
  );
}
