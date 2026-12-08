import { mount } from 'svelte';
import './app.css';
import App from './App.svelte';
import { startSquircles } from './squircle.js';
const app = mount(App, { target: document.getElementById('app') });
startSquircles();
export default app;
