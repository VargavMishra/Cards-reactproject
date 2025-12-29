let products = [
  {
    id: "p1",
    image:
      "https://webapi3.adata.com/storage/product/xpg_spectrix_d41_feature_01.jpg",
    cardTitle: "XPG RAM",
    price: 59999,
    rating: 4.5,
    quantity: 1,
  },
  {
    id: "p2",
    image:
      "https://webapi3.adata.com/storage/product/xpg_spectrix_d41_feature_01.jpg",
    cardTitle: "Cricket Bat",
    price: 59999,
    rating: 4.5,
    quantity: 1,
  },
  {
    id: "p3",
    image:
      "https://webapi3.adata.com/storage/product/xpg_spectrix_d41_feature_01.jpg",
    cardTitle: "XPG RAM",
    price: 59999,
    rating: 4.5,
    quantity: 1,
  },
  {
    id: "p4",
    image:
      "https://webapi3.adata.com/storage/product/xpg_spectrix_d41_feature_01.jpg",
    cardTitle: "XPG RAM",
    price: 59999,
    rating: 4.5,
    quantity: 1,
  },
  {
    id: "p5",
    image:
      "https://webapi3.adata.com/storage/product/xpg_spectrix_d41_feature_01.jpg",
    cardTitle: "XPG RAM",
    price: 59999,
    rating: 4.5,
    quantity: 1,
  },
];

products.forEach((p) => createCard(p));

function createCard(product) {
  let dynamicContainer = document.querySelector(".dynamicContainer");

  product.quantity = localStorage.getItem(product.id)
    ? parseInt(localStorage.getItem(product.id))
    : product.quantity;

  let cardDiv = document.createElement("div");
  cardDiv.className = "card m-3";
  cardDiv.style.width = "18rem";

  cardDiv.innerHTML = `
        <img src="${product.image}" class="card-img-top">
        <div class="card-body text-center">
            <p class="card-title">${product.cardTitle}</p>
            <p class="fw-bold">&#8377 ${product.price}</p>
            <h6>⭐ ${product.rating}</h6>

            <div class="d-flex justify-content-center gap-2">
                <button class="btn btn-warning decreaseBtn">-</button>
                <span class="counter">${product.quantity}</span>
                <button class="btn btn-success increaseBtn">+</button>
            </div>
        </div>
    `;

  // selecting elements
  let counter = cardDiv.querySelector(".counter");
  let increaseBtn = cardDiv.querySelector(".increaseBtn");
  let decreaseBtn = cardDiv.querySelector(".decreaseBtn");

  //increase quantity
  increaseBtn.addEventListener("click", () => {
    product.quantity++;
    counter.textContent = product.quantity;
    localStorage.setItem(product.id, product.quantity);
  });

  //decrease quantity
  decreaseBtn.addEventListener("click", () => {
    if (product.quantity > 0) {
      product.quantity--;
      counter.textContent = product.quantity;
      localStorage.setItem(product.id, product.quantity);
    }
    else{
        alert("you cant go below 0")
    }
  });

  dynamicContainer.appendChild(cardDiv);
}
