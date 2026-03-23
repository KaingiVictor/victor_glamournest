import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import NavbarComponent from './components/NavbarComponent';
import GetProductsComponent from './components/GetProductsComponent';
import AddProductComponent from './components/AddProductComponent';
import MakePaymentComponent from './components/MakePaymentComponent';
import SignInComponent from './components/SignInComponent';
import SignUpComponent from './components/SignUpComponent';
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.min.js";

function App() {
  return (
    <BrowserRouter>
    <div className="container-fluid">
    <div className="App">
      <header className="App-header">
      <h1>GlamourNest</h1>
      </header>
      <Routes>
        <Route path="/navbar" element= {<NavbarComponent />} />
        <Route path="/" element= {<GetProductsComponent />} />
        <Route path="/addproduct" element= {<AddProductComponent />} />
        <Route path="/getproducts" element= {<GetProductsComponent />} />
        <Route path="/makepayment" element= {<MakePaymentComponent />} />
        <Route path="/signin" element= {<SignInComponent />} />
        <Route path="/signup" element= {<SignUpComponent />} />
      </Routes>
    </div>
    </div>
    </BrowserRouter>
  );
}

export default App;
