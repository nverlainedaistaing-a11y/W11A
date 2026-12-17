
/***Creation of three product objects */
const products = [
    {
        name: "Laptop",
        description: "A powerful laptop for work.",
        image_url: "images/laptop.jpg"
    },
    {
        name: "Smartphone",
        description: "A modern smartphone.",
        image_url: "images/phone.jpg"
    },
    {
        name: "Headphones",
        description: "High-quality wireless sound.",
        image_url: "images/headphones.jpg"
    }
];


/* Displaying my products on the home page*/
const container = document.getElementById("products");

if (container) {
    products.forEach((product, index) => {
        container.innerHTML += `
            <div class="card">
                <img src="${product.image_url}" alt="${product.name}">
                <h2>${product.name}</h2>
                <p>${product.description}</p>
                <button onclick="selectProduct(${index})">
                    Select
                </button>
            </div>
        `;
    });
}


/* BONUS: Read selected products */
function getSelection() {
    const cookie = document.cookie.split("; ")
        .find(row => row.startsWith("selection="));

    if (!cookie) return [];

    const data = JSON.parse(decodeURIComponent(cookie.slice(10)));

    return Array.isArray(data) ? data : [data];
}


/* Save array in cookie */
function saveSelection(items) {
    document.cookie = "selection=" +
        encodeURIComponent(JSON.stringify(items)) +
        "; path=/; max-age=86400";
}


/**** Saving my selected product in a cookie*/
/* Add a product */
function selectProduct(index) {
    const items = getSelection();

    items.push(products[index]);
    saveSelection(items);

    document.getElementById("message").textContent =
        products[index].name + " selected!";
}


/* Reading the cookie and displaying my selection*/
/* Display selected products */
function displaySelection() {
    const selection = document.getElementById("selection");

    if (!selection) return;

    selection.innerHTML = getSelection().map((product, index) => `
        <div class="card">
            <img src="${product.image_url}" alt="${product.name}">
            <h2>${product.name}</h2>
            <p>${product.description}</p>
            <button onclick="deleteProduct(${index})">
                Delete
            </button>
        </div>
    `).join("") || "Please select a product on the home page.";
}


/* Delete a product */
function deleteProduct(index) {
    const items = getSelection();

    items.splice(index, 1);
    saveSelection(items);
    displaySelection();
}

displaySelection();
