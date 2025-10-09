function Cart({ items, cartCount, cartTotal }) {
  return (
    <div
      className="offcanvas offcanvas-end"
      tabIndex="-1"
      id="cartSidebar"
      aria-labelledby="cartSidebarLabel"
    >
      <div className="offcanvas-header">
        <h5 className="offcanvas-title" id="cartSidebarLabel">
          Your Cart ({cartCount})
        </h5>
        <button
          type="button"
          className="btn-close text-reset"
          data-bs-dismiss="offcanvas"
          aria-label="Close"
        ></button>
      </div>

      <div className="offcanvas-body">
        {items.length === 0 ? (
          <p className="text-muted text-center">Your cart is empty.</p>
        ) : (
          <>
            {items.map((item, index) => (
              <div
                key={index}
                className="d-flex justify-content-between align-items-center border-bottom py-2"
              >
                <div>
                  <h6 className="mb-1">{item.name}</h6>
                  <small className="text-muted">
                    {Number(item.quantity) || 0} × {Number(item.price) || 0}
                  </small>
                </div>
                <strong>{Number(item.total)}</strong>
              </div>
            ))}
            <div className="offcanvas-footer p-3 border-top">
              <h6 className="fw-bold">
                Total:<span id="cartTotal">{Number(cartTotal) || 0}</span>
              </h6>
              <button className="btn btn-primary w-100 mt-2">Checkout</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Cart;
