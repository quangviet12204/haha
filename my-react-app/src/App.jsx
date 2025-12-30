import { BrowserRouter, Routes, Route } from "react-router-dom";
import React from "react";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import HomePage from "./pages/HomePage";
import ProductPage from "./pages/ProductPage";
import ProductDetail from "./pages/ProductDetail";
import AboutMe from "./pages/AboutMe";
import Policy from "./components/Policy/Policy";
import Snow from "./components/Effects/Snow";


import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

function App() {
  return (
    <div className="App">
    
      <BrowserRouter>
        <Header />
        <br/><br/><br/>
        <Snow />
        

        <main className="content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/home" element={<HomePage />} />
            <Route path="/product" element={<ProductPage />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/aboutme" element={<AboutMe />} />
            <Route path="/policy" element={<Policy />} />

          
          
          </Routes>
        </main>
      


        <Footer />
      </BrowserRouter>

    </div>
  );
}

export default App;
