const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://localhost:27017/ticketDB')
.then(() => console.log("Database/MongoDB connected"))
.catch(err => console.log(err));

const ticketRoute = require('./routes/TicketRoutes');
app.use('/api/ticket', ticketRoute);
app.listen(5000, () =>
    console.log("Server is running on port 5000")
);