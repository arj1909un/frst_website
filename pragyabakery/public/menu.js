// Home is in the markup so it stays available on every page.
const menu = document.querySelector('nav[aria-label="Bakery menu"] ul');
const categories = [
  ["donuts.html", "Donuts"],
  ["cakes.html", "Cakes"],
  ["cookies.html", "Cookies"],
  ["tea-time-cakes.html", "Tea time Cakes"],
  ["cake-jars.html", "Cake Jars"],
  ["muffins.html", "Muffins"],
  ["brownies.html", "Brownies"],
];

for (const [path, label] of categories) {
  const link = document.createElement("a");
  link.href = path;
  if (link.pathname === window.location.pathname) continue;

  link.textContent = label;
  const item = document.createElement("li");
  item.append(link);
  menu.append(item);
}

const header = menu.closest(".hero");
header.insertAdjacentHTML("afterbegin", `
  <button class="cart-button" type="button" aria-label="View shopping cart"
          aria-haspopup="dialog" aria-controls="shopping-cart">
    <img src="cart-plus.svg" alt="" width="36" height="36">
  </button>
  <dialog id="shopping-cart" aria-labelledby="cart-heading">
    <h2 id="cart-heading">Your cart</h2>
    <p>Your cart is empty.</p>
    <form method="dialog">
      <button type="submit">Continue browsing</button>
    </form>
  </dialog>
`);

header.querySelector(".cart-button").addEventListener("click", () => {
  header.querySelector("#shopping-cart").showModal();
});
