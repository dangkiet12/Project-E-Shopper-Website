import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter,Routes,Route } from 'react-router-dom';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import Register from './components/member/Register';
// import 'bootstrap/dist/css/bootstrap.min.css';
import Login from './components/member/Login';
import Update from './components/member/Update';
import Blog from './components/Blog/Blog';
import Blogdetail from './components/Blog/Blogdetail';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
    <App>
      <Routes>
        <Route index path='/register' element={<Register />} />
        <Route index path='/login' element={<Login />} />
        <Route index path='/update' element={<Update />} />
        <Route index path='/blog' element={<Blog />} />
        <Route path="/blog/detail/:id" element={<Blogdetail />} />

      </Routes>
    </App>
    </BrowserRouter>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
