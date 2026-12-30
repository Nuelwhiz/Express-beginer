const getDb = require('../utils/database').getDb;
const { ObjectId } = require('mongodb');

class Product {
  constructor(title, price, description, imageUrl, id) {
    this.title = title;
    this.price = price;
    this.description = description;
    this.imageUrl = imageUrl;
    this._id = id ? new ObjectId(id) : null;
  }

  save() {
    const db = getDb();
    const productDoc = {
      title: this.title,
      price: this.price,
      description: this.description,
      imageUrl: this.imageUrl
    };

    let dbOp;

    if (this._id) {
      dbOp = db
        .collection('products')
        .updateOne({ _id: this._id }, { $set: productDoc });
    } else {
      dbOp = db.collection('products').insertOne(productDoc);
    }

    return dbOp
      .then((result) => {
        console.log(result);
        return result;
      })
      .catch((err) => {
        console.error(err);
        throw err;
      });
  }

  static fetchAll() {
    const db = getDb();
    return db
      .collection('products')
      .find()
      .toArray()
      .then((products) => {
        return products;
      })
      .catch((err) => {
        console.error(err);
        throw err;
      });
  }

  static findById(prodId) {
    const db = getDb();
    if (!ObjectId.isValid(prodId)) {
      return Promise.resolve(null);
    }

    return db
      .collection('products')
      .find({ _id: new ObjectId(prodId) })
      .next()
      .then((product) => {
        return product;
      })
      .catch((err) => {
        console.error(err);
        throw err;
      });
  }
}

module.exports = Product;