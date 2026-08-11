let productsContainer = document.querySelector(".products");

fetch("https://fakestoreapi.com/products")
    .then(response => response.json())
    .then(products => {

        products.forEach(c => {

            let div = document.createElement("div");

            div.className = "product";

            div.innerHTML = `
                <h2>
                    Product: ${c.title}
                </h2>

                <p class="rating">
                    Rating: ${c.rating.rate}
                </p>

                <p class="reviews">
                    Reviews: ${c.rating.count}
                </p>
            `;

            productsContainer.appendChild(div);
        });
    })
    .catch(error => {
        console.log("Error fetching products:", error);
    });