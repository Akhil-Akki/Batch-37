let productContainer = document.getElementById("productContainer");

fetch("https://fakestoreapi.com/products")
    .then(response => response.json())
    .then(products => {

        products.forEach(product => {

            let card = document.createElement("div");

            card.className = "product-card";

            card.innerHTML = `
                <img src="${product.image}" alt="${product.title}">

                <h2>${product.title}</h2>

                <p class="price">
                    Price: $${product.price}
                </p>

                <p class="category">
                    Category: ${product.category}
                </p>

                <p class="rating">
                    Rating: ${product.rating.rate}
                </p>

                <p>
                    Reviews: ${product.rating.count}
                </p>
            `;

            productContainer.appendChild(card);
        });
    })
    .catch(error => {
        console.log("Error fetching products:", error);
        productContainer.innerHTML = "<h2>Unable to load products</h2>";
    });