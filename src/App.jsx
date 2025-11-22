import { BrowserRouter as Router } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import { AppRouter } from './router';

/**
 * App Component
 * 
 * Bu asosiy komponent. U quyidagilarni yapaydi:
 * 1. AuthProvider — foydalanuvchi autentifikatsiyasi uchun context
 * 2. CartProvider — savat uchun context
 * 3. Router — barcha routes AppRouter dan keladi
 * 
 * Bu struktura kod osonlashtirilgan va boshqariladi.
 */
function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router basename="/first-page-/">
          <AppRouter />
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;