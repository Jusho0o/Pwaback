const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const productRoutes = require('./routes/product.routes');
const { swaggerUi, swaggerSpec } = require('./config/swagger');   // ← Add this

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Swagger Documentation Route
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use('/api', productRoutes);

app.get('/', (req, res) => res.send('Jusho es jt0 :D'));

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});