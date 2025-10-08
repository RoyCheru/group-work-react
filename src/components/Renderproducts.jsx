function ProductCard({ name, price, description, image }) {
  return (
    
    <div className="col-md-4 mb-4">
      <div className="card shadow-sm h-100 d-flex flex-column text-center">
        <img src={image} className="card-img-top product-img" alt={name} />
        <div className="card-body text-center">
          <h5 className="card-title">{name}</h5>
          <p className="card-text">{description}</p>
          <p className="fw-bold text-primary">${price}</p>
          <button className="btn btn-dark">Add to Cart</button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
