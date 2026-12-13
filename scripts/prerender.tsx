import { renderToString } from 'react-dom/server';
import { readFileSync, writeFileSync } from 'fs';
import App from '../src/App.tsx';
const html = renderToString(<App />);
const path = 'dist/chapter15/index.html';
let page = readFileSync(path, 'utf8');
page = page.replace('<div id="root">', `<div id="root">${html}`);
writeFileSync(path, page);
console.log('prerendered', html.length);
