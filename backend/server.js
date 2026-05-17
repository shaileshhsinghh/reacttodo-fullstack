require('dotenv').config();
const express = require('express');
const app = express();
const {errorhandler , notfound} = require('./src/middleware/errorhandler');
const connectDB = require('./src/db/dbconnection');
const userroutes = require('./src/router/userroutes');
const cors = require('cors');


connectDB();
app.use(express.json());
app.use(cors());
app.use('/api',userroutes);
app.use(notfound);


app.use(errorhandler);

app.listen(process.env.PORT,()=>{
    console.log(`Server running on port ${process.env.PORT}`);
});