
const Product = require('../models/product');
const path = require('../utils/path');
const mongodb = require ('mongodb')
//const Cart = require('../models/cart');

exports.getProducts = (req, res, next) => {
    Product.fetchAll()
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
     
    Product.findById(prodId)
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
Product.fetchAll()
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
    req.user.getCart()
    .then(cart => {
        return cart.getProducts()
        .then(products => {
          res.render('shop/cart', {
                path: '/cart',
                pageTitle: 'your cart page',
                products: products,
               // totalPrice: cart.totalPrice
            });   
        })
        .catch(err=> console.log(err))
    })
    .catch(err => console.log(err));
   
};

// Adding product to cart
exports.postCart = (req, res, next) => {
  const prodId = Number(req.body.productId);
  let fetchedCart;
  let newQuantity = 1;

  if (!prodId) {
    return res.redirect('/products');
  }
  req.user
    .getCart()
    .then(cart => {
      fetchedCart = cart;
      return cart.getProducts({ where: { id: prodId } });
    })
    .then(products => {
      const existingProduct = products.length > 0 ? products[0] : null;

      if (existingProduct) {
        newQuantity = existingProduct.cartItem.quantity + 1;
        return existingProduct;
      }

      return Product.findByPk(prodId);
    })
    .then(product => {
      if (!product) {
        return res.redirect('/products');
      }
      return fetchedCart.addProduct(product, {
        through: { quantity: newQuantity }
      });
    })
    .then(() => {
      res.redirect('/cart');
    })
    .catch(err => console.error(err));
};

exports.postCartDeleteProduct = (req, res, next) => {
    const prodId = req.body.productId;

    req.user.getCart()
    .then(cart => {
        return cart.getProducts({ where: { id: prodId } });
    })
    .then(products => {
        const product = products[0];
        return product.cartItem.destroy();
    })
    .then(() => {
        res.redirect('/cart');
    })
    .catch(err => console.error(err));
};

// Creating order
exports.postOrder = (req, res, next) => {
  let fetchedCart;
  req.user
    .getCart()
    .then(cart => {
      fetchedCart = cart;
      return cart.getProducts();
    })
    .then(products => {
      return req.user.createOrder().then(order => {
        return order.addProducts(
          products.map(product => {
            product.orderItem = { quantity: product.cartItem.quantity };
            return product;
          })
        );
      });
    })
    .then(() => {
      return fetchedCart.setProducts(null);
    })
    .then(() => {
      res.redirect('/orders');
    })
    .catch(err => console.error(err));
};
/* exports.postOrder = (req, res, next) => {
    let fetchedCart;
    req.user.getCart()
    .then(cart => {
        fetchedCart = cart;
        return cart.getProducts()
    })
    .then(products => {
        //console.log(products);
        req.user.createOrder()
        .then(order=>{
            return order.addProducts(products.map(product => {
                product.orderItem = { quantity: product.cartItem.quantity };
                return product;
            }))
        })
        .catch(err => console.error(err));
    })
    .then(result => {
        return fetchedCart.setProducts(null);
    })
    .then(result => {
        res.redirect('/orders');
    })
    .catch(err => console.error(err));
}; */


// Getting orders
/* exports.getOrder = (req, res, next) => {

    req.user.getOrders()
    .then(orders => {
        res.render('shop/orders', {
            path: '/orders',
            pageTitle: 'your order page',
            orders: orders
        });
    })
    .catch(err => console.error(err));
}; */

exports.getOrder = (req, res, next) => {
  req.user
    .getOrders({ include: ['products'] })
    .then(orders => {
      res.render('shop/orders', {
        path: '/orders',
        pageTitle: 'your order page',
        orders: orders
      });
    })
    .catch(err => console.error(err));
};

// Checkout
exports.getCheckout = (req, res, next) => {
    res.render('shop/checkout', {
        path: '/checkout',
        pageTitle: 'your checkout page'
    });
};
