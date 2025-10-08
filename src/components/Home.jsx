import ProductCard from "./Renderproducts";
import mackie from '../assets/img/mackie.jpg'
import nexo from '../assets/img/NEXO-PS-8-Speaker.jpg'
import midas from '../assets/img/midas m32 mixer.png'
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
  ];
  return (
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
          />
        ))}
      </div>
    </div>
  );
}

export default Home;
