import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addFavorite } from "../features/favoritesSlice";

function ProductCard({
  product,
  onDelete,
}) {

  const dispatch = useDispatch();

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  function handleFavorite() {
    dispatch(addFavorite(product));
  }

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
      </div>

      <div className="card-actions">
        <Link
          className="view-btn"
          to={`/products/${product.id}`}
        >
          View
        </Link>

        <button
          className="view-btn"
          onClick={handleFavorite}
        >
          ❤ Favorite
        </button>

        {user && (
          <>
            <Link
              className="edit-btn"
              to={`/edit-product/${product.id}`}
            >
              Edit
            </Link>

            <button
              className="delete-btn"
              onClick={() =>
                onDelete(product.id)
              }
            >
              Delete
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default ProductCard;