import { useEffect, useState } from "react";
import api from "../services/api";
import ProductCard from "../components/ProductCard";
import { Link } from "react-router-dom";

function Products() {
  const [products, setProducts] = useState([]);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [brand, setBrand] = useState("All");
  const [sort, setSort] = useState("");

  useEffect(() => {
    getProducts();
  }, []);

  async function getProducts() {
    try {
      const response = await api.get("/products");
      setProducts(response.data);
    } catch (error) {
      console.log(error);
    }
  }

  async function deleteProduct(id) {
    await api.delete(`/products/${id}`);

    setProducts(
      products.filter(
        (product) => product.id !== id
      )
    );
  }

  const filteredProducts = products.filter(
    (product) => {
      const searchMatch =
        product.name
          .toLowerCase()
          .includes(search.toLowerCase());

      const categoryMatch =
        category === "All" ||
        product.category === category;

      const brandMatch =
        brand === "All" ||
        product.brand === brand;

      return (
        searchMatch &&
        categoryMatch &&
        brandMatch
      );
    }
  );

  let finalProducts = [...filteredProducts];

  if (sort === "low") {
    finalProducts.sort(
      (a, b) => Number(a.price) - Number(b.price)
    );
  }

  if (sort === "high") {
    finalProducts.sort(
      (a, b) => Number(b.price) - Number(a.price)
    );
  }

  return (
    <>
      <h1>All Products</h1>

      <Link
        to="/add-product"
        className="add-btn"
      >
        + Add Product
      </Link>

      <div className="filters">
        <input
          type="text"
          placeholder="Search Product..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

        <select
          value={category}
          onChange={(e) =>
            setCategory(e.target.value)
          }
        >
          <option>All</option>
          <option>Laptop</option>
          <option>Headphones</option>
          <option>Camera</option>
          <option>Tablet</option>
          <option>Gaming Console</option>
          <option>Smartwatch</option>
        </select>

        <select
          value={brand}
          onChange={(e) =>
            setBrand(e.target.value)
          }
        >
          <option>All</option>
          <option>Apple</option>
          <option>Sony</option>
          <option>Canon</option>
          <option>Boat</option>
          <option>Lenovo</option>
        </select>

        <select
          value={sort}
          onChange={(e) =>
            setSort(e.target.value)
          }
        >
          <option value="">
            Sort By Price
          </option>

          <option value="low">
            Low to High
          </option>

          <option value="high">
            High to Low
          </option>
        </select>
      </div>

      <div className="products">
        {finalProducts.length > 0 ? (
          finalProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onDelete={deleteProduct}
            />
          ))
        ) : (
          <h2>No Products Found</h2>
        )}
      </div>
    </>
  );
}

export default Products;