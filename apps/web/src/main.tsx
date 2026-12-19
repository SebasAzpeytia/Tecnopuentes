import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/tokens.css';

// Polyfill React.use para librerías que asumen React 19 (e.g. react-chessboard)
if (typeof (React as any).use !== 'function') {
  (React as any).use = function <T>(promiseOrContext: any): T {
    if (promiseOrContext && (promiseOrContext.$$typeof === Symbol.for('react.context') || promiseOrContext._context)) {
      return (React as any).useContext(promiseOrContext);
    }
    return (React as any).useContext(promiseOrContext);
  };
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
