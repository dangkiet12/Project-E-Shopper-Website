const { PrismaClient } = require('../generated/prisma');
const prisma = new PrismaClient();
const { get } = require('http')
const blogModel = require('../models/BlogModels')
const { repoxt } = require('../routes/api')
const validateBlog = require('../validation/BlogValidation')
const multer = require('multer')
const path = require('path')



// Tạo 1 Blog mới và lấy data bên react hoặc postman
const createblogs = async (req, res) => {
    const data = req.body;
    const images = req.files;

    // hiển thị lỗi
    const errors = validateBlog(data, images);
    if (Object.keys(errors).length > 0) {
        return res.status(400).json(errors);
    }

    // Lưu nhiều hình -> JSON string, đường dẫn '/'
    data.image = images 
        ? JSON.stringify(images.map(file => file.path.replace(/\\/g, '/'))) 
        : JSON.stringify([]);

    // hiển thị lỗi khi tạo content trùng
    const errorContent = await blogModel.checkContent(data.content);
    if (Object.keys(errorContent).length > 0) {
        return res.status(400).json(errorContent);
    }

    const blogs = await blogModel.createblogs(data);
    res.json(blogs);
};


// Lấy thông tin một blog + comment + user
const getBlogWithComments = async(req , res )=>{
    const id = parseInt(req.params.id)
    const blogs= await blogModel.getBlogWithComments(id)
    if(blogs){
        res.json(blogs)
    }else{
        res.status(400).json({error: 'User not found' })
    }
}

// Lấy thông tin toàn bộ blog
const getBlog = async (req, res) => {
 const blog = await blogModel.getBlog();
 res.json(blog);
};

//sửa thông tin người dùng
const editblog = async(req,res)=>{
    const id = parseInt(req.params.id)
    const data = req.body
    const user = await blogModel.editblogs(id,data)
    res.json(user)
}
// xoá người dùng
const Deleteblog = async(req,res) =>{
    const id = parseInt(req.params.id)
    await blogModel.deleteblogs(id)
    res.json({ message: 'User deleted' })
}

// Thiết lập Multer để xử lý tệp hình ảnh
const storage = multer.diskStorage({
 destination: (req, file, cb) => {
   cb(null, 'public/uploads/blog'); // Thư mục lưu trữ tệp hình ảnh (phải tạo sẵn)
 },
 filename: (req, file, cb) => {
  const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);// đỡ bị trùng khi upload lúc nhiều ảnh
   cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
 },
});

// const upload = multer({ storage });
const upload = multer({ storage }).array('image' , 5);
// 5 là số lượng file tối đa, bạn có thể điều chỉnh theo nhu cầu của mình

const addComment = async (req, res) => {
    const { id_blog, comment, level } = req.body;
    const id_user = req.user.id;

    if (!id_blog || !comment) {
        return res.status(400).json({ message: "Missing id_blog or comment" });
    }

    try {
        const newComment = await blogModel.createComment({
            comment,
            level: level ? parseInt(level) : 0, // <--- convert string sang number
            user: { connect: { id: id_user } },
            blog: { connect: { id: parseInt(id_blog) } } // cũng convert id_blog sang Int
        });

        res.status(201).json(newComment);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

module.exports={
   getBlogWithComments,
    createblogs,
    upload,
    editblog,
    Deleteblog,
    getBlog,
    addComment,
    
}