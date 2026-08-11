let productsContainer = document.querySelector(".products");

fetch("https://fakestoreapi.com/products")
    .then(response => response.json())
    .then(products => {

        products.forEach(product => {

            let card = document.createElement("div");

            card.className = "product-card";

            card.innerHTML = `
                <h2>${product.title}</h2>

                <img src="${product.image}" alt="${product.title}">

                <button class="buy-button">
                    Buy for $${product.price}
                </button>
            `;

            productsContainer.appendChild(card);
        });
    })
    .catch(error => {
        console.log("Error fetching products:", error);
    });