const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const methodOverride = require('method-override');

const app = express();

app.set('view engine', 'ejs');
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(methodOverride('_method')); // Hỗ trợ override method thành PUT/DELETE

// Kết nối DB
const mongoURI = 'mongodb+srv://giakiet_db_user:1234123121@cluster01.w2orfa8.mongodb.net/?appName=Cluster01'; 
mongoose.connect(mongoURI)
  .then(() => console.log('Đã kết nối DB!'))
  .catch(err => console.error('Lỗi DB:', err));

// Định tuyến
app.use('/api', require('./routes/api')); // Level 1 (Postman/Thunder Client)
app.use('/', require('./routes/web'));    // Level 2 & 3 (Giao diện web)

app.listen(3000, () => console.log('Server chạy tại http://localhost:3000'));