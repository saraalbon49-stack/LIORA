// ===============================
// STORAGE KEYS
// ===============================
const WISHLIST_KEY = "liora_wishlist";
const CART_KEY = "liora_cart";

// ===============================
// GET DATA
// ===============================
function getWishlist() {
  return JSON.parse(localStorage.getItem(WISHLIST_KEY)) || [];
}

function saveWishlist(data) {
  localStorage.setItem(WISHLIST_KEY, JSON.stringify(data));
}

function getCart() {
  return JSON.parse(localStorage.getItem(CART_KEY)) || [];
}

function saveCart(data) {
  localStorage.setItem(CART_KEY, JSON.stringify(data));
}

// ===============================
// RENDER WISHLIST
// ===============================
function renderWishlist() {
  const container = document.getElementById("wishlist-items");
  const emptyBox = document.getElementById("wishlist-empty");

  const wishlist = getWishlist();

  container.innerHTML = "";

  if (wishlist.length === 0) {
    emptyBox.style.display = "block";
    return;
  }

  emptyBox.style.display = "none";

  wishlist.forEach((item, index) => {
    container.innerHTML += `
      <div class="product__item">

        <div class="product__banner">
          <a href="details.html?id=${item.id}" class="product__images">
            <img src="${item.image}" class="product__img default">
            <img src="${item.image}" class="product__img hover">
          </a>

          <!-- REMOVE ICON -->
          <div class="product__actions">
            <button class="action__btn remove-item" data-index="${index}" title="Remove">
              <i class="fi fi-rs-trash"></i>
            </button>
          </div>
        </div>

        <div class="product__content">
          <span class="product__category">${item.category || "Flowers"}</span>

          <h3 class="product__title">${item.title}</h3>

          <div class="product__price flex">
            <span class="new__price">${item.price}</span>
          </div>

          <!-- ADD TO CART BUTTON -->
          <button class="action__btn cart__btn add-to-cart" data-index="${index}">
            <i class="fi fi-rs-shopping-bag-add"></i>
          </button>
        </div>

      </div>
    `;
  });
}
// ===============================
// REMOVE ITEM
// ===============================
document.addEventListener("click", function (e) {
  if (e.target.closest(".remove-item")) {
    const index = e.target.closest(".remove-item").dataset.index;

    let wishlist = getWishlist();
    wishlist.splice(index, 1);
    saveWishlist(wishlist);

    renderWishlist();
  }
});

// ===============================
// MOVE TO CART
// ===============================
document.addEventListener("click", function (e) {
  if (e.target.classList.contains("add-to-cart")) {
    const index = e.target.dataset.index;

    let wishlist = getWishlist();
    let cart = getCart();

    cart.push(wishlist[index]);

    wishlist.splice(index, 1);

    saveCart(cart);
    saveWishlist(wishlist);

    renderWishlist();
  }
});

// ===============================
// INIT
// ===============================
renderWishlist();
function addToWishlist(button) {
  const card = button.closest('.product__item');

  const item = {
    id: card.dataset.id,
    title: card.dataset.name,
    price: "$" + card.dataset.price,
    image: card.dataset.image,
    category: card.dataset.category
  };

  let wishlist = JSON.parse(localStorage.getItem("liora_wishlist")) || [];

  // prevent duplicates
  if (!wishlist.find(p => p.id === item.id)) {
    wishlist.push(item);
  }

  localStorage.setItem("liora_wishlist", JSON.stringify(wishlist));

  alert("Added to wishlist ❤️");
}