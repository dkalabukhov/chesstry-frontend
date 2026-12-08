import { Provider } from 'react-redux';
import type { ReactNode } from 'react';

import { store } from '../store';

type AppProviderProps = {
  children: ReactNode;
};

export function AppProvider({ children }: AppProviderProps) {
  return <Provider store={store}>{children}</Provider>;
}
