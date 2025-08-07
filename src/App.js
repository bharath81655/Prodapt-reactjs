import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import Header from './components/Header';
import Footer from './components/Footer';
import Dashboard from './components/Dashboard';
import Galary from './components/Galary';
import Contactus from './components/Contactus';
import Signup from './components/Signup'; 
import Login from './components/Login';
function App() { 
  return (
    <div className="App">
      <h1
  style={{
    color: "green",
    fontSize: "36px",
    fontWeight: "bold",
    textAlign: "center",
    textShadow: "2px 2px 4px rgba(0, 0, 0, 0.2)",
    fontFamily: "Arial, sans-serif",
    marginTop: "30px",
    letterSpacing: "2px",
    background: "linear-gradient(to right, #e0ffe0, #ffffff)",
    padding: "10px",
    borderRadius: "8px"
  }}
>
  Explore
</h1>

      <BrowserRouter>
      <Header />
      <Home />
      <Routes>
        <Route path='/Dsashboard' element={<Dashboard />} /> 
        <Route path='/Galary' element={<Galary />} />
        <Route path='/Contactus' element={<Contactus />} />
        <Route path='/Signup' element={<Signup />} />
        <Route path='/Login' element={<Login />} /> 
      </Routes>
      <Footer />
      </BrowserRouter>

    </div>
  );
}

export default App;
