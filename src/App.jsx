import { BrowserRouter, Routes, Route } from 'react-router';
import { AuthProvider } from './context/AuthContext';
import { ProductsProvider } from './context/ProductContext';
import ProtectedRoute from './ProtectedRoute';
import Navbar from './components/Navbar';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProfilePage from './pages/ProfilePage';
import ProductsPage from './pages/ProductsPage';
import ProductsFormPage from './pages/ProductsFormPage';
import NotFound from './pages/NotFound';
import AllProductPage from './pages/AllProductPage';
import Cart from './components/Cart';
import SalesPage from './pages/SalesPage';
import OrdersPage from './pages/OrdersPage';
import CodesPage from './pages/CodesPage';
import PrivacyPage from './pages/PrivacyPage';
import Footer from './components/Footer';
import { OrdersProvider } from './context/OrderContext';
import IdValidator from './context/idValidator';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  return (
    <AuthProvider>
      <ProductsProvider>
        <OrdersProvider>
        <BrowserRouter>
          <main className='container mx-auto px-10 min-h-screen flex flex-col'>
            <Navbar/>
            <ToastContainer
              position='top-right'
              autoClose={3000}
              limit={3}
              hideProgressBar={false}
              theme='light'
            />
            <div className='flex-1 pb-10'>
            <Routes>
              <Route path='/' element={<AllProductPage/>}/>
              <Route path='/login' element={<LoginPage/>}/>
              <Route path='/register' element={<RegisterPage/>}/>
              <Route path='/getallproducts' element={<AllProductPage/>}/>
              <Route path='/privacidad' element={<PrivacyPage/>}/>

              <Route element={<ProtectedRoute/>}>
                <Route path='/profile' element={<ProfilePage/>}/>
                <Route path='/products' element={<ProductsPage/>}/>
                <Route path='/add-product' element={<ProductsFormPage/>}/>
                <Route path='/products/:id' element={
                  <IdValidator>
                    <ProductsFormPage/>
                  </IdValidator>
                }/>
                <Route path='/products/:id/codes' element={
                  <IdValidator>
                    <CodesPage/>
                  </IdValidator>
                }/>
                <Route path='/cart' element={<Cart/>}/>
                <Route path='/sale' element={<SalesPage/>}/>
                <Route path='/orders' element={<OrdersPage/>}/>
              </Route>
              <Route path='*' element={<NotFound/>}/>
            </Routes>
            </div>
            <Footer/>
          </main>
        </BrowserRouter>
        </OrdersProvider>
      </ProductsProvider>
    </AuthProvider>
  )
}

export default App
