//menu code of shop section

const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector("nav");

menuBtn.addEventListener("click", () => {
    nav.classList.toggle("active");
});

//code of product

const products = [
//men shoes

 {
name:'adidas gazelle',
price:120,
category:'men',
img:'images/adidas gazelle img.jpg',
 },

 {
name:'adidas samba',
price: 130,
category:'men',
img:'images/adidas samba img.jpg',
 },

 {
name:'adidas sneakers',
price:100,
category:'men',
img:'images/adidas sneakers img.jpg',
 },
 {
name:'adidas superstar',
price:120,
category:'men',
img:'images/adidas superstar img.jpg',
 },

 {
name:'adidas ultraboost',
price:125,
category:'men',
img:'images/adidas ultraboost img.jpg',
 },
 {
name:'nike air forec',
price:125,
category:'men',
img:'images/nike air force img.jpg',
 },

 


  {
name:'nike air dunk low',
price:140,
category:'men',
img:'images/nike air dunk low img.jpg',
 },

  {
name:'nike air max DN',
price:135,
category:'men',
img:'images/nike air max dn img.jpg',
 },

  {
name:'nike air max',
price:120,
category:'men',
img:'images/nike air max img.jpg',
 },

  {
name:'nike pegasus 41',
price:115,
category:'men',
img:'images/nike pegasus 41 img.jpg',
 },

   
//women shoes
 
 {
name:'new balance327',
price:100,
category:'women',
img:'images/new balance 327 img.jpg',
 },

 

 {
name:'nike air force1',
price:100,
category:'women',
img:'images/nike air force 1 img.jpg',
 },

 
 {
name:'adidas gazelle',
price:125,
category:'women',
img:'images/adidas gazelle img.jpg',
 },

 

 {
name:'adidas samba',
price:120,
category:'women',
img:'images/adidas samba img.jpg',
 },

 

 
 {
name:'adidas superstar',
price:100,
category:'women',
img:'images/adidas superstar img.jpg',
 },

 
 {
name:'new balance327',
price:100,
category:'women',
img:'images/newbalance1 327 img.jpg',
 },

 


 {
name:'adidas gazelle lo pro',
price:140,
category:'women',
img:'images/adidas gazelle lopro img.jpg',
 },

 

 {
name:'nike blazer',
price:120,
category:'women',
img:'images/nike blazer img.jpg',
 },

 

 {
name:'adidas tokyo mary jane',
price:125,
category:'women',
img:'images/adidas tokyo mary jane img.jpg',
 },

 
 {
name:'nike air max 90',
price:140,
category:'women',
img:'images/nike air max 90 img.jpg',
 },

 //kids

   
 {
name:'nike air max 270',
price:120,
category:'kids',
img:'images/nike air max 270 img.jpg',
 },

 {
name:'nike dunk low',
price:140,
category:'kids',
img:'images/nike dunk2 img.jpg',
 },

{
name:'nike revolution',
price:115,
category:'kids',
img:'images/nike revolution img.jpg',
 },

{
name:'adidas grand court',
price:140,
category:'kids',
img:'images/adidas grand court img.jpg',
 },


{
name:'adidas gazelle',
price:120,
category:'kids',
img:'images/adidas gazelle img.jpg',
 },



]
const productsContainer = document.querySelector('.products');


// ================= SHOW PRODUCTS =================

function displayProducts(productsToDisplay) {

    productsContainer.innerHTML = '';

    productsToDisplay.forEach(product => {

        const card = document.createElement('div');

        card.classList.add('product-card');

        card.innerHTML = `
            <img src="${product.img}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>$${product.price}</p>

            <button class="add-cart" data-name="${product.name}">
                Add to Cart
            </button>
        `;

        productsContainer.appendChild(card);

    });

}

displayProducts(products);


// ================= FILTER =================

const categoryButtons =
    document.querySelectorAll('.categories button');

categoryButtons.forEach(button => {

    button.addEventListener('click', () => {

        const category = button.dataset.category;

        if (category === 'all') {

            displayProducts(products);

        } else {

            const filteredProducts = products.filter(product => {

                return product.category === category;

            });

            displayProducts(filteredProducts);

        }

    });

});


// ================= CART =================

let cart = [];

const cartBox =
    document.querySelector('#cart-box');

const cartItems =
    document.querySelector('#cart-items');

const cartTotal =
    document.querySelector('#cart-total');

const closeCart =
    document.querySelector('#close-cart');

const clearCart =
    document.querySelector('#clear-cart');

const orderNow =
    document.querySelector('#order-now');


// ================= ADD TO CART =================

productsContainer.addEventListener('click', (e) => {

    if (!e.target.classList.contains('add-cart')) {
        return;
    }

    const productName =
        e.target.dataset.name;

    const product = products.find(product => {

        return product.name === productName;

    });

    if (!product) {
        return;
    }


    const existingProduct = cart.find(item => {

        return item.product.name === product.name;

    });


    if (existingProduct) {

        existingProduct.quantity++;

    } else {

        cart.push({

            product: product,

            quantity: 1

        });

    }


    renderCart();

  cartBox.classList.add('active');
document.querySelector('#shop').classList.add('cart-open');

});


// ================= RENDER CART =================

function renderCart() {

    cartItems.innerHTML = '';

    let total = 0;


    cart.forEach(item => {

        const product = item.product;

        const quantity = item.quantity;

        const productTotal =
            product.price * quantity;

        total += productTotal;


        cartItems.innerHTML += `

            <div class="cart-item">

                <img
                    src="${product.img}"
                    alt="${product.name}"
                >

                <div>

                    <h3>${product.name}</h3>

                    <p>Price: $${product.price}</p>

                    <p>Quantity: ${quantity}</p>

                    <p>Total: $${productTotal}</p>

                </div>

            </div>

        `;

    });


    cartTotal.textContent = total;

}


// ================= CLOSE CART =================

closeCart.addEventListener('click', () => {
cartBox.classList.remove('active');
 document.querySelector('#shop').classList.remove('cart-open');
    

});


// ================= CLEAR CART =================

clearCart.addEventListener('click', () => {

    cart = [];

    renderCart();

});


// ================= ORDER NOW =================

orderNow.addEventListener('click', () => {

    if (cart.length === 0) {

        alert('Your cart is empty');

        return;

    }


    let message =
        'Hello, I would like to order:%0A%0A';


    cart.forEach((item, index) => {

        const product = item.product;

        const quantity = item.quantity;

        const productTotal =
            product.price * quantity;


        message +=
            `${index + 1}. ${product.name}%0A`;

        message +=
            `Price: $${product.price}%0A`;

        message +=
            `Quantity: ${quantity}%0A`;

        message +=
            `Product Total: $${productTotal}%0A%0A`;

    });


    message +=
        `Total: $${cartTotal.textContent}`;


    const phoneNumber =
        '212613906641';


    const whatsappURL =
        `https://wa.me/${phoneNumber}?text=${message}`;


    window.open(whatsappURL, '_blank');

});
       //code of contact section
 