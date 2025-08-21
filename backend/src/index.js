import connectDB from "./database/db.connect.js";
import dotenv from 'dotenv';
import app from "./app.js";
dotenv.config();
connectDB()
.then(()=>{
    console.log(`Good to go...`);
    app.listen(process.env.PORT, () => {
        console.log(`Server is running on port ${process.env.PORT}`);
    });
})
.catch(error=>{
    console.log(error?.message);  
})