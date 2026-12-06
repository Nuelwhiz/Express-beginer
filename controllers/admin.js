const Product = require('../models/product');

exports.addProduct = (req, res, next) => {
    res.render('admin/edit-product', {
        pageTitle: 'Add Product',
        path: '/admin/add-product',
        editing: false,
    });
}



exports.postAddProduct = (req, res, next) => {
    const title = req.body.title;
    const imageUrl = req.body.imageUrl;
    const description = req.body.description;
    const price = req.body.price;

    const product = new Product(
        null,
        title,
        price,
        imageUrl,
        description,
    );

    req.user.createProduct({
      title: title,
      price: price,
      imageUrl: imageUrl,
      description: description ,
    })
    .then(result => {
        console.log('created Product');
        res.redirect('/admin/products');
    })
    .catch(err => {
        console.log(err);
    })  
};


//edit product
exports.getEditProduct = (req, res, next) => {
    const editMode = req.query.edit;
    if (!editMode) {
        return res.redirect('/');
    }
    const productId = req.params.productId;
    req.user.getProducts({ where: { id: productId } })
    .then(products => {
        const product = products[0];
        if (!product) {
            return res.redirect('/');
        }
        res.render('admin/edit-product', {
            pageTitle: 'Edit Product',
            path: '/admin/edit-product',
            editing: editMode,
            product: product
        });
    })
    .catch(err => {
        console.log(err);
    });
};

//post edit product
exports.postEditProduct = (req, res, next) => {
const productId = req.body.productId;
const updatedTitle = req.body.title;
const updatedImageUrl = req.body.imageUrl;
const updatedDescription = req.body.description;
const updatedPrice = req.body.price;

Product.findByPk(productId)
.then(product =>{
    product.title = updatedTitle;
    product.price = updatedPrice;
    product.description = updatedDescription;
    product.imageUrl = updatedImageUrl;
    return product.save();
})
.then(
    result => {
    console.log('product updated')
    res.redirect('/admin/products')
})
.catch(err=>console.log(err))
}

//get product in admin page
exports.getProduct = (req, res, next) => {
    req.user.getProducts()
    .then(products => {
        res.render('admin/products', {
            prods: products,
            pageTitle: 'Admin Products Page',
            path: '/admin/product'
        });
    })
    .catch(err => {
        console.log(err);
        
    })
};

exports.postDeleteProduct = (req, res, next) => {
    const productId = req.body.productId;
    Product.findByPk(productId)
    .then( product =>{
        return product.destroy();
    })
    .then(result =>{
    console.log('product deleted')
    res.redirect('/admin/products');

    })
    .catch(err=>console.log(err)
    );
}

