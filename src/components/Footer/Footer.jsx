import { Link } from 'react-router-dom';
import '../Footer/Footer.css';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer__content">
                <div className="footer__section footer__about">
                    <div className="footer__logo">Ювелирка</div>
                    <p>Предоставляем высокого качества ювелирные изделия из золота, серебра и платины с драгоценными камнями.</p>
                                        <div className="footer__social">
                                                <a href="#" className="footer__social-icon" title="Телеграм" aria-label="Telegram">
                                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M22 4L2 12l5.5 2L10 20l3-3 8-11z" fill="#fff"/></svg>
                                                </a>
                                                <a href="#" className="footer__social-icon" title="Facebook" aria-label="Facebook">
                                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M22 12a10 10 0 10-11.5 9.9v-7H8v-3h2.5V9.5c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.4h-1.2c-1.2 0-1.6.8-1.6 1.6V12H18l-.5 3h-2v7A10 10 0 0022 12z" fill="#fff"/></svg>
                                                </a>
                                                <a href="#" className="footer__social-icon" title="Instagram" aria-label="Instagram">
                                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="3" width="18" height="18" rx="5" fill="#fff"/></svg>
                                                </a>
                                                <a href="#" className="footer__social-icon" title="YouTube" aria-label="YouTube">
                                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10 15l5-3-5-3v6z" fill="#fff"/><rect x="2" y="5" width="20" height="14" rx="2" stroke="#fff" fill="none"/></svg>
                                                </a>
                                        </div>
                </div>

                <div className="footer__section footer__links">
                    <h3>Быстрые ссылки</h3>
                    <ul>
                        <li><Link to="/">Главная</Link></li>
                        <li><Link to="/catalog">Каталог</Link></li>
                        <li><Link to="/about">О нас</Link></li>
                        <li><Link to="/contacts">Контакты</Link></li>
                    </ul>
                </div>

                <div className="footer__section footer__catalog">
                    <h3>Категории</h3>
                    <ul>
                        <li><a href="#rings">Кольца</a></li>
                        <li><a href="#bracelets">Браслеты</a></li>
                        <li><a href="#earrings">Серьги</a></li>
                        <li><a href="#necklaces">Ожерелья</a></li>
                    </ul>
                </div>

                <div className="footer__section footer__contact">
                    <h3>Контакты</h3>
                    <p className="footer__contact-item">
                        <a href="tel:+79988887766">📞 +7 (998) 888-77-66</a>
                    </p>
                    <p className="footer__contact-item">
                        <a href="mailto:info@yuvelirka.uz">✉️ info@yuvelirka.kg</a>
                    </p>
                    <p className="footer__contact-item">
                        📍 bishkek, ул. Мирабад, 45
                    </p>
                    <p className="footer__hours">
                        Пн-Пт: 9:00-18:00<br/>
                        Сб-Вс: 10:00-17:00
                    </p>
                </div>

                <div className="footer__section footer__newsletter">
                    <h3>Подписаться</h3>
                    <p>Получайте новости о новых товарах и спецпредложениях</p>
                    <form className="footer__newsletter-form" onSubmit={(e) => e.preventDefault()}>
                        <input 
                            type="email" 
                            placeholder="Введите ваш email" 
                            required
                        />
                        <button type="submit" className="footer__newsletter-btn">Подписаться</button>
                    </form>
                </div>
            </div>

            <div className="footer__bottom">
                <div className="container">
                    <div className="footer__info">
                        <p>&copy; 2025 Ювелирка. Все права защищены.</p>
                        <div className="footer__policies">
                            <a href="#privacy">Политика конфиденциальности</a>
                            <a href="#terms">Условия использования</a>
                            <a href="#returns">Политика возврата</a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}