const path = require('path');
const express = require('express'); 
//const expressHbs = require('express-handlebars');
const adminRoutes = require('./Routes/admin');
const shopRoutes = require('./Routes/shop');
const errorController = require('./controllers/error');
const sequelize = require('./utils/database');
const Product = require('./models/product');
const User = require('./models/user');
const Cart = require('./models/cart');
const CartItem = require('./models/cart-item');
const Order = require('./models/order');
const OrderItem = require('./models/order-item');


// 1. Initialize express FIRST
const app = express();



// 3: PUG SETUP 
app.set('view engine', 'ejs');
app.set('views', 'views');

// 4. Middleware and Body Parser
const bodyParser = require('body-parser');
app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));

// 4.1 Middleware to get user
app.use((req, res, next) => {
    User.findByPk(1)
    .then(user => {
        req.user = user;
        next();
    })
    .catch(err => {
        next();
    });
});

// 5. Routes import and usage


app.use('/admin', adminRoutes);
app.use(shopRoutes);

// 6. 404 Error Handler
app.use(errorController.error404);



// 7. Database connection and server start
Product.belongsTo(User, { constraints: true, onDelete: 'CASCADE' });
User.hasMany(Product);
User.hasOne(Cart);
Cart.belongsTo(User);
Cart.belongsToMany(Product, { through: CartItem });
Product.belongsToMany(Cart, { through: CartItem });
Order.hasMany(User);
User.hasMany(Order);
Order.belongsToMany(Product, { through: OrderItem });

sequelize.sync({force: true})

.then(result => {
    return User.findByPk(1);
})
.then(user=>{
    if (!user) {
        return User.create({ name: 'Emmanuel', email: 'emmanuel@example.com' });
    }
    return user;
})
.then(user => {
    return user.createCart();
})
.then(cart => {
   return app.listen(3000);
    
})
.catch(err => {
    console.error(err);
});

