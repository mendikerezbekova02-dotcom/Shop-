import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layouts/Layout';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import ProductDetail from './pages/ProductDetail';
import About from './pages/About';
import Contacts from './pages/Contacts';


export function AppRouter() {
  return (
    <Layout>
      <Routes>
        {/* Bosh sahifa */}
        <Route path="/" element={<Home />} />
        
        {/* Mahsulotlar katalogi */}
        <Route path="/catalog" element={<Catalog />} />
        
        {/* Alohida mahsulot detalları */}
        <Route path="/product/:id" element={<ProductDetail />} />
        
        {/* Biz haqida sahifasi */}
        <Route path="/about" element={<About />} />
        
        {/* Aloqa sahifasi */}
        <Route path="/contacts" element={<Contacts />} />
      </Routes>
    </Layout>
  );
}
