// DREAM SWEET BAKERY - JAVASCRIPT

const items = [
    {
        name: "Chocolate Cake",
        price: 450,
        image: "photo-1578985545062-69928b1d9587"
    },
    {
        name: "Strawberry Cupcake",
        price: 80,
        image: "photo-1486427944299-d1955d23e34d"
    },
    {
        name: "Chocolate Cookies",
        price: 120,
        image: "photo-1499636136210-6f4ee915583e"
    },
    {
        name: "Cream Pastry",
        price: 100,
        image: "photo-1488477181946-6428a0291777"
    },
    {
        name: "Sweet Donuts",
        price: 90,
        image: "photo-1551024506-0bccd828d307"
    },
   {
    name: "Ice Cream",
    price: 150,
    image: "photo-1563805042-7684c019e1cb"
},
{
    name: "Macarons",
    price: 180,
    image: "photo-1569864358642-9d1684040f43"
},
{
    name: "Chocolate Brownie",
    price: 110,
    image: "photo-1606313564200-e75d5e30476c"
},
    {
        name: "Cheese Cake",
        price: 250,
        image: "photo-1533134242443-d4fd215305ad"
    },
    {
        name: "Waffles",
        price: 160,
        image: "photo-1562376552-0d160a2f238d"
    },
    {
        name: "Chocolate Pudding",
        price: 130,
        image: "photo-1488477181946-6428a0291777"
    },
    {
        name: "Birthday Cake",
        price: 650,
        image: "photo-1464349095431-e9a21285b5f3"
    }
];


// HTML ELEMENTS

const products = document.getElementById("products");
const search = document.getElementById("search");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const total = document.getElementById("total");
const checkoutTotal = document.getElementById("checkoutTotal");


// SHOPPING CART

let cart = [];


// DISPLAY PRODUCTS

// DISPLAY PRODUCTS WITH DETAILS BUTTON

function showProducts(list) {

    products.innerHTML = "";

    if (list.length === 0) {
        products.innerHTML = "<p>No desserts found!</p>";
        return;
    }

    list.forEach((item) => {

        const card = document.createElement("div");
        card.className = "card";

        const img = document.createElement("img");

        img.src =
        `https://images.unsplash.com/${item.image}?auto=format&fit=crop&w=500&q=80`;

        img.alt = item.name;

        const name = document.createElement("h3");
        name.textContent = item.name;

        const price = document.createElement("p");
        price.className = "price";
        price.textContent = "₹" + item.price;

        const rating = document.createElement("p");
        rating.textContent = "⭐ 4.5 / 5 (Demo Rating)";

        const detailsBtn = document.createElement("button");
        detailsBtn.textContent = "View Details 👀";

        detailsBtn.addEventListener("click", () => {
            openDetails(item);
        });

        const addBtn = document.createElement("button");
        addBtn.textContent = "Add to Cart 🛒";

        addBtn.addEventListener("click", () => {
            addToCart(item);
        });

        card.append(
            img,
            name,
            price,
            rating,
            detailsBtn,
            addBtn
        );

        products.appendChild(card);

    });
}
// PRODUCT INFORMATION

