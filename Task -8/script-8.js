let productsContainer = document.querySelector(".products");

fetch("https://fakestoreapi.com/products")
    .then(response => response.json())
    .then(products => {

        products.forEach(product => {

            let div = document.createElement("div");

            div.className = "product";

            let shortDescription = product.description.slice(0, 20);

            div.innerHTML = `
                <h2>
                    Title: ${product.title}
                </h2>

                <p>
                    Description: ${shortDescription}
                </p>
            `;

            productsContainer.appendChild(div);
        });
    })
    .catch(error => {
        console.log("Error fetching products:", error);
    });