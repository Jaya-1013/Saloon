// IceCream.js
document.addEventListener("DOMContentLoaded", () => {
  // Handle navigation clicks
  document.querySelectorAll("nav ul li a").forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();
      alert(`You clicked on ${e.target.textContent}`);
    });
  });

  // Highlight festive offer on hover
  const offer = document.querySelector("aside");
  offer.addEventListener("mouseenter", () => {
    offer.style.backgroundColor = "#ffe0e0";
  });
  offer.addEventListener("mouseleave", () => {
    offer.style.backgroundColor = "transparent";
  });

  // Example: Show alert when clicking a product
  document.querySelectorAll(".products article").forEach(article => {
    article.addEventListener("click", () => {
      const productName = article.querySelector("h3").textContent;
      alert(`You selected: ${productName}`);
    });
  });
});
