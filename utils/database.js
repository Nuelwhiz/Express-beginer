const Sequelize = require('sequelize');

const sequelize = new Sequelize('node_complete', 'root', '226148', {
    dialect: 'mysql',
    host: 'localhost'
})


module.exports = sequelize;





/* const mysql = require('mysql2');

const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    database: 'node_complete',
    password: '226148'
})

module.exports = pool.promise(); */