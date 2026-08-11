let container = document.querySelector(".product-container");

fetch("https://fakestoreapi.com/products")
    .then(response => response.json())
    .then(products => {

        products.forEach(product => {

            let card = document.createElement("div");

            card.className = "product-card";

            card.innerHTML = `
                <img src="${product.image}" alt="${product.title}">

                <h2>
                    ${product.title}
                </h2>

                <p class="category">
                    Category: ${product.category}
                </p>

                <p>
                    Description: ${product.description}
                </p>

                <p class="price">
                    Price: $${product.price}
                </p>

                <p class="rating">
                    Rating: ${product.rating.rate}
                </p>

                <p>
                    Reviews: ${product.rating.count}
                </p>

                <button class="buy-button">
                    BUY NOW
                </button>
            `;

            container.append(card);
        });
    })
    .catch(error => {
        console.log("Something went wrong:", error);
    });