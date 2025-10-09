import ProductCard from "./Renderproducts";
import { useState } from "react";
import Cart from "./Cart.jsx";
import Navbar from "./Navbar";
import mackie from "../assets/img/mackie.jpg";
import nexo from "../assets/img/NEXO-PS-8-Speaker.jpg";
import midas from "../assets/img/midas m32 mixer.png";
import allen from '../assets/img/allen and heath.jpg'
import mic from '../assets/img/audio technica.png'
import QSC from '../assets/img/QSC AMP.jpg'
import yamaha from '../assets/img/yamaha-mg10xu.jpg'
function Home() {
  const products = [
    {
      id: 1,
      name: "Mackie ProFX10v3 Mixer ",
      price: 299,
      description: "10-channel professional mixer with effects",
      image: mackie,
    },
    {
      id: 2,
      name: "Nexo 445-4 midrange",
      price: 149,
      description: "12 inch powered loudspeaker, 1000W",
      image: nexo,
    },
    {
      id: 3,
      name: "Audio Mixer",
      price: 499,
      description: "12-channel mixer with built-in effects and EQ.",
      image: midas,
    },
    {
      id: 4,
      name: "Allen and heath Digital mixer",
      price: 250000,
      description: "24-channel Pro audio digital mixer with advanced DSP.",
      image: allen,
    },
    {
      id: 5,
      name: "Audio technica",
      price: 2500,
      description:
        "Quality mic with high sensitivity and background noise reduction.",
      image: mic,
    },
    {
      id: 6,
      name: "Power Amplifier",
      price: 55000,
      description: "High power amp with low THD",
      image: QSC,
    },
    {
      id: 7,
      name: "Yamaha mixer",
      price: 45000,
      description: "Top notch plain mixer for pro audio",
      image: yamaha,
    },
  ];
  const [cartItems, setCartItems] = useState([]);

  function handleAddToCart(product) {
    const existing = cartItems.find((item) => item.name === product.name);

  if (existing) {
    const updated = cartItems.map((item) =>
      item.name === product.name
        ? {
            ...item,
            quantity: item.quantity + 1, 
            total: (item.quantity + 1) * item.price,
          }
        : item
    );
    setCartItems(updated);
  } else {
    
    setCartItems([...cartItems, { ...product, quantity: 1, total: product.price }]);
  }
  }
  const cartTotal = cartItems.reduce((sum, item) => sum + item.total, 0);
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  return (
    <>
      <Navbar cartCount={cartCount} />
      <Cart items={cartItems} cartCount={cartCount} cartTotal={cartTotal} />
      <div className="container mt-5">
        <h2 className="text-center mb-4">Our Products</h2>
        <div className="row">
          {products.map((p) => (
            <ProductCard
              key={p.id}
              name={p.name}
              price={p.price}
              description={p.description}
              image={p.image}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>
      </div>
    </>
  )

}

export default Home;
