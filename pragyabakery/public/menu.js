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