const productDetails = {

    "Chocolate Cake": {
        description: "Rich and creamy chocolate cake.",
        ingredients: ["Wheat Flour", "Cocoa Powder", "Sugar", "Butter", "Milk", "Chocolate Ganache"],
        allergens: "Wheat and Milk. Check the actual recipe for Egg and Nut content.",
        process: ["Mix flour, cocoa and other ingredients.", "Prepare the cake batter.", "Bake until fully cooked.", "Cool and decorate with chocolate ganache."],
        rating: "4.5",
        reviews: ["Priya: Very tasty cake! ⭐⭐⭐⭐⭐", "Arun: Nice chocolate flavour! ⭐⭐⭐⭐"]
    },

    "Strawberry Cupcake": {
        description: "Soft cupcake with strawberry flavour.",
        ingredients: ["Wheat Flour", "Sugar", "Butter", "Milk", "Strawberry"],
        allergens: "Wheat and Milk. Check recipe for Egg and other allergens.",
        process: ["Prepare cupcake batter.", "Bake in cupcake moulds.", "Cool completely.", "Add strawberry cream decoration."],
        rating: "4.5",
        reviews: ["Divya: Beautiful cupcakes! ⭐⭐⭐⭐⭐", "Ravi: Lovely taste! ⭐⭐⭐⭐"]
    },

    "Chocolate Cookies": {
        description: "Crunchy cookies with chocolate pieces.",
        ingredients: ["Wheat Flour", "Butter", "Sugar", "Cocoa Powder", "Chocolate Chips"],
        allergens: "Wheat and Milk. Check recipe for Egg and Nuts.",
        process: ["Mix flour, butter and sugar.", "Add chocolate chips.", "Shape the cookies.", "Bake until cooked and cool."],
        rating: "4.4",
        reviews: ["Meena: Crispy and delicious! ⭐⭐⭐⭐⭐", "Kumar: Good taste! ⭐⭐⭐⭐"]
    },

    "Cream Pastry": {
        description: "Soft pastry with sweet cream.",
        ingredients: ["Wheat Flour", "Sugar", "Milk", "Fresh Cream", "Strawberry"],
        allergens: "Wheat and Milk. Check recipe for other allergens.",
        process: ["Bake the pastry layers.", "Cool the layers.", "Add fresh cream.", "Decorate with fruit."],
        rating: "4.5",
        reviews: ["Anu: Very soft pastry! ⭐⭐⭐⭐⭐", "Kavi: Tasty! ⭐⭐⭐⭐"]
    },

    "Sweet Donuts": {
        description: "Soft and sweet donuts.",
        ingredients: ["Wheat Flour", "Sugar", "Milk", "Butter", "Chocolate"],
        allergens: "Wheat and Milk. Check recipe for Egg and other allergens.",
        process: ["Prepare donut dough.", "Shape the donuts.", "Cook until fully done.", "Add chocolate topping."],
        rating: "4.3",
        reviews: ["Ramya: Super donuts! ⭐⭐⭐⭐⭐", "Maya: Good flavour! ⭐⭐⭐⭐"]
    },

    "Ice Cream": {
        description: "Cold and creamy dessert.",
        ingredients: ["Milk", "Cream", "Sugar", "Vanilla"],
        allergens: "Milk. Check toppings for Nuts and other allergens.",
        process: ["Mix milk, cream and sugar.", "Prepare the ice cream mixture.", "Freeze under suitable conditions.", "Serve chilled."],
        rating: "4.6",
        reviews: ["Priya: So creamy! ⭐⭐⭐⭐⭐", "Arun: Loved it! ⭐⭐⭐⭐"]
    },

    "Macarons": {
        description: "Colourful French-style sweet treats.",
        ingredients: ["Almond Flour", "Sugar", "Egg Whites", "Filling Cream"],
        allergens: "Almonds and Egg. Check filling ingredients.",
        process: ["Prepare almond and sugar mixture.", "Fold in whipped egg whites.", "Pipe and bake the shells.", "Fill and assemble."],
        rating: "4.5",
        reviews: ["Nila: Beautiful and tasty! ⭐⭐⭐⭐⭐", "Sara: Excellent! ⭐⭐⭐⭐"]
    },

    "Chocolate Brownie": {
        description: "Soft and rich chocolate brownie.",
        ingredients: ["Wheat Flour", "Cocoa Powder", "Sugar", "Butter", "Chocolate"],
        allergens: "Wheat and Milk. Check recipe for Egg and Nuts.",
        process: ["Melt chocolate and butter.", "Mix with other ingredients.", "Pour into a baking tray.", "Bake, cool and cut into pieces."],
        rating: "4.7",
        reviews: ["Vijay: Very chocolaty! ⭐⭐⭐⭐⭐", "Rani: Wonderful taste! ⭐⭐⭐⭐"]
    },

    "Cheese Cake": {
        description: "Creamy and smooth cheesecake.",
        ingredients: ["Cream Cheese", "Sugar", "Biscuit Crumbs", "Butter", "Cream"],
        allergens: "Milk and Wheat. Check the recipe for other allergens.",
        process: ["Prepare the biscuit base.", "Mix cream cheese and sugar.", "Add the filling.", "Bake or chill according to recipe."],
        rating: "4.6",
        reviews: ["Abi: So creamy! ⭐⭐⭐⭐⭐", "Priya: Loved it! ⭐⭐⭐⭐"]
    },

    "Waffles": {
        description: "Golden waffles with sweet toppings.",
        ingredients: ["Wheat Flour", "Milk", "Sugar", "Butter", "Toppings"],
        allergens: "Wheat and Milk. Check recipe for Egg and Nuts.",
        process: ["Prepare waffle batter.", "Pour into waffle maker.", "Cook until golden.", "Add desired toppings."],
        rating: "4.4",
        reviews: ["Kavi: Crispy and tasty! ⭐⭐⭐⭐⭐", "Ravi: Nice! ⭐⭐⭐⭐"]
    },

    "Chocolate Pudding": {
        description: "Smooth chocolate dessert.",
        ingredients: ["Milk", "Cocoa Powder", "Sugar", "Corn Flour", "Chocolate"],
        allergens: "Milk. Check the recipe and toppings for other allergens.",
        process: ["Mix cocoa and other ingredients.", "Cook while stirring.", "Pour into serving cups.", "Cool and chill."],
        rating: "4.5",
        reviews: ["Meena: Delicious! ⭐⭐⭐⭐⭐", "Anu: Very smooth! ⭐⭐⭐⭐"]
    },

    "Birthday Cake": {
        description: "Beautiful cake for special celebrations.",
        ingredients: ["Wheat Flour", "Sugar", "Butter", "Milk", "Cream", "Cake Decoration"],
        allergens: "Wheat and Milk. Check recipe for Egg, Nuts and decorations.",
        process: ["Prepare and bake cake layers.", "Cool the cake.", "Apply cream between layers.", "Decorate and pack carefully."],
        rating: "4.8",
        reviews: ["Divya: Perfect birthday cake! ⭐⭐⭐⭐⭐", "Raja: Beautiful design! ⭐⭐⭐⭐"]
    }
};


