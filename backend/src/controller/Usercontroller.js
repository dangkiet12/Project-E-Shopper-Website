const userModels = require('../models/UserModels')
const { report } = require('../routes/api')
const validateUser = require('../validation/userValidation')
const multer = require('multer')
const path = require('path')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')

//tạo người dùng mới
const CreateUser = async (req, res) => {
    const { name, email, phone, password, address, country,level } = req.body;
    const data = req.body;
    // console.log(data)
    // res.json(data);


    data.level = parseInt(data.level, 10);

    // xử lý avatar
    
    const avatarFile = req.file;
    data.avatar = avatarFile ? avatarFile.path.replace(/\\/g, '/') : '';

    const errors = validateUser(data,avatarFile);
    if (Object.keys(errors).length > 0) {
        return res.status(400).json(errors);
    }

    const errorsCheckEmail = await userModels.CheckEmail(data.email);
    if (Object.keys(errorsCheckEmail).length > 0) {
        return res.status(400).json(errorsCheckEmail);
    }

    const user = await userModels.createUser(data);
    res.json(user);
};
// Lấy thông tin toàn bộ người dùng
const getUsers = async (req, res) => {
 const users = await userModels.getUsers();
 res.json(users);
};
// lấy thông tin người dùng
const GetUser = async(req,res)=>{
    const id = parseInt(req.params.id)
    const user = await userModels.getUser(id)
    if (user) {
    res.json(user);
    } else {
    res.status(404).json({ error: 'User not found' });
    }
};
// xoá người dùng
const DeleteUser = async(req,res) =>{
    const id = parseInt(req.params.id)
    await userModels.deleteUser(id)
    res.json({ message: 'User deleted' })
}
// Tạo JWT
function createJWT(id, name , level) {
  const token = jwt.sign({ id, name , level },process.env.JWT_SECRET || "token-member",{ expiresIn: "5h" } );
  return token;
}
const loginUser = async (req, res) => {
 const {email , password } = req.body;
  const checkLogin = await userModels.checkLoginUser({ email, password });
  if(!checkLogin){
   return res.status(400).json({ message: 'email hoac pass sai'});
 } 


 const token = createJWT(checkLogin.id, checkLogin.name , checkLogin.level);
 res.json({ message: 'Đăng nhập thành công', token: token, user: checkLogin })
}
// Update user (cần token)
const UpdateUser = async (req, res) => {
  const id = parseInt(req.params.id);
  const data = req.body;

  // chỉ chủ tài khoản hoặc admin (level = 1) mới được update
  if (req.user.id !== id && req.user.level !== 1) {
    return res.status(403).json({ message: "Bạn không có quyền update user này" });
  }

  if (req.file) {
    data.avatar = req.file.path.replace(/\\/g, "/");
  }

  if (data.level) {
    data.level = parseInt(data.level, 10);
  }

  const user = await userModels.updateUser(id, data);
  if (!user) return res.status(404).json({ message: "User not found" });

  res.json(user);
};


// Thiết lập Multer để xử lý tệp hình ảnh
const storage = multer.diskStorage({
 destination: (req, file, cb) => {
   cb(null, 'public/uploads/user'); // Thư mục lưu trữ tệp hình ảnh (phải tạo sẵn)
 },
 filename: (req, file, cb) => {
   const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
   cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
 },
});


// const upload = multer({ storage });
const upload = multer({ storage }).single('avatar');


// const upload = multer({ storage }).fields([
//   { name: 'avatar', maxCount: 1 },
//   // Thêm các trường khác nếu cần
// ]);

// API: Quên mật khẩu -> reset trực tiếp
const forgetPassword = async (req, res) => {
  const { email, newPassword } = req.body;

  if (!email || !newPassword) {
    return res.status(400).json({ message: "Vui lòng nhập email và mật khẩu mới" });
  }

  // Kiểm tra user theo email
  const user = await userModels.findByEmail(email);
  if (!user) {
    return res.status(404).json({ message: "Email không tồn tại" });
  }

  // Hash mật khẩu mới
  const hashedPassword = await bcrypt.hash(newPassword, 10);

  // Update mật khẩu
  await userModels.updateUser(user.id, { password: hashedPassword });

  res.json({ message: "Đổi mật khẩu thành công" });
};

module.exports = {
    CreateUser,
    GetUser,
    UpdateUser,
    DeleteUser,
    loginUser,
    upload,
    getUsers,
    forgetPassword
}