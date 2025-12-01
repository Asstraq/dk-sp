const express = require ('express')
const cors = require('cors')
const app = express()
const morgan = require( 'morgan' )
const dotenv = require ('dotenv')
const routes = require('./routes/routes')
const authRoutes = require('./routes/authRoutes')
const userRoute = require('./routes/userRoute')
const connectDb = require("./config/db")
const restaurantRoutes = require('./routes/restaurantRoutes')
const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');

app.use(express.json())
//routes
// url => http://localhost:8080
app.use('/api/v1/test',require('./routes/routes'))
app.use('/api/v1/auth',require('./routes/authRoutes'))
app.use('/api/v1/user', require('./routes/userRoute'))
app.use('/api/v1/restaurant',require('./routes/restaurantRoutes'))
app.use('/api/v1/menus', require('./routes/menuRoutes'))
app.get('/', (req,res)=>{
    return res.status(200).send("<h1>Welecome to food Server  app api base project</h1>")
});

// Swagger setup
const swaggerDocument = YAML.load('./api-server/swagger.yaml');
const authPaths = YAML.load('./api-server/auth.yaml');
const userPaths = YAML.load('./api-server/users.yaml');
const restaurantPaths = YAML.load('./api-server/restaurants.yaml');
const menuPaths = YAML.load('./api-server/menus.yaml');

// Merge paths
swaggerDocument.paths = {
  ...swaggerDocument.paths,
  ...authPaths.paths,
  ...userPaths.paths,
  ...restaurantPaths.paths,
  ...menuPaths.paths,
};

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

//dot configuration

dotenv.config()

//DBConnection
connectDb()

//middlewares

app.use(cors())
app.use(morgan('dev'))
app.use(express.json());



// Port

const PORT = process.env.PORT

//listen

app.listen(PORT,()=>{
    console.log(`Server running on ${PORT}`)
    console.log(`Swagger docs: http://localhost:${PORT}/api-docs`);
});
