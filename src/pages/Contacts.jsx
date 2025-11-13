import { useState } from 'react';
import '../style/Contacts.css';

function Contacts() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setFormData({
      name: '',
      email: '',
      phone: '',
      message: ''
    });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="contacts">
      {/* Hero Section */}
      <section className="contacts-hero">
        <div className="contacts-hero__content">
          <h1>КОНТАКТЫ</h1>
          <p className="contacts-hero__subtitle">Мы всегда рады помочь вам</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="contacts-content">
        <div className="container">
          <div className="contacts-grid">
            {/* Contact Info */}
            <div className="contact-info">
              <h2>Свяжитесь с нами</h2>
              
              <div className="contact-item">
                <div className="contact-item__icon" aria-hidden>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6.6 10.8a15.05 15.05 0 006.6 6.6l2.2-2.2a1 1 0 011.1-.2c1.2.5 2.5.8 3.9.8a1 1 0 011 1v3.4a1 1 0 01-1 1C9.7 21.6 2.4 14.3 2.4 4a1 1 0 011-1H6a1 1 0 011 1c0 1.4.3 2.7.8 3.9a1 1 0 01-.2 1.1L6.6 10.8z" fill="#d4af37"/></svg>
                </div>
                <div className="contact-item__content">
                  <h3>Телефон</h3>
                  <p><a href="tel:+79988887766">+7 (998) 888-77-66</a></p>
                  <p><a href="tel:+79988887767">+7 (998) 888-77-67</a></p>
                  <p className="contact-item__info">Пн-Пт: 9:00-18:00, Сб-Вс: 10:00-17:00</p>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-item__icon" aria-hidden>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="5" width="20" height="14" rx="2" fill="#d4af37"/></svg>
                </div>
                <div className="contact-item__content">
                  <h3>Email</h3>
                  <p><a href="mailto:info@yuvelirka.uz">info@yuvelirka.uz</a></p>
                  <p><a href="mailto:support@yuvelirka.uz">support@yuvelirka.uz</a></p>
                  <p className="contact-item__info">Ответим за 2 часа</p>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-item__icon" aria-hidden>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 2C8 2 5 5 5 9c0 7 7 13 7 13s7-6 7-13c0-4-3-7-7-7zm0 9.5A2.5 2.5 0 1112 6a2.5 2.5 0 010 5.5z" fill="#d4af37"/></svg>
                </div>
                <div className="contact-item__content">
                  <h3>Адрес</h3>
                  <p>Ташкент, ул. Мирабад, дом 45</p>
                  <p>Торговый центр "Сатро", 2-й этаж</p>
                  <p className="contact-item__info">Местонахождение магазина на карте</p>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-item__icon" aria-hidden>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="9" fill="#d4af37"/><path d="M12 7v6l4 2" fill="#fff"/></svg>
                </div>
                <div className="contact-item__content">
                  <h3>Время работы</h3>
                  <p>Пн - Пт: 09:00 - 18:00</p>
                  <p>Сб: 10:00 - 17:00</p>
                  <p>Вс: 11:00 - 16:00</p>
                </div>
              </div>

              {/* Social Media */}
              <div className="social-links">
                <h3>Следите за нами</h3>
                <div className="social-icons">
                  <a href="#" className="social-icon">📱 Телеграм</a>
                  <a href="#" className="social-icon">📘 Facebook</a>
                  <a href="#" className="social-icon">📷 Instagram</a>
                  <a href="#" className="social-icon">🎥 YouTube</a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="contact-form-wrapper">
              <form className="contact-form" onSubmit={handleSubmit}>
                <h2>Отправить сообщение</h2>
                
                {submitted && (
                  <div className="form-success">
                    ✅ Спасибо! Ваше сообщение отправлено. Мы свяжемся с вами в ближайшее время.
                  </div>
                )}

                <div className="form-group">
                  <label htmlFor="name">Ваше имя *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Введите ваше имя"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Введите ваш email"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Телефон</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+7 (___) ___-__-__"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message">Сообщение *</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Напишите ваше сообщение здесь..."
                    rows="5"
                    required
                  ></textarea>
                </div>

                <button type="submit" className="form-submit">Отправить</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="map-section">
        <h2>Найдите нас на карте</h2>
        <div className="map-container">
          <iframe
            width="100%"
            height="400"
            style={{ borderRadius: '12px' }}
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.1234567890!2d69.2401!3d41.2995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDHCsDE3JzU3LjAiTiA2OcKwMTQnMjQuMiJF!5e0!3m2!1sen!2sus!4v1234567890123"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section">
        <div className="container">
          <h2>Часто задаваемые вопросы</h2>
          <div className="faq-grid">
            <div className="faq-item">
              <h3>❓ Как сделать заказ?</h3>
              <p>Выберите товар в каталоге, добавьте его в корзину и оформите заказ через наш сайт или позвоните нам.</p>
            </div>
            <div className="faq-item">
              <h3>🚚 Какая стоимость доставки?</h3>
              <p>Доставка по Ташкенту бесплатна при заказе от 100 000 сўм. По регионам - от 50 000 сўм.</p>
            </div>
            <div className="faq-item">
              <h3>🛡️ Есть ли гарантия?</h3>
              <p>Да! Все наши изделия имеют пожизненную гарантию на качество материалов и изготовления.</p>
            </div>
            <div className="faq-item">
              <h3>💳 Какие способы оплаты?</h3>
              <p>Мы принимаем оплату картами, переводы, наличные и installment планы.</p>
            </div>
            <div className="faq-item">
              <h3>⏱️ Сроки изготовления?</h3>
              <p>Стандартные изделия доступны сразу. Индивидуальные заказы - от 7 до 14 дней.</p>
            </div>
            <div className="faq-item">
              <h3>🔄 Как вернуть товар?</h3>
              <p>Вы можете вернуть товар в течение 14 дней в идеальном состоянии. Мы вернем деньги или заменим товар.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contacts
