
let cart = [];
function addToCart(productName, price) {

    let existingProduct = cart.find(item => item.name === productName);

    if (existingProduct) {
       
        existingProduct.quantity += 1;
    } else {
    
        cart.push({ name: productName, price: price, quantity: 1 });
    }

    alert(`${productName} has been added to the cart!`);
    console.log("Current Cart:", cart);
}

function loadMoreProducts() {
    const moreProducts = [
        {
            name: "Gold Necklace pink",
            price: 1500,
            image: "images/Gold Necklace pink.jpg"
        },
        {
            name: "Silver Earrings pink",
            price: 120,
            image: "images/Silver Earrings pink.jpg"
        },
        {
            name: "Silver ring pink",
            price: 350,
            image: "images/Silver ring pink.jpg"
        },
        {
            name: "Pearl Bracelet pink",
            price: 250,
            image: "images/Pearl Bracelet pink.jpg"
        }
    ];

    const productsContainer = document.querySelector(".products-items");
    moreProducts.forEach(product => {
        const productHTML = `
            <div class="product-item">
                <div class="img">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <h3>${product.name}</h3>
                <p>Discover our exquisite collection of accessories</p>
                <div class="buttons">
                    <button onclick="addToCart('${product.name}', ${product.price})">BUY NOW</button>
                    <span>Price: ${product.price} pounds</span>
                </div>
            </div>
        `;
        productsContainer.insertAdjacentHTML("beforeend", productHTML);
    });
    const seeMoreButton = document.querySelector(".inline-button");
    seeMoreButton.textContent = "No More Products";
    seeMoreButton.disabled = true;
}

document.querySelector(".contact-form").addEventListener("submit", function (event) {
    event.preventDefault(); 
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();
    if (!email || !subject || !message) {
        alert("Please fill in all fields.");
        return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }

    alert("Your message has been sent successfully!");
    console.log("Form Data:", { email, subject, message });

    this.reset();
});