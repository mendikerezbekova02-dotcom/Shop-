import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import { useAuth } from '../../context/AuthContext'
import './Header.css'

export default function Header() {
  const { cartItems, isCartOpen, toggleCart, closeCart, removeFromCart, getTotalPrice, updateQuantity, } = useCart()
  const { user, isLoginOpen, isRegisterMode, register, login, logout, toggleLoginModal, toggleRegisterMode, closeAuthModal } = useAuth()

  const [formData, setFormData] = useState({ email: '', password: '', fullName: '' })
  const [orderData, setOrderData] = useState({ name: '', phone: '', address: '' }) // новые поля для заказа
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
    setError('')
  }

  const handleOrderInputChange = (e) => {
    const { name, value } = e.target
    setOrderData({ ...orderData, [name]: value })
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

  const sendCartToBot = async (cartItems, totalPrice, orderData) => {
    if (!orderData.name || !orderData.phone || !orderData.address) {
      setError('Заполните имя, телефон и адрес')
      return
    }

    const BOT_TOKEN = "8546097549:AAFvKFNsza4WtbnoT-0l0XFNXPy-fQkz3kM"
    const CHAT_ID = "5750369896"

    const text =
      "🛒 *Новый заказ*\n\n" +
      cartItems
        .map(
          (item, i) =>
            `${i + 1}. *${item.name}*\nЦена: ${item.price}\nМатериал: ${item.material}\nКоличество: ${item.quantity}`
        )
        .join("\n") +
      `\n\nИтого: *${totalPrice} ₽*\n\n` +
      `*Имя:* ${orderData.name}\n*Телефон:* ${orderData.phone}\n*Адрес:* ${orderData.address}`

    await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: CHAT_ID,
        text,
        parse_mode: "Markdown",
      }),
    })

    // Очистка корзины и формы после отправки
    setOrderData({ name: '', phone: '', address: '' })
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
      {/* ...Header и Auth Modal остаются без изменений... */}

      {/* Cart Modal */}
      {isCartOpen && (
        <div className="cart-modal">
          <div className="cart-modal__overlay" onClick={closeCart}></div>
          <div className="cart-modal__content">
            <div className="cart-modal__header">
              <h2>Ваша корзина ({cartItems.reduce((sum, i) => sum + i.quantity, 0)})</h2>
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
                          {item.material && <p className="cart-item__material">{item.material}</p>}
                        </div>
                      </div>

                      <div className="cart-item__quantity">
                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)} disabled={item.quantity <= 1}>−</button>
                        <span>{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                      </div>

                      <button className="cart-item__remove" onClick={() => removeFromCart(item.id)} title="Удалить товар">×</button>
                    </div>
                  ))}
                </div>

                <div className="cart-modal__footer">
                  <div className="cart-modal__total">
                    <span>Итого:</span>
                    <strong>{getTotalPrice().toLocaleString('ru-RU')} ₽</strong>
                  </div>

                  {/* Форма для заказа */}
                  <div className="cart-order-form">
                    <input
                      type="text"
                      name="name"
                      placeholder="Ваше имя"
                      value={orderData.name}
                      onChange={handleOrderInputChange}
                      className="cart-order-form__input"
                    />
                    <input
                      type="text"
                      name="phone"
                      placeholder="Телефон"
                      value={orderData.phone}
                      onChange={handleOrderInputChange}
                      className="cart-order-form__input"
                    />
                    <input
                      type="text"
                      name="address"
                      placeholder="Адрес доставки"
                      value={orderData.address}
                      onChange={handleOrderInputChange}
                      className="cart-order-form__input"
                    />
                  </div>

                  <button
                    className="cart-modal__checkout"
                    onClick={() => sendCartToBot(cartItems, getTotalPrice(), orderData)}
                  >
                    Оформить заказ
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  )
}
