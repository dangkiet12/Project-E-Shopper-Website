    const { PrismaClient } = require('../generated/prisma');
    const prisma = new PrismaClient();


    // Tạo một người dùng mới
    const createblogs = async (data) => {
    return prisma.blog.create({ data });
    };

    // lấy thông tin cua blog + comment va thông tin user
    const getBlogWithComments = async(blogId)=>{
    try{
        const blog = await prisma.blog.findUnique({
            where:{
                id:blogId
            },
            include:{
                comments:{
                    include:{
                        user:true 
                        // Nếu bạn muốn bao gồm thông tin người dùng của mỗi comment
                    }
                }
            }
        })
        return blog
    }catch(error){
        throw new Error(`Error retrieving blog: ${error.message}`)
    }
    }
    // lấy toàn bộ thông tin blog
    const getBlog = async () =>{
        return prisma.blog.findMany()
    }
    // sửa thông tin blog
    const editblogs = async(id,data) =>{
    return prisma.blog.update({where:id,data})
    }
    // xoá người dùng
    const deleteblogs = async(id) =>{
        return prisma.blog.delete({where:{id}})
    }

    // kiểm tra xem content đã tồn tại trong csdl hay chưa ?
    const checkContent = async(content)=>{
    const existingBlog = await prisma.blog.findFirst({
        where:{
            content:content,
        },
    })
    const errors ={}
    if(existingBlog){
        errors.content = 'content đã tồn tại'
    }
    return errors
    }

   // Tạo comment mới, kiểm tra unique user-blog
    const createComment = async (data) => {
        try {
            const newComment = await prisma.comment.create({ data });
            return newComment;
        } catch (error) {
            if (error.code === 'P2002') {
                // Unique constraint lỗi (user đã comment blog)
                throw new Error('Bạn đã comment trước đó');
            }
            throw error;
        }
    };


    module.exports = {
        createblogs,
        checkContent,
        getBlogWithComments,
        editblogs,
        deleteblogs,
        getBlog,
        createComment
        
    }
