import React, { useState } from 'react';
import Navbar from './components/Navbar';
import NewsBoard from './components/NewsBoard';
import './App.css';
import Footer from './components/Footer';

function App() {
  const [category, setCategory] = useState("general");

  return (
    <div className="app-container">
      <Navbar setCategory={setCategory} />
      <NewsBoard category={category} />
      <Footer />
    </div>
  )
}

export default App
