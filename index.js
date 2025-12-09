import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
// import App from './App';
import Home from './components/home';
import MyNavbar from './components/navbar';
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('sandy'));
root.render(
  <React.StrictMode>
    {/* <App /> */}
    <Home />
    <MyNavbar />
  </React.StrictMode>
);


reportWebVitals();
