require('dotenv').config(); // Add this line to load environment variables
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const RegisterM = require('./model/ResisterModel');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log('Connected to MongoDB');
})
.catch((err) => {
    console.error('Error connecting to MongoDB', err);
});

app.post('/register', async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ success: false, message: 'All fields required' });
  }

  try {
    const newUser = new RegisterM({ name, email, password });
    await newUser.save();
    res.status(201).json({ success: true, message: 'User registered successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Error registering user' });
  }
});

app.post('/login', async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ success: false, message: 'Email and password are required' });
    }
    try {
        const user = await RegisterM.findOne({ email, password });
        if (user) {
            return res.status(200).json({ success: true, message: 'Login successful' });    
        } else {
            return res.status(401).json({ success: false, message: 'Invalid email or password' });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Error during login' });
    }   
});


// Updated /count route to include database name
app.get('/count', async (req, res) => {
    try {
       
        const dbName = mongoose.connection.name;

        // Count documents in RegisterM collection
        const count = await RegisterM.countDocuments();

        // Send database name + count
        console.log(`Database: ${dbName}, Collection: registers, Count: ${count}`);
        res.json({ database: dbName, collection: 'registers', count });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Error counting documents' });
    }
});


app.listen(process.env.PORT || 5001, () => {
    console.log(`Server is running on port ${process.env.PORT || 5001}`);
});
