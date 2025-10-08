function Navbar(){
    return(
  <nav class="navbar navbar-expand-lg fixed-top custom-navbar">
    <div class="container mynav-bar">
      
      <a class="navbar-brand d-flex align-items-center" href="#">
        <img src="" alt="Group-2 sound" width="35" height="35" class="me-2" />
        <span class="fw-bold brand-text">Groups-2 Sound</span>
      </a>

      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav"
        aria-controls="navbarNav"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      
      <div class="collapse navbar-collapse justify-content-center" id="navbarNav">
        <ul class="navbar-nav align-items-lg-center">
          <li class="nav-item me-3">
            <a class="nav-link home-link" href="#">Home</a>
          </li>
          
          
          <li class="nav-item dropdown me-3">
            <a
              class="nav-link dropdown-toggle"
              href="#"
              role="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              Shop
            </a>
            <ul class="dropdown-menu">
              <li><a class="dropdown-item" href="#">Mixers</a></li>
              <li><a class="dropdown-item" href="#">Speakers</a></li>
              <li><a class="dropdown-item" href="#">Microphones</a></li>
              <li><a class="dropdown-item" href="#">Amplifiers</a></li>
              <li><a class="dropdown-item" href="#">Accessories</a></li>
            </ul>
          </li>

          <li class="nav-item me-3">
            <a class="nav-link" href="#">About Us</a>
          </li>
          <li class="nav-item me-3">
            <a class="nav-link" href="#">Articles</a>
          </li>
          <li class="nav-item me-3">
            <a class="nav-link" href="#">Contact</a>
          </li>

          
          <li>
            <form class="d-flex search-form">
              <input
                class="form-control me-2 search-input"
                type="search"
                placeholder="Search products..."
                aria-label="Search"
              />
              <button class="btn btn-search" type="submit">
                <i class="fa-solid fa-magnifying-glass"></i>
              </button>
            </form>
          </li>
        </ul>
      </div>

      
      <div class="d-flex align-items-center">
        <div class="cart me-3" data-bs-toggle="offcanvas" data-bs-target="#cartSidebar" id="cart">
          <i class="fa-solid fa-cart-shopping"></i>
          <span class="badge bg-danger" id="cartCount">0</span>
        </div>
        <div class="user-icon">
          <i class="fa-solid fa-user"></i>
        </div>
      </div>
    </div>
  </nav>
    );
}

export default Navbar;