// OPEN PRODUCT DETAILS

function openDetails(item) {

    const info = productDetails[item.name];

    if (!info) {
        alert("Product details are not available.");
        return;
    }

    const modal = document.getElementById("productModal");
    const content = document.getElementById("productInfo");

    content.innerHTML = `
        <img
            class="detail-image"
            src="https://images.unsplash.com/${item.image}?auto=format&fit=crop&w=800&q=85"
            alt="${item.name}"
        >

        <h2>${item.name}</h2>

        <p class="detail-price">₹${item.price}</p>

        <p class="detail-rating">
            ⭐ ${info.rating} / 5 (Demo Rating)
        </p>

        <div class="detail-block">
            <h3>About This Dessert ❤️</h3>
            <p>${info.description}</p>
        </div>

        <div class="detail-block">
            <h3>🥛 Ingredients Used</h3>
            <ul>
                ${info.ingredients.map(x => `<li>${x}</li>`).join("")}
            </ul>
        </div>

        <div class="detail-block">
            <h3>⚠️ Allergen Information</h3>
            <p>${info.allergens}</p>
        </div>

        <div class="detail-block">
            <h3>👩‍🍳 Preparation Process</h3>
            <ol>
                ${info.process.map(x => `<li>${x}</li>`).join("")}
            </ol>
        </div>

        <div class="detail-block">
            <h3>🧪 Preservatives & Food Information</h3>
            <p>
                No verified laboratory or supplier information
                is available in this demo. Please confirm the
                actual ingredients, additives, preservatives
                and food safety details with the bakery before
                publishing this information.
            </p>
        </div>

        <div class="detail-block">
            <h3>⭐ Customer Reviews (Demo)</h3>
            ${info.reviews.map(x => `<div class="review-item">${x}</div>`).join("")}
        </div>

        <button class="detail-add" onclick="addToCartFromDetails('${item.name}')">
            Add to Cart 🛒
        </button>
    `;

    modal.style.display = "flex";
}


// ADD TO CART FROM DETAILS

function addToCartFromDetails(name) {

    const item = items.find(x => x.name === name);

    if (item) {
        addToCart(item);
        closeDetails();
    }

}


// CLOSE POPUP

function closeDetails() {

    document.getElementById("productModal").style.display = "none";

}


// CLOSE WHEN CLICKING OUTSIDE

