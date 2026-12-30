const Product = require('../models/product');
const {ObjectId} = require('mongodb');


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
        title,
        price,
        imageUrl,
        description,
    );


    product.save().then(result => {
        console.log('created Product');
        res.redirect('/admin/products');
    })
    .catch(err => {
        console.log(err);
    })  
};


exports.getEditProduct = (req, res, next) => {
  const editMode = req.query.edit;
  if (!editMode) {
    return res.redirect('/');
  }

  const productId = req.params.productId;

  Product.findById(productId)
    .then((product) => {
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
    .catch((err) => {
      console.error(err);
      res.redirect('/'); // avoids hanging the request on error
    });
};

//post edit product
exports.postEditProduct = (req, res, next) => {
  const productId = req.body.productId;
  const updatedTitle = req.body.title;
  const updatedImageUrl = req.body.imageUrl;
  const updatedDescription = req.body.description;
  const updatedPrice = req.body.price;

  if (!ObjectId.isValid(productId)) {
    return res.redirect('/admin/products');
  }

  Product.findById(productId)
    .then((productData) => {
      if (!productData) {
        return res.redirect('/admin/products');
      }

      const product = new Product(
        updatedTitle,
        updatedPrice,
        updatedDescription,
        updatedImageUrl,
        productId
      );

      return product.save();
    })
    .then((result) => {
      if (!result) return;
      console.log('product updated', {
        matchedCount: result.matchedCount,
        modifiedCount: result.modifiedCount
      });
      res.redirect('/admin/products');
    })
    .catch((err) => {
      console.error(err);
      res.redirect('/admin/products');
    });
};
//get product in admin page
exports.getProduct = (req, res, next) => {
    Product.fetchAll()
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

