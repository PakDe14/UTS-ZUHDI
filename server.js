// Import library utama
const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

// Middleware global
app.use(cors());
app.use(express.json()); // Supaya bisa baca body JSON dari request

// Import semua routes (pastikan path sesuai folder kamu)
const bookRouter = require('./routes/books'); // contoh tambahan
const usersRouter = require('./routes/users.routes');
const buyersRouter = require('./routes/buyers.routes');
const productsRouter = require('./routes/products.routes');
const vouchersRouter = require('./routes/vouchers.routes');
const ordersRouter = require('./routes/orders.routes');
const detailOrdersRouter = require('./routes/detailOrders.routes');
const ratingsRouter = require('./routes/ratings.routes');

// Pasang router ke endpoint masing-masing
app.use('/books', bookRouter);
app.use('/users', usersRouter);
app.use('/buyers', buyersRouter);
app.use('/products', productsRouter);
app.use('/vouchers', vouchersRouter);
app.use('/orders', ordersRouter);
app.use('/detailOrders', detailOrdersRouter);
app.use('/ratings', ratingsRouter);

// Route default (tes server)
app.get('/', (req, res) => {
  res.send('✅ Server ZuhdiJS berjalan dengan baik!');
});

// Middleware untuk handle error global (opsional tapi disarankan)
app.use((err, req, res, next) => {
  console.error('❌ Terjadi error:', err.message);
  res.status(500).json({ error: 'Terjadi kesalahan pada server', message: err.message });
});

// Jalankan server
app.listen(port, () => {
  console.log(`🚀 Server ZuhdiJS berjalan di http://localhost:${port}`);
});
