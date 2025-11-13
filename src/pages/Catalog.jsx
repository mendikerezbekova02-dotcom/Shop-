import '../style/Catalog.css';
import { Link } from 'react-router-dom';
import products from '../data/products';

export default function Catalog() {
  return (
    <div className="catalog">
      <h1>КАТАЛОГ</h1>
      <div className="catalog-grid">
        {products.map(product => (
          <Link to={`/product/${product.id}`} key={product.id} className="product-card">
            {product.isNew && <div className="product-card__badge">Новинка</div>}
            <div className="product-card__image">
              <img src={product.image} alt={product.name} />
            </div>
            <h3>{product.name}</h3>
            <p>{product.price}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}