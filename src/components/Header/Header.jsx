import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import './Header.css';

export default function Header() {
  const { cartItems, isCartOpen, toggleCart, closeCart, removeFromCart, getTotalPrice } = useCart();
  const { user, isLoginOpen, isRegisterMode, register, login, logout, toggleLoginModal, toggleRegisterMode, closeAuthModal } = useAuth();
  
  const [formData, setFormData] = useState({ email: '', password: '', fullName: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setError('');
  };

  const handleRegister = (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password || !formData.fullName) {
      setError('Заполните все поля');
      return;
    }
    if (formData.password.length < 6) {
      setError('Пароль должен быть минимум 6 символов');
      return;
    }
    
    const result = register(formData.email, formData.password, formData.fullName);
    if (result.success) {
      setSuccess(result.message);
      setFormData({ email: '', password: '', fullName: '' });
      setTimeout(() => setSuccess(''), 2000);
    } else {
      setError(result.message);
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      setError('Заполните email и пароль');
      return;
    }
    
    const result = login(formData.email, formData.password);
    if (result.success) {
      setSuccess(result.message);
      setFormData({ email: '', password: '', fullName: '' });
      setTimeout(() => setSuccess(''), 2000);
    } else {
      setError(result.message);
    }
  };

  const handleLogout = () => {
    logout();
    closeAuthModal();
  };

  return (
    <>
      <header className="header">
        <div className="header__logo">Ювелирка</div>
        <nav className="header__nav">
          <ul className="header__nav-list">
            <li><Link to="/">Главная</Link></li>
            <li><Link to="/catalog">Каталог</Link></li>
            <li><Link to="/about">О нас</Link></li>
            <li><Link to="/contacts">Контакты</Link></li>
          </ul>
        </nav>
        <div className="header__actions">
          {user ? (
            <div className="header__user">
              <span className="header__user-name">{user.fullName}</span>
              <button className="header__logout-btn" onClick={handleLogout}>Выйти</button>
            </div>
          ) : (
            <button className="header__login-btn" onClick={toggleLoginModal}>Войти</button>
          )}
          <button className="header__cart-btn" onClick={toggleCart}>
            Корзина {cartItems.length > 0 && <span className="cart-count">{cartItems.length}</span>}
          </button>
        </div>
      </header>

      {/* Auth Modal */}
      {isLoginOpen && (
        <div className="auth-modal">
          <div className="auth-modal__overlay" onClick={closeAuthModal}></div>
          <div className="auth-modal__content">
            <button className="auth-modal__close" onClick={closeAuthModal}>✕</button>
            
            <div className="auth-modal__header">
              <h2>{isRegisterMode ? 'Регистрация' : 'Вход'}</h2>
              <p>{isRegisterMode ? 'Создайте новый аккаунт' : 'Войдите в свой аккаунт'}</p>
            </div>

            {error && <div className="auth-modal__error">{error}</div>}
            {success && <div className="auth-modal__success">✓ {success}</div>}

            <form className="auth-modal__form" onSubmit={isRegisterMode ? handleRegister : handleLogin}>
              {isRegisterMode && (
                <input
                  type="text"
                  name="fullName"
                  placeholder="Ваше имя"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  className="auth-modal__input"
                />
              )}
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleInputChange}
                className="auth-modal__input"
              />
              <input
                type="password"
                name="password"
                placeholder="Пароль"
                value={formData.password}
                onChange={handleInputChange}
                className="auth-modal__input"
              />
              <button type="submit" className="auth-modal__submit">
                {isRegisterMode ? 'Зарегистрироваться' : 'Войти'}
              </button>
            </form>

            <div className="auth-modal__toggle">
              {isRegisterMode ? (
                <>
                  <span>Уже есть аккаунт?</span>
                  <button onClick={toggleRegisterMode} className="auth-modal__toggle-btn">Войти</button>
                </>
              ) : (
                <>
                  <span>Нет аккаунта?</span>
                  <button onClick={toggleRegisterMode} className="auth-modal__toggle-btn">Зарегистрироваться</button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Cart Modal */}
      {isCartOpen && (
        <div className="cart-modal">
          <div className="cart-modal__overlay" onClick={closeCart}></div>
          <div className="cart-modal__content">
            <div className="cart-modal__header">
              <h2>Ваша Корзина</h2>
              <button className="cart-modal__close" onClick={closeCart}>✕</button>
            </div>
            
            {cartItems.length === 0 ? (
              <p className="cart-modal__empty">Корзина пуста</p>
            ) : (
              <>
                <div className="cart-modal__items">
                  {cartItems.map((item, index) => (
                    <div key={index} className="cart-item">
                      <div className="cart-item__info">
                        <h3>{item.name}</h3>
                        <p className="cart-item__price">{item.price}</p>
                        <p className="cart-item__material" title={item.material}>
                          <span style={{display: 'inline-flex', alignItems: 'center', gap: '6px'}}>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 2L15 8L22 9L17 14L18 21L12 18L6 21L7 14L2 9L9 8L12 2Z" stroke="#d4af37" strokeWidth="1" fill="#fff"/></svg>
                            <span style={{fontSize: '12px', color: '#666'}}>{item.material}</span>
                          </span>
                        </p>
                      </div>
                      <button 
                        className="cart-item__remove" 
                        onClick={() => removeFromCart(index)}
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
                <div className="cart-modal__footer">
                  <div className="cart-modal__total">
                    <span>Итого:</span>
                    <strong>{getTotalPrice().toLocaleString('ru-RU')} ₽</strong>
                  </div>
                  <button className="cart-modal__checkout">Оформить заказ</button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}