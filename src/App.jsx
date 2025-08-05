import React from 'react'
import './App.css'
import BlogWebsite from './components/BlogWebsite'
import { BrowserRouter } from 'react-router-dom'
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {


  return (
    <BrowserRouter>
      <BlogWebsite />
      <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          closeOnClick
          pauseOnHover
          draggable
          theme="light"
        />
    </BrowserRouter>
  )
}

export default App
