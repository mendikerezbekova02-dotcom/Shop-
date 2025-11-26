import '../style/About.css';
import aboutImage from '../assets/img1.png';
import { Link } from 'react-router-dom'

function About() {
  return (
    <div className="about">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="about-hero__content">
          <h1>О КОМПАНИИ</h1>
          <p className="about-hero__subtitle">Ювелирка - ваш лучший выбор в мире роскоши</p>
        </div>
      </section>

      {/* About Content */}
      <section className="about-content-section">
        <div className="container">
          <div className="about-grid">
            <div className="about-text">
              <h2>Наша История</h2>
              <p>
                Компания "Ювелирка" была основана в 2015 году с целью предоставить 
                высококачественные ювелирные изделия каждому покупателю. За годы работы 
                мы завоевали доверие тысяч клиентов благодаря нашей честности и качеству.
              </p>
              <p>
                Каждое изделие в нашем каталоге создано с любовью и мастерством. 
                Мы используем только лучшие материалы: золото, серебро, платину и 
                драгоценные камни высочайшего качества.
              </p>
            </div>
            <div className="about-image">
              <div className="about-image__box">
                <img 
                  src={aboutImage} 
                  alt="О компании" 
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <h2>Почему Выбирают Нас</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-card__icon" aria-hidden>
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 2L15 8L22 9L17 14L18 21L12 18L6 21L7 14L2 9L9 8L12 2Z" fill="#d4af37"/></svg>
              </div>
              <h3>Качество</h3>
              <p>Только подлинные драгоценные камни и благородные металлы</p>
            </div>
            <div className="feature-card">
              <div className="feature-card__icon" aria-hidden>
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="7" width="20" height="11" rx="1" fill="#d4af37"/><path d="M4 7V5a2 2 0 012-2h2v4H4z" fill="#fff"/></svg>
              </div>
              <h3>Собственное производство</h3>
              <p>Производим каждое изделие с любовью и вниманием к деталям</p>
            </div>
            <div className="feature-card">
              <div className="feature-card__icon" aria-hidden>
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 7h13v7H3z" fill="#d4af37"/><path d="M16 10h4l1 3v3h-5v-6z" fill="#fff"/></svg>
              </div>
              <h3>Быстрая доставка</h3>
              <p>Доставляем заказы по всей России за 2-3 дня</p>
            </div>
            <div className="feature-card">
              <div className="feature-card__icon" aria-hidden>
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 2l7 3v5c0 5-4 9-7 10-3-1-7-5-7-10V5l7-3z" fill="#d4af37"/></svg>
              </div>
              <h3>Гарантия</h3>
              <p>Даем пожизненную гарантию на все изделия</p>
            </div>
            <div className="feature-card">
              <div className="feature-card__icon">💰</div>
              <h3>Справедливые цены</h3>
              <p>Лучшее соотношение цены и качества на рынке</p>
            </div>
            <div className="feature-card">
              <div className="feature-card__icon">👥</div>
              <h3>Поддержка клиентов</h3>
              <p>Наша команда всегда готова помочь вам 24/7</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section">
        <div className="container">
          <h2>Наша Команда</h2>
          <div className="team-grid">
            <div className="team-member">
              <div className="team-member__image">
                <img 
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop" 
                  alt="Директор" 
                />
              </div>
              <h3>Мухаммад Азизов</h3>
              <p className="team-member__position">Директор и Основатель</p>
              <p className="team-member__bio">С 15-летним опытом в ювелирном деле</p>
            </div>
            <div className="team-member">
              <div className="team-member__image">
                <img 
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop" 
                  alt="Мастер" 
                />
              </div>
              <h3>Фатима Салихова</h3>
              <p className="team-member__position">Главный Мастер</p>
              <p className="team-member__bio">Создатель уникальных дизайнов</p>
            </div>
            <div className="team-member">
              <div className="team-member__image">
                <img 
                  src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop" 
                  alt="Качество" 
                />
              </div>
              <h3>Сурхан Махмудов</h3>
              <p className="team-member__position">Специалист по Качеству</p>
              <p className="team-member__bio">Проверяет каждое изделие перед продажей</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <h2>Готовы найти идеальное украшение?</h2>
          <p>Посетите наш каталог и откройте мир роскоши</p>
          <Link to="/catalog" className="cta-button">Перейти в Каталог</Link>
        </div>
      </section>
    </div>
  )
}

export default About
