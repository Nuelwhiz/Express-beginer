const path = require('path');
const express = require('express'); 
//const expressHbs = require('express-handlebars');
const adminRoutes = require('./Routes/admin');
const shopRoutes = require('./Routes/shop');
const errorController = require('./controllers/error');
const sequelize = require('./utils/database');


// 1. Initialize express FIRST
const app = express();



// 3: PUG SETUP 
app.set('view engine', 'ejs');
app.set('views', 'views');

// 4. Middleware and Body Parser
const bodyParser = require('body-parser');
app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));

// 5. Routes import and usage


app.use('/admin', adminRoutes);
app.use(shopRoutes);

// 6. 404 Error Handler
app.use(errorController.error404);


// 7. Database connection and server start
sequelize.sync()
.then(result => {
    console.log(result);
    app.listen(3000);

})
.catch(err => {
    console.error(err);
});