document.getElementById("productModal").addEventListener("click", function(event) {

    if (event.target === this) {
        closeDetails();
    }

});

// UPDATE CART

function updateCart() {

    cartItems.innerHTML = "";

    let count = 0;
    let amount = 0;

    if (cart.length === 0) {

        cartItems.innerHTML =
            '<p class="empty">Your cart is empty!</p>';

    }

    cart.forEach((item, index) => {

        count += item.quantity;
        amount += item.price * item.quantity;

        const row = document.createElement("div");
        row.className = "cart-row";

        const name = document.createElement("span");
        name.textContent = item.name;

        const price = document.createElement("span");
        price.textContent =
            "₹" + item.price + " × " + item.quantity;

        const decrease = document.createElement("button");
        decrease.textContent = "−";

        decrease.addEventListener("click", () => {
            changeQuantity(index, -1);
        });

        const increase = document.createElement("button");
        increase.textContent = "+";

        increase.addEventListener("click", () => {
            changeQuantity(index, 1);
        });

        const remove = document.createElement("button");
        remove.textContent = "Remove";

        remove.addEventListener("click", () => {
            cart.splice(index, 1);
            updateCart();
        });

        row.append(
            name,
            price,
            decrease,
            increase,
            remove
        );

        cartItems.appendChild(row);

    });

    cartCount.textContent = count;
    total.textContent = amount;
    checkoutTotal.textContent = amount;

}


// CHANGE QUANTITY

function changeQuantity(index, change) {

    cart[index].quantity += change;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    updateCart();

}


// SEARCH DESSERTS

search.addEventListener("input", () => {

    const value = search.value.toLowerCase();

    const filtered = items.filter(item =>
        item.name.toLowerCase().includes(value)
    );

    showProducts(filtered);

});


// CHECKOUT

const orderForm = document.getElementById("orderForm");
const confirmation = document.getElementById("confirmation");

orderForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (cart.length === 0) {
        alert("Please add desserts to your cart first!");
        return;
    }

    const name =
        document.getElementById("customerName").value;

    const phone =
        document.getElementById("phone").value;

    const address =
        document.getElementById("address").value;

    const payment =
        document.getElementById("payment").value;

    const amount = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    confirmation.style.display = "block";

    confirmation.innerHTML = `
        <h2>🎉 Order Details Submitted!</h2>
        <p>Thank you, ${name}!</p>
        <p>Mobile: ${phone}</p>
        <p>Delivery Address: ${address}</p>
        <p>Payment Method: ${payment}</p>
        <h3>Total Amount: ₹${amount}</h3>
        <p>This is a demo order confirmation.</p>
    `;

    cart = [];
    updateCart();
    orderForm.reset();

    confirmation.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});


// SCROLL REVEAL ANIMATION

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

}, {
    threshold: 0.12
});

document.querySelectorAll(".reveal").forEach(section => {
    observer.observe(section);
});
function addToCart(item) {

    let existing = cart.find(
        product => product.name === item.name
    );

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            ...item,
            quantity: 1
        });
    }

    updateCart();

    alert(item.name + " Added to Cart!");
}
function updateCart() {

    let cartItems = document.getElementById("cartItems");
    let cartCount = document.getElementById("cartCount");
    let total = document.getElementById("total");
    let checkoutTotal = document.getElementById("checkoutTotal");

    cartItems.innerHTML = "";

    let count = 0;
    let amount = 0;

    cart.forEach((item, index) => {

        count += item.quantity;
        amount += item.price * item.quantity;

        cartItems.innerHTML += `
            <div class="cart-row">
                <span>${item.name}</span>
                <span>₹${item.price}</span>
                <span>Qty: ${item.quantity}</span>
                <button onclick="removeCartItem(${index})">
                    Remove
                </button>
            </div>
        `;
    });

    if (cart.length === 0) {
        cartItems.innerHTML = "Your cart is empty!";
    }

    cartCount.innerText = count;
    total.innerText = amount;
    checkoutTotal.innerText = amount;
}
const addBtn = document.createElement("button");

addBtn.innerText = "Add to Cart 🛒";

addBtn.onclick = function() {
    addToCart(item);
};

card.appendChild(addBtn);
// FIRST DISPLAY

showProducts(items);
updateCart();