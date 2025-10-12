const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

// pakai path yang sesuai lokasi file router
const bookRouter = require('./routes/books'); // <-- perbaiki di sini
app.use('/books', bookRouter);

app.get('/', (req, res) => {
  res.send('Server berjalan!');
});

app.listen(port, () => {
  console.log(`Server berjalan di http://localhost:${port}`);
});
