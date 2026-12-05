
const Product = require('../models/product');
const path = require('../utils/path');
const Cart = require('../models/cart');

exports.getProducts = (req, res, next) => {
    Product.findAll()
    .then(products => {
 res.render('shop/product-list', {
            prods: products,
            pageTitle: 'all product',
            path: '/products',
        });
    }).catch(err => {
        console.error(err);
    });
};

// Getting product by ID
exports.getProduct = (req, res, next) => {
    const prodId = req.params.productId;
   /*  Product.findAll({ where: { id: prodId } })
    .then(products => {
       res.render('shop/product-detail', {
            product: products[0],
            pageTitle: products[0].title,
            path: '/products'  
        });
    })
    .catch(err => {
        console.error(err);
    }); */
     
    Product.findByPk(prodId)
    .then(product =>{
            res.render('shop/product-detail', {
            product: product,
            pageTitle: product.title,
            path: '/products'
        });
    } )
    .catch(err => {
        console.error(err);
    }) 
};

exports.getIndex = (req, res, next) => {
Product.findAll()
.then(products => {
 res.render('shop/index', {
            prods: products,
            pageTitle: 'Shop',
            path: '/',
        });
})
.catch(err => {
    console.error(err);
});
   

    
};

// Getting cart products
exports.getCart = (req, res, next) => {
    Cart.getCart(cart => {
        Product.fetchAll(products => {
            const cartProducts = [];

            for (const product of products) {
                const cartProductData = cart.products.find(
                    prod => prod.id === product.id
                );

                if (cartProductData) {
                    cartProducts.push({
                        productData: product,
                        qty: cartProductData.qty
                    });
                }
            }

            res.render('shop/cart', {
                path: '/cart',
                pageTitle: 'your cart page',
                products: cartProducts,
                totalPrice: cart.totalPrice
            });
        });
    });
};

// Adding product to cart
exports.postCart = (req, res, next) => {
    const prodId = req.body.productId;

    Product.findId(prodId, product => {
        if (!product) {
            return res.redirect('/products');
        }

        Cart.addProduct(prodId, product.price);

        res.redirect('/cart');
    });
};

// Getting orders
exports.getOrder = (req, res, next) => {
    res.render('shop/orders', {
        path: '/orders',
        pageTitle: 'your order page'
    });
};

// Checkout
exports.getCheckout = (req, res, next) => {
    res.render('shop/checkout', {
        path: '/checkout',
        pageTitle: 'your checkout page'
    });
};
