import type { ReactElement } from 'react';
import { render } from '@testing-library/react-native';
import { OtbonProvider } from '../src';

export const renderOb = (ui: ReactElement) => render(<OtbonProvider mode="light">{ui}</OtbonProvider>);
