import React from "react";
import "./stylej.css";

const App = () => {
  const products = [
    {
      img: "/images/haircut.webp",
      title: "Hair Cut",
      desc: "Exquisite Hair Grooming from professionals"
    },
    {
      img: "/images/haircut.webp",
      title: "Hair Cut",
      desc: "Exquisite Hair Grooming from professionals"
    },
    {
      img: "/images/facial.jpg",
      title: "Natural Facials and Scrubs",
      desc: "Relaxing facial for good and quick glow on your face."
    },
    {
      img: "/images/bridalmakeup.webp",
      title: "Bridal Makeover",
      desc: "Make yourself most beautiful on your Big Day."
    }
  ];

  const handleClick = (name) => {
    alert(`You selected: ${name}`);
  };

  return (
    <div>
      <header>
        <h1>CHAOTIC CUTS</h1>
        <nav>
          <ul>
            {["Home", "Services", "About Us", "Contact"].map((item) => (
              <li key={item}>
                <a href="#" onClick={(e) => { e.preventDefault(); alert(`Clicked ${item}`); }}>
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main>
        <section className="hero">
          <h2>Let the chaos make you look stylish</h2>
          <p>Explore our exclusive services.</p>
        </section>

        <section className="products">
          {products.map((p, idx) => (
            <article key={idx} onClick={() => handleClick(p.title)}>
              <img src={p.img} alt={p.title} />
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
            </article>
          ))}
        </section>

        <aside>
          <h4>Festive Offer!</h4>
          <p>Flat 20% off on bridal makeovers. Limited time only!</p>
        </aside>
      </main>

      <footer>
        <p>&copy; 2025 Chaotic Cuts - Saloons & Beauty parlours. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default App;
