const{ PrismaClient } = require('../generated/prisma')
const prisma = new PrismaClient()
const bcrypt = require('bcrypt')

// tạo người dùng mới   
const createUser = async(data) =>{
  // Hash password trước khi lưu
  const hashedPassword = await bcrypt.hash(data.password, 10);

  return prisma.user.create({
    data: {
      ...data,
      password: hashedPassword, // lưu hash thay vì password thô
    },
  });
}
// lấy toàn bộ người dùng
const getUsers = async () =>{
    return prisma.user.findMany()
}
// lấy thông tin người dùng
const getUser = async(id) =>{
    return prisma.user.findUnique({
        where: { id }
      })
}
// sửa thông tin người dùng 
const updateUser = async(id,data) =>{
  const hashedPassword = await bcrypt.hash(data.password, 10);
 return prisma.user.update({
    where: { id: parseInt(id) },  // ép về int
    data: {
      ...data,
      password: hashedPassword, // lưu hash thay vì password thô
    },
  })
}
// xoá người dùng
const deleteUser = async(id) =>{
    return prisma.user.delete({where:{id}})
}
const checkLoginUser = async (data) => {
 // Kiểm tra xem email đã tồn tại trong cơ sở dữ liệu chưa
 const existingUser = await prisma.user.findFirst({
   where: {
     AND: [
       { email: data.email },
       { level: data.level }
     ]
   },


 });
  if (!existingUser) {
   return false;
 }
 // So sánh mật khẩu không hash với mật khẩu đã được hash trong cơ sở dữ liệu
 const passwordMatch = await bcrypt.compare(data.password, existingUser.password);
  if (!passwordMatch) {
   return false;
 }
  return existingUser;
}

// kiểm tra xem email đã tồn tại trong csdl chưa 
const CheckEmail = async(email) =>{
    const existingUser = await prisma.user.findFirst({
        where: {
            email:email,
        }
    })
    const errors = {}
    if(existingUser){
        errors.existingUser ='email đã tồn tại'
    }
    return errors
}

const findByEmail = async (email) => {
  return prisma.user.findUnique({
    where: { email },
  });
};

module.exports = {
    createUser,
    getUser,
    updateUser,
    deleteUser,
    checkLoginUser,
    CheckEmail,
    getUsers,
    findByEmail
}