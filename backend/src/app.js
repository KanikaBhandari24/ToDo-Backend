import express from 'express';
import todoRoute from './routes/todo.route.js';

const app = express();

app.use(express.json({limit:'100kb'}));
app.use(express.urlencoded({extended:true,limit:'100kb'}));


//ROUTE USAGE HERE

app.use("/api/v1/todo", todoRoute);

export default app;