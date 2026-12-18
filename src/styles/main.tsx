import React from 'react';
import ReactDOM from 'react-dom/client';
import StudioApp from '../studio/studioapp';
// @ts-ignore CSS side-effect imports are resolved by the bundler.
import './tokens.css';
// @ts-ignore CSS side-effect imports are resolved by the bundler.
import './chrome-tokens.css';
// @ts-ignore CSS side-effect imports are resolved by the bundler.
import './base.css';
// @ts-ignore CSS side-effect imports are resolved by the bundler.
import './chrome.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <StudioApp />
  </React.StrictMode>
);
