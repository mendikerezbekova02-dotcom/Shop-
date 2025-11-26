import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import { useAuth } from '../../context/AuthContext'
import './Header.css'

export default function Header() {
  const { cartItems, isCartOpen, toggleCart, closeCart, removeFromCart, getTotalPrice, updateQuantity, } = useCart()
  const { user, isLoginOpen, isRegisterMode, register, login, logout, toggleLoginModal, toggleRegisterMode, closeAuthModal } = useAuth()

  const [formData, setFormData] = useState({ email: '', password: '', fullName: '' })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
    setError('')
  }

  const handleRegister = (e) => {
    e.preventDefault()
    if (!formData.email || !formData.password || !formData.fullName) {
      setError('Заполните все поля')
      return
    }
    if (formData.password.length < 6) {
      setError('Пароль должен быть минимум 6 символов')
      return
    }

    const result = register(formData.email, formData.password, formData.fullName)
    if (result.success) {
      setSuccess(result.message)
      setFormData({ email: '', password: '', fullName: '' })
      setTimeout(() => setSuccess(''), 2000)
    } else {
      setError(result.message)
    }
  }

  const handleLogin = (e) => {
    e.preventDefault()
    if (!formData.email || !formData.password) {
      setError('Заполните email и пароль')
      return
    }

    const result = login(formData.email, formData.password)
    if (result.success) {
      setSuccess(result.message)
      setFormData({ email: '', password: '', fullName: '' })
      setTimeout(() => setSuccess(''), 2000)
    } else {
      setError(result.message)
    }
  }
  const sendCartToBot = async (cartItems, totalPrice) => {
    const BOT_TOKEN = "8546097549:AAFvKFNsza4WtbnoT-0l0XFNXPy-fQkz3kM"
    const CHAT_ID = "5750369896"

    const text =
      "🛒 *Новый заказ*\n\n" +
      cartItems
        .map(
          (item, i) =>
            `${i + 1}. *${item.name}*\nЦена: ${item.price}\nМатериал: ${item.material}\n`
        )
        .join("\n") +
      `\n\nИтого: *${totalPrice} ₽*`

    await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: CHAT_ID,
        text,
        parse_mode: "Markdown",
      }),
    })
  }

  const getNoun = (number, one, few, many) => {
    const n = Math.abs(number) % 100
    const n1 = n % 10
    if (n > 10 && n < 20) return many
    if (n1 > 1 && n1 < 5) return few
    if (n1 === 1) return one
    return many
  }

  const handleLogout = () => {
    logout()
    closeAuthModal()
  }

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
              <div className="cart-modal__title">
                <h2>Ваша корзина</h2>
                {/* Красивый счётчик товаров */}
                <div className="cart-modal__counter">
                  <span className="cart-modal__counter-icon">Cart</span>
                  <span className="cart-modal__counter-number">{cartItems.length}</span>
                </div>
              </div>
              <button className="cart-modal__close" onClick={closeCart}>×</button>
            </div>

            {isCartOpen && (
              <div className="cart-modal">
                <div className="cart-modal__overlay" onClick={closeCart}></div>
                <div className="cart-modal__content">
                  <div className="cart-modal__header">
                    <h2>Ваша корзина ({cartItems.reduce((sum, item) => sum + item.quantity, 0)})</h2>
                    <button className="cart-modal__close" onClick={closeCart}>×</button>
                  </div>

                  {cartItems.length === 0 ? (
                    <p className="cart-modal__empty">Корзина пуста</p>
                  ) : (
                    <>
                      <div className="cart-modal__items">
                        {cartItems.map((item) => (
                          <div key={item.id} className="cart-item-container">
                            <div className='cart-item'>

                            <div className="cart-item__image">
                              {item.image && <img src={item.image} alt={item.name} />}
                            </div>

                            <div className="cart-item__info">
                              <h3>{item.name}</h3>
                              <p className="cart-item__price">{item.price}</p>
                              {item.material && (
                                <p className="cart-item__material">
                                  <svg width="12" height="12" viewBox="0 0 24 24" fill="#d4af37">
                                    <path d="M12 2L15 8L22 9L17 14L18 21L12 18L6 21L7 14L2 9L9 8L12 2Z" />
                                  </svg>
                                  {item.material}
                                </p>
                              )}
                            </div>

                            </div>
                            {/* Счётчик количества */}
                            <div className="cart-item__quantity">
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                disabled={item.quantity <= 1}
                              >
                                −
                              </button>
                              <span>{item.quantity}</span>
                              <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                                +
                              </button>
                            </div>

                            {/* Итоговая цена за позицию */}
                            {/* <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
                            <span>{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button> */}

                            <button
                              className="cart-item__remove"
                              onClick={() => removeFromCart(item.id)}
                              title="Удалить товар"
                            >
                              ×
                            </button>
                          </div>
                        ))}
                      </div>

                      <div className="cart-modal__footer">
                        <div className="cart-modal__total">
                          <span>Итого:</span>
                          <strong>{getTotalPrice().toLocaleString('ru-RU')} ₽</strong>
                        </div>
                        <div className="cart-modal__items-count">
                          {cartItems.reduce((sum, i) => sum + i.quantity, 0)} {getNoun(
                            cartItems.reduce((sum, i) => sum + i.quantity, 0),
                            'товар', 'товара', 'товаров'
                          )}

                        </div>
                        <button
                          className="cart-modal__checkout"
                          onClick={() => sendCartToBot(cartItems, getTotalPrice())}
                        >
                          Оформить заказ
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}