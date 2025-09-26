const validateUser = (data,file) =>{
    const errors = {}
    if(!data.name){
        errors.name = 'vui long nhập tên'
    }

     if (!data.email) {
     errors.email = 'Vui lòng nhập email';
   }
   else {
    // Kiểm tra định dạng email bằng regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(data.email)) {
      errors.email = 'Email không đúng định dạng'
    }
  }

   if (!data.password) {
     errors.password = 'Vui lòng nhập pass';
   }

   if (!data.phone) {
     errors.phone = 'Vui lòng nhập sdt';
   }else if (!/^\d+$/.test(data.phone)) {
    errors.phone = 'Số điện thoại phải là số'
  }

   if (!data.address) {
     errors.address = 'Vui lòng nhập address';
   }

   if (!data.country) {
     errors.country = 'Vui lòng nhập quốc gia';
   }

   if (!file) {
     errors.avatar = 'Vui lòng upload avatar';
   } else {
     // Kiểm tra định dạng của file avatar
     const allowedFormats = ['image/jpeg', 'image/png', 'image/gif'];
     if (!allowedFormats.includes(file.mimetype)) {
       errors.avatar = 'Định dạng file không hợp lệ. Chỉ chấp nhận JPEG, PNG hoặc GIF';
     }
      // Kiểm tra dung lượng của file avatar (giả sử giới hạn là 1MB)
     const maxSize = 1024 * 1024; // 1MB
     if (file.size > maxSize) {
       errors.avatar = 'Dung lượng file quá lớn. Vui lòng chọn file có dung lượng nhỏ hơn 1MB';
     }
   }


   return errors
}
module.exports = validateUser