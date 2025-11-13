import '../style/Home.css';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import girlImage from '../assets/img1.png';
import ringImage from '../assets/img2.png';
import crossImage from '../assets/img3.png';
import braceletImage from '../assets/img4.png';
import earringImage from '../assets/img5.png';
import ring1Image from '../assets/zrk1.png';
import ring2Image from '../assets/zrk2.png';
import ring3Image from '../assets/zrk3.png';
import ring4Image from '../assets/zrk4.png';

// Featured products for "Вам будет интересно" section
const featuredProducts = [
  { id: 1, name: "Кольцо из белого золота с бриллиантами", price: "5 990 ₽", image: ring1Image, isNew: true },
  { id: 2, name: "Кольцо из белого золота с бриллиантами", price: "5 990 ₽", image: ring2Image, isNew: true },
  { id: 3, name: "Кольцо из белого золота с бриллиантами", price: "5 990 ₽", image: ring3Image, isNew: true },
  { id: 4, name: "Кольцо из белого золота с бриллиантами", price: "5 990 ₽", image: ring4Image, isNew: true },
];

export default function Home() {
    const { addToCart, toggleCart } = useCart();

    const handleBannerAddToCart = () => {
        const bannerProduct = {
            id: 999,
            name: "Кольцо из белого золота с бриллиантами",
            price: "5 990 ₽",
            material: "Красное золото 585 пробы",
            weight: "0.86 г",
            stones: "Бриллиант (23 шт, 0.069 карата)"
        };
        addToCart(bannerProduct);
        toggleCart();
    };

    const handleFeatureAddToCart = (product) => {
        addToCart(product);
        toggleCart();
    };

    return (
        <div className="home">
            {/* Banner */}
            <section className="banner">
                <div className="banner__image">
                    <img src={girlImage} alt="Девушка с кольцом" />
                </div>
                <div className="banner__content">
                    <h1>КОЛЬЦО ИЗ БЕЛОГО ЗОЛОТА С БРИЛЛИАНТАМИ</h1>
                    <div className="banner__specs">
                        <div><span>Материал:</span> Красное золото 585 пробы</div>
                        <div><span>Примерный вес:</span> 0.86 г</div>
                        <div><span>Вставка:</span> Бриллиант (23 шт, 0.069 карата)</div>
                    </div>
                    <button className="banner__btn" onClick={handleBannerAddToCart}>ПОСМОТРЕТЬ</button>
                </div>
            </section>

            {/* Каталог */}
            <section className="catalog-section">
                <h2>КАТАЛОГ</h2>
                <div className="catalog-grid">
                    <Link to="/catalog" className="category-card">
                        <div className="category-image">
                            <img src={ringImage} alt="Кольца" />
                        </div>
                        <h3>КОЛЬЦА</h3>
                        <p>Элегантные кольца из золота и серебра с драгоценными камнями</p>
                    </Link>
                    <Link to="/catalog" className="category-card">
                        <div className="category-image">
                            <img src={crossImage} alt="Кресты" />
                        </div>
                        <h3>КРЕСТЫ</h3>
                        <p>Святые кресты различных размеров и дизайнов</p>
                    </Link>
                    <Link to="/catalog" className="category-card">
                        <div className="category-image">
                            <img src={braceletImage} alt="Браслеты" />
                        </div>
                        <h3>БРАСЛЕТЫ</h3>
                        <p>Изысканные браслеты для любого случая</p>
                    </Link>
                    <Link to="/catalog" className="category-card">
                        <div className="category-image">
                            <img src={earringImage} alt="Серьги" />
                        </div>
                        <h3>СЕРЬГИ</h3>
                        <p>Красивые серьги различных стилей и размеров</p>
                    </Link>
                </div>
            </section>


            <section className="interesting-section">
                <h2>ВАМ БУДЕТ ИНТЕРЕСНО</h2>
                <div className="interesting-grid">
                    {featuredProducts.map(product => (
                        <div key={product.id} className="product-card">
                            {product.isNew && <div className="product-card__badge">Новинка</div>}
                            <Link to={`/product/${product.id}`} className="product-card__image-link">
                                <div className="product-card__image">
                                    <img src={product.image} alt={product.name} />
                                </div>
                            </Link>
                            <h3>{product.name}</h3>
                            <p>{product.price}</p>
                            <button 
                                className="product-card__btn"
                                onClick={() => handleFeatureAddToCart({
                                    id: product.id,
                                    name: product.name,
                                    price: product.price,
                                    material: "Красное золото 585 пробы",
                                    weight: "0.86 г",
                                    stones: "Бриллиант"
                                })}
                            >
                                В корзину
                            </button>
                        </div>
                    ))}
                </div>
            </section>

            <section className="about-section">
                <h2>О КОМПАНИИ</h2>
                <div className="about-content">
                    <p>
                        Компания "Ювелирка" - это ваш верный выбор в мире высокого качества и роскоши. 
                        Мы предлагаем коллекции ювелирных изделий, созданные мастерами с многолетним опытом. 
                        Каждое изделие является уникальным и изготавливается из только лучших материалов: 
                        золото, серебро и платина с драгоценными камнями.
                    </p>
                    <div className="features">
                        <div className="feature-item">
                            <div className="feature-item__icon" aria-hidden>
                              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 2L15 8L22 9L17 14L18 21L12 18L6 21L7 14L2 9L9 8L12 2Z" fill="#d4af37"/></svg>
                            </div>
                            <p>Собственное производство</p>
                        </div>
                        <div className="feature-item">
                            <div className="feature-item__icon" aria-hidden>
                              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 7h13v7H3z" fill="#d4af37"/><path d="M16 10h4l1 3v3h-5v-6z" fill="#fff"/></svg>
                            </div>
                            <p>Ускоренная доставка</p>
                        </div>
                        <div className="feature-item">
                            <div className="feature-item__icon" aria-hidden>
                              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 2l7 3v5c0 5-4 9-7 10-3-1-7-5-7-10V5l7-3z" fill="#d4af37"/></svg>
                            </div>
                            <p>Гарантия качества</p>
                        </div>
                    </div>
                    <Link to="/about" className="about-btn">Узнать больше</Link>
                </div>
            </section>
        </div>
    );
}