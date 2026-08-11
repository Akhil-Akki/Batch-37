let gallery = document.querySelector(".gallery");

fetch("https://fakestoreapi.com/products")
    .then(response => response.json())
    .then(products => {

        products.forEach(product => {

            // Create image element
            let img = document.createElement("img");

            // Use API image property
            img.src = product.image;

            // Add alternative text
            img.alt = product.title;

            // Add image to gallery
            gallery.appendChild(img);
        });
    })
    .catch(error => {
        console.log("Error fetching products:", error);
    });