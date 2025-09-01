import './App.css';
import HeaderBar from './components/header/Header';
import ProductList from './components/main/product/productList/ProductList';
import AboutPage from './components/main/about/about';
import {Routes, Route, Link} from 'react-router-dom'
import ProductDetails from './components/main/product/productDetails/ProductDetails';
import './themes/fonts/fonts.css'
import CatalogBar from './components/catalog/Catalog';
import Container from 'react-bootstrap/esm/Container';
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Offcanvas from 'react-bootstrap/Offcanvas';
import Cart from './components/cart/Cart';
import './components/cart/Cart.css'
import Like from './components/like/Like';
import CheckOut from './components/checkout/CheckOut';
import LoginPage from './components/auth/LoginPage';
import PrivateRoute from './components/privateRoutes/PrivateRoute';
import RegisterPage from './components/auth/RegisterPage';
import ProfilePage from './components/profile/Profile';

function NotFound() {
  return (
  <h1>404 Not Found</h1>
  )
}

function App() {
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const isLog = window.location.pathname === '/login'
  const isReg = window.location.pathname === '/register'

  const displayCss = isReg || isLog ? 'none' : ''

  return (
    <div className="App">
      <div className='main-div-header' style={{display: displayCss}}>
        <div className='ad-for-hide-mobile'>
          <a>Тут могла бути ваша реклама!</a>
        </div>
        <HeaderBar />
        
        <div className='header-ad'>
          <Container className='d-flex'>
            <Link className='ad-link' onClick={handleShow}>Каталог</Link>
            <Link className='ad-link'>Акції</Link>
            <Link className='ad-link'>Конфігуратор ПК</Link>
            <Link className='ad-link' to='/about'>Про нас</Link>
            <Link className='ad-link'>Магазини</Link>
            <Link className='ad-link'>Доставка</Link>
            <Link className='ad-link'>Оплата</Link>
            <Link className='ad-link'>Обмін</Link>
            <Link className='ad-link'>Контакти</Link>
          </Container>
        </div>

        <Offcanvas show={show} onHide={handleClose}>
          <Offcanvas.Header closeButton>
            <Offcanvas.Title>Offcanvas</Offcanvas.Title>
          </Offcanvas.Header>
          <Offcanvas.Body>

          </Offcanvas.Body>
        </Offcanvas>

      </div>

      

      <div className="main-container">
        <div style={{display: displayCss}}>
          <CatalogBar />
        </div>
        <Routes>
          <Route path='/about' element={<AboutPage />}/>
          <Route path='/' element={<ProductList />}/>
          <Route path='/product/:id' element={<ProductDetails />}/>
          <Route path='/:categoryname' element={<ProductList />}/>
          <Route path='*' element={<NotFound />}/>
          <Route path='/cart' element={<Cart />} />
          <Route path='/like' element={<Like />} />
          <Route path='/register' element={<RegisterPage />}/>
          <Route path='/profile' element={<ProfilePage />}/>
          <Route path='/checkout' element={
            <PrivateRoute>
              <CheckOut />
            </PrivateRoute>} />
          <Route path='/login' element={<LoginPage />} />
        </Routes>
      </div>
    </div>
  );
}


export default App;