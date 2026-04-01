import express from 'express';
import bodyParser from 'body-parser';
import mongoose from 'mongoose';
import userRouter from './routes/userRouter.js';
import productRouter from "./routes/productRouter.js";
import jwt from 'jsonwebtoken';

const app = express();

// Body Parser Middleware
app.use(bodyParser.json());

// JWT Middleware
app.use((req, res, next) => {
    const tokenString = req.headers.authorization;
    if(tokenString != null){
        const token = tokenString.replace('Bearer ', '');

        jwt.verify(token, 'Password987', (err, decoded) => {
            if(err){
                res.status(401).json({message: "Invalid token"});
            }else{
                req.user = decoded;
                next();
            }
        });
    }
    else{
        next();
    }
})

//Start server & Port
app.listen(3003, () => {
    console.log('Server is running on port 3003');
});

//Connect to MongoDB
mongoose.connect('mongodb+srv://db_admin:Changeme123@cluster0.w2fpcfq.mongodb.net/?appName=Cluster0')
.then(() => {
    console.log('Connected to MongoDB');
})
.catch((error) => {
    console.error('Error connecting to MongoDB:', error);
})

//Routes
app.use('/users', userRouter);
app.use("/products", productRouter);


