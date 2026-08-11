let productsContainer = document.querySelector(".products");

fetch("https://fakestoreapi.com/products")
    .then(response => response.json())
    .then(products => {

        products.forEach(product => {

            let div = document.createElement("div");

            div.className = "product";

            div.innerHTML = `
                <p class="title">
                    Title: ${product.title}
                </p>

                <p class="category">
                    Category: ${product.category}
                </p>

                <p class="price">
                    Price: $${product.price}
                </p>
            `;

            productsContainer.appendChild(div);
        });
    })
    .catch(error => {
        console.log("Error fetching products:", error);
    });