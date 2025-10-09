import { useState } from "react";
function ProductCard({ name, price, description, image, onAddToCart }) {
  const [quantity, setQuantity] = useState(1);

  function increase() {
    setQuantity(quantity + 1);
  }

  function decrease() {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  }
  function handleAddToCart() {
    const product = {
    name,
    price,
    description,
    image,
    quantity,
    total: total,
  }
  onAddToCart(product);
  }
  const total = price * quantity;
  return (
    <div className="col-md-4 mb-4">
      <div className="card product-card shadow-sm h-100 d-flex flex-column text-center">
        <img src={image} className="card-img-top product-img" alt={name} />
        <div className="card-body text-center">
          <h5 className="card-title">{name}</h5>
          <p className="card-text">{description}</p>
          <p className="fw-bold text-primary">Ksh.{Number(price)}</p>
          <div className="d-flex justify-content-center align-items-center mb-3">
            <button className="btn btn-outline-secondary btn-sm" onClick={decrease}>
              –
            </button>
            <span className="mx-3 fs-5">{quantity}</span>
            <button className="btn btn-outline-secondary btn-sm" onClick ={increase}>
          +
        </button>
          </div>
          <button className="btn btn-dark" onClick={handleAddToCart}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
