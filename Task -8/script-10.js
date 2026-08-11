let products = document.querySelector(".products");

fetch("https://fakestoreapi.com/products")
    .then(response => response.json())
    .then(data => {

        data.forEach(c => {

            let card = document.createElement("div");

            card.className = "card";

            card.innerHTML = `
                <img src="${c.image}" alt="${c.title}">

                <h2>
                    Title: ${c.title}
                </h2>

                <p class="category">
                    Category: ${c.category}
                </p>

                <p class="description">
                    <strong>Description:</strong><br>
                    ${c.description}
                </p>

                <p class="price">
                    Price: $${c.price}
                </p>

                <p class="rating">
                    Rating: ${c.rating.rate}
                </p>

                <p class="reviews">
                    Reviews: ${c.rating.count}
                </p>

                <button class="buy-btn">
                    BUY NOW
                </button>
            `;

            products.append(card);
        });
    })
    .catch(error => {
        console.log("Error fetching products:", error);
    });