import '../style/ProductDetail.css';
import { useParams, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import products from '../data/products';

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart, toggleCart } = useCart();
  const product = products.find(p => p.id === parseInt(id));

  if (!product) {
    return <div>Махсулот топилмади</div>;
  }

  // Похожие товары - найти 5 товаров с одинаковой категорией
  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 5);

  const handleAddToCart = () => {
    addToCart(product);
    toggleCart();
  };

  return (
    <>
      <div className="product-detail">
        <div className="product-detail__image">
          <img src={product.image} alt={product.name} />
        </div>
        <div className="product-detail__info">
          <h1>{product.name}</h1>
          <p className="product-detail__price">{product.price}</p>
          <div className="product-detail__specs">
            <div className="spec">
              <span className="spec__icon" aria-hidden>
                {/* simple gem icon */}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 2L15 8L22 9L17 14L18 21L12 18L6 21L7 14L2 9L9 8L12 2Z" stroke="#d4af37" strokeWidth="1" fill="#fff"/></svg>
              </span>
              <span className="spec__label">Материал:</span>
              <span className="spec__value">{product.material}</span>
            </div>

            <div className="spec">
              <span className="spec__icon" aria-hidden>
                {/* weight icon */}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="11" width="18" height="2" fill="#d4af37"/><path d="M6 11V8a6 6 0 0112 0v3" stroke="#d4af37" strokeWidth="1.2" fill="none"/></svg>
              </span>
              <span className="spec__label">Вес:</span>
              <span className="spec__value">{product.weight}</span>
            </div>

            <div className="spec">
              <span className="spec__icon" aria-hidden>
                {/* stones icon */}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 2L15 8L22 9L17 14L18 21L12 18L6 21L7 14L2 9L9 8L12 2Z" stroke="#888" strokeWidth="1" fill="#fff"/></svg>
              </span>
              <span className="spec__label">Вставка:</span>
              <span className="spec__value">{product.stones}</span>
            </div>
          </div>
          <button className="product-detail__btn" onClick={handleAddToCart}>ПОСМОТРЕТЬ</button>
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <div className="related-products">
          <h2>Похожие товары</h2>
          <div className="related-products__grid">
            {relatedProducts.map(relatedProduct => (
              <Link 
                to={`/product/${relatedProduct.id}`} 
                key={relatedProduct.id} 
                className="related-product-card"
              >
                <div className="related-product-card__image">
                  <img src={relatedProduct.image} alt={relatedProduct.name} />
                </div>
                <h3>{relatedProduct.name}</h3>
                <p className="related-product-card__price">{relatedProduct.price}</p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </>
  );
}