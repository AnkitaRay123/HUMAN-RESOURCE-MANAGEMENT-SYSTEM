import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Prevent copy, cut, and context menu globally unless typing in an editable field
const isEditable = (el) => {
  if (!el) return false;
  const tag = el.tagName.toLowerCase();
  return tag === 'input' || tag === 'textarea' || el.isContentEditable;
};

window.addEventListener('copy', (e) => {
  if (!isEditable(document.activeElement)) {
    e.preventDefault();
  }
});

window.addEventListener('cut', (e) => {
  if (!isEditable(document.activeElement)) {
    e.preventDefault();
  }
});

window.addEventListener('contextmenu', (e) => {
  if (!isEditable(e.target)) {
    e.preventDefault();
  }
});

// Block selection shortcuts (Ctrl+A, Ctrl+C, Ctrl+X) globally except in inputs/textareas
window.addEventListener('keydown', (e) => {
  const isCmdOrCtrl = e.metaKey || e.ctrlKey;
  if (isCmdOrCtrl) {
    const key = e.key.toLowerCase();
    if (key === 'c' || key === 'a' || key === 'x') {
      if (!isEditable(document.activeElement)) {
        e.preventDefault();
      }
    }
  }
});

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
