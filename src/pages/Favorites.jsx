import {
  useDispatch,
  useSelector,
} from "react-redux";

import { removeFavorite } from "../features/favoritesSlice";

function Favorites() {

  const dispatch = useDispatch();

  const favorites = useSelector(
    (state) => state.favorites
  );

  return (
    <div className="favorites-container">
  <h1>Favorite Products</h1>

  {favorites.length === 0 ? (
    <h2>No Favorite Products</h2>
  ) : (
    <div className="products">
      {favorites.map((product) => (
        <div className="card" key={product.id}>
          <img src={product.image} alt={product.name} />

          <div className="card-content">
            <h3>{product.name}</h3>

            <p>{product.brand}</p>

            <p>{product.category}</p>

            <h4>₹ {product.price}</h4>

            <p>⭐ {product.rating}</p>

            <button
              className="delete-btn"
              onClick={() =>
                dispatch(removeFavorite(product.id))
              }
            >
              Remove
            </button>
          </div>
        </div>
      ))}
    </div>
  )}
</div>
  );
}

export default Favorites;