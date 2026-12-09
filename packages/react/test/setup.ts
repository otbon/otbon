import { afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';

afterEach(() => cleanup());

// jsdom에는 Web Animations API가 없다(SelectionIndicator가 쓴다)
if (!Element.prototype.getAnimations) Element.prototype.getAnimations = () => [];
