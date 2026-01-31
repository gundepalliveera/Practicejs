import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'

console.log('Main.tsx loading...');

// DOM-based error logger for visible diagnostics
window.onerror = function (msg, url, lineNo, columnNo, error) {
    const debugDiv = document.createElement('div');
    debugDiv.style.position = 'fixed';
    debugDiv.style.top = '0';
    debugDiv.style.left = '0';
    debugDiv.style.width = '100%';
    debugDiv.style.height = '100%';
    debugDiv.style.backgroundColor = 'white';
    debugDiv.style.color = 'red';
    debugDiv.style.padding = '20px';
    debugDiv.style.zIndex = '100000';
    debugDiv.style.overflow = 'auto';
    debugDiv.style.fontFamily = 'monospace';
    debugDiv.innerHTML = `
        <h1 style="color: black">PLATFORM BOOT ERROR</h1>
        <p><b>Error:</b> ${msg}</p>
        <p><b>Location:</b> ${url}:${lineNo}:${columnNo}</p>
        <pre>${error?.stack || 'No stack trace available'}</pre>
        <hr/>
        <p style="color: black">Diagnostic Info: ${navigator.userAgent}</p>
    `;
    document.body.appendChild(debugDiv);
    return false;
};

const rootElement = document.getElementById('root');
if (!rootElement) {
    console.error('Failed to find the root element');
} else {
    ReactDOM.createRoot(rootElement).render(
        <React.StrictMode>
            <App />
        </React.StrictMode>,
    )
}
