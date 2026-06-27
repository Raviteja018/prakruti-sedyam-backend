require('dotenv').config();
const express = require('express');
const cors = require('cors');
const authRouter = require('./routes/authRoutes');
const { categoryRouter } = require('./routes/categoryRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send("Backend is running")
});

app.use('/api/auth', authRouter);
app.use('/api', categoryRouter);
const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on PORT: ${PORT}`)
})







