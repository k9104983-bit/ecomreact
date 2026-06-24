import { Link } from "react-router-dom";

function ProductCard({ product }) {
    return (
    <div className="card">
    <img
        src={product.image}
        alt={product.name}
    />

    <div className="card-content">
        <h3>{product.name}</h3>

        <p>{product.brand}</p>

        <p>{product.category}</p>

        <h4>₹ {product.price}</h4>

        <p>⭐ {product.rating}</p>

        <Link
        to={`/products/${product.id}`}
        >
        View Details
        </Link>
    </div>
    </div>
);
}

export default ProductCard;