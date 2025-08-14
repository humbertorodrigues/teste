import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import PRDGenerator from "./components/PRDGenerator";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<PRDGenerator />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;