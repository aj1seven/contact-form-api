require('dotenv').config();

const express = require('express');
const cors = require('cors');
const sequelize = require('./config/database');


const app = express();

app.use(cors());
app.use(express.json());

app.use("/", (req, res) => {
    res.send("Contact Form API is running");
})

sequelize.authenticate()
    .then(() => console.log('Database connected...'))
    .catch(err => console.error("Database connection error: ", err));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

