let productsContainer = document.querySelector(".products");

fetch("https://fakestoreapi.com/products")
    .then(response => response.json())
    .then(products => {

        products.forEach(c => {

            let card = document.createElement("div");

            card.className = "card";

            card.innerHTML = `
                <h2>${c.title}</h2>

                <img src="${c.image}" alt="${c.title}">

                <p class="description">
                    Description: ${c.description}
                </p>

                <p class="category">
                    Category: ${c.category}
                </p>

                <p class="price">
                    Price: $${c.price}
                </p>

                <p class="rating">
                    Rating: ⭐ ${c.rating.rate}
                </p>
            `;

            productsContainer.appendChild(card);
        });
    })
    .catch(error => {
        console.log("Error fetching products:", error);
    });