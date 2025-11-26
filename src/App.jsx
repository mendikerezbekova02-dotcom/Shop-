import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import { AppRouter } from './router';

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <AppRouter />
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
