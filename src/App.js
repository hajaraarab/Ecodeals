import React from "react";
import { BrowserRouter as Router } from 'react-router-dom'; 
import AppRouter from './Routes'; 
import './styles/index.scss'; 

function App() {
  return (
     <Router>
      <div>
        <AppRouter />
      </div>
     </Router>
  ); 
}

export default App; 