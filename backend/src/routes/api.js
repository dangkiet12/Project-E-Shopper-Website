const express = require('express')
const routes = express.Router()
const usercontroller = require('../controller/Usercontroller')
const blogcontroller = require('../controller/Blogcontroller')
const authenticateToken = require("../middleware/auth");

//---------------------user---------------------------------------
//tạo người dùng mới 
routes.post('/member/register' , usercontroller.upload ,  usercontroller.CreateUser)
//lấy thông tin người dung
routes.get('/member/show/:id', usercontroller.GetUser)
//lấy toàn bộ thông tin người dung
routes.get('/member/list', usercontroller.getUsers)
//sửa thông tin người dùng
routes.put('/member/update/:id', authenticateToken ,usercontroller.upload ,usercontroller.UpdateUser)
//xoá người dùng
routes.delete('/member/delete/:id',usercontroller.DeleteUser)
// login
routes.post('/member/login',usercontroller.loginUser)
// lấy lại mật khẩu
routes.post('/member/forget-pass',usercontroller.forgetPassword)

//---------------------Blog---------------------------------------
//tạo Blog mới
routes.post('/blog/register' , blogcontroller.upload ,  blogcontroller.createblogs)
//hiện thị all bài viêt blog
routes.get('/blog/list' , blogcontroller.getBlog)
//hiện thi chi tiết 1 bài viêt blog theo id blog
routes.get('/blog/detail/:id' , blogcontroller.getBlogWithComments) 
//bình luận bài viết blog
routes.post('/blog/detail/comment/:id' , authenticateToken , blogcontroller.addComment )

module.exports = routes