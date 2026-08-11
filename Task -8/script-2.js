let productContainer = document.getElementById("productContainer");

fetch("https://fakestoreapi.com/products")
    .then(response => response.json())
    .then(products => {

        products.forEach(product => {

            let shortDescription = product.description.slice(0, 50);

            let productDiv = document.createElement("div");

            productDiv.className = "product";

            productDiv.innerHTML = `
                <h2>Title: ${product.title}</h2>

                <p class="description">
                    Description: ${shortDescription}...
                </p>

                <p class="price">
                    Price: $${product.price}
                </p>
            `;

            productContainer.appendChild(productDiv);
        });
    })
    .catch(error => {
        console.log("Error:", error);
    });