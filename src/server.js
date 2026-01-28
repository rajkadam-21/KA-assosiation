const dotenv = require('dotenv');
dotenv.config();

const server = require('./app');
const connectDB = require('./config/db');
const runPenaltyJob = require("./jobs/penalty.job");
const PORT = process.env.PORT;

const startServer = async () => {
   try {

    await connectDB();
     server.listen(PORT , () =>{
         console.log(`server listing on port ${PORT}` )
     })
 }
    catch (error) {
    console.log("Error to start server :", error)
   }
};

startServer();
runPenaltyJob();