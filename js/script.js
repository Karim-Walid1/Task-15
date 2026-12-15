let products = [];

function getProducts(cb) {
  let req = new XMLHttpRequest();
  req.open("GET", "https://fakestoreapi.com/products");
  req.send();
  req.addEventListener("load", () => {
    if (req.status === 200) {
      console.log(JSON.parse(req.response));
      products = [...JSON.parse(req.response)];
      cb();
    }
  })
}

let productsSection = document.querySelector(".products");
function displayProducts() {
  productsSection.innerHTML = "";

  products.forEach((el, index) => {
    productsSection.innerHTML += `
        <div class="card col-4">
          <img src=${el.image} class="card-img-top" alt="...">
          <div class="card-body">
            <h5 class="card-title">${el.title}</h5>
            <p class="card-text">${el.price}</p>
            <a href="#" class="btn btn-primary">Go somewhere</a>
          </div>
        </div>
        `;
  })
}

getProducts(() => {
  displayProducts();
});
