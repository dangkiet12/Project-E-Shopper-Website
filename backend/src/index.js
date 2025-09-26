const express = require('express');
const app = express();
const port = 3000;
const cors = require('cors')
const path = require('path')

app.use(cors()) 

//   Xử lý JSON data
app.use(express.json());
//  // Xử lý x-www-form-urlencoded data
app.use(express.urlencoded({ extended: true }))

// cho phép truy cập vào thư mục hình ảnh(vd: localhoot:3000/uploads/ten_anh.jpg)
app.use('/public', express.static(path.join(process.cwd(), 'public')));



app.use('/api', require('./routes/api'))

app.get('/', (req, res) => {
  res.send('Hello, Express.js!');
});


app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
