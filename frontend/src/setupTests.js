import '@testing-library/jest-dom';
import { TextDecoder, TextEncoder } from 'util';

// jest 27's jsdom env lacks web globals that react-router touches at import
// time. Runs before test modules load, so the import below never throws.
if (typeof globalThis.TextEncoder === 'undefined') {
  globalThis.TextEncoder = TextEncoder;
  globalThis.TextDecoder = TextDecoder;
}
