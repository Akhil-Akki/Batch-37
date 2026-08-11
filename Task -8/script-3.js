let api = document.querySelector(".api");

fetch("https://fakestoreapi.com/products")
    .then(response => response.json())
    .then(products => {

        products.forEach(product => {

            let div = document.createElement("div");

            div.className = "product";

            div.innerHTML = `
                <p><strong>Product:</strong> ${product.title}</p>

                <p class="price">
                    <strong>Price:</strong> $${product.price}
                </p>

                <p class="category">
                    <strong>Category:</strong> ${product.category}
                </p>

                <img 
                    class="product-image"
                    src="${product.image}" 
                    alt="${product.title}"
                >
            `;

            api.appendChild(div);
        });
    })
    .catch(error => {
        console.log("Error fetching products:", error);
    });