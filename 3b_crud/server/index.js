const express = require('express')
const app = express();
const cors = require('cors')
const userRoutes = require('./routes')

app.use(cors())
app.use(express.json())
app.use('/api', userRoutes);

app.listen(5000, () => console.log('Listening in Port 5000'))