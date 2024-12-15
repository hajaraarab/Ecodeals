import React from "react";
import { Routes, Route } from 'react-router-dom'; 
import GetStarted from './pages/GetStarted'; 
import Test from './pages/Test'; 

function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<GetStarted />} />
            <Route path="/test" element={<Test />} />
        </Routes>
    );
}

export default AppRoutes; 