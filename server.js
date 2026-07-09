require('dotenv').config();

const app = require('./src/app');
const connectDB = require('./src/config/database');

const PORT = process.env.PORT || 5000;

connectDB();

app.listen(PORT, () => {
    console.log(`server running on port ${PORT}`);
});


/*
Route → Map URL to controller. 
Controller → Handle request and response.
Service  → Business logic.
Repository  → Database operations.
*/



/*
 how architecture works ->

 → postman hits the route → route calls controller → controller calls service 
 → service calls repository → repository interacts with database and returns data to service 
 → service returns data to controller → controller sends response to postman.


 → visual flow:

Postman

↓

Route

↓

Controller

↓

Service

↓

Repository

↓

MongoDB

↓

Repository

↓

Service

↓

Controller

↓

Postman
*/


/*
connecting MoongoDB with Mongoose and using Mongoose model to interact with MongoDB.

Postman
    ↓
Route
    ↓
Controller
    ↓
Service
    ↓
Repository
    ↓
Mongoose Model
    ↓
MongoDB
 */