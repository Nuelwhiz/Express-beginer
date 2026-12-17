/* const Sequelize = require('sequelize');

const sequelize = new Sequelize('node_complete', 'root', '226148', {
    dialect: 'mysql',
    host: 'localhost'
})


module.exports = sequelize;




 */

const mongodb = require('mongodb');
const MongoClient = mongodb.MongoClient;

let _db;

const MongoConnect = callback => {

MongoClient.
connect('mongodb+srv://Emmanuel:A226148i.@cluster0.fjoqlht.mongodb.net/shop?retryWrites=true')
.then(
    client =>{
     console.log('Connected to MongoDB')
    _db = client.db();
    callback();
    }
)
.catch(
    err => console.log(err)
)
}

const getDb = () => {
    if(_db){
        return _db;
    }
    throw new Error('No database found!');
}

exports.MongoConnect = MongoConnect;
exports.getDb = getDb;