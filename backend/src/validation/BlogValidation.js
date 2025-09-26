const validateBlog = (data , file) => {
    const errors = {}
    if(!data.title){
        errors.title = 'vui long nhập title'
    }
    if(!data.desciption){
        errors.desciption = 'vui long mô tả'
    }
    if(!data.content){
        errors.content = 'vui long nhập nội dung'
    }
    if (!file) {
     errors.image = 'Vui lòng upload image';
   } else {
     
      // Kiểm tra dung lượng của file avatar (giả sử giới hạn là 1MB)
     const maxSize = 1024 * 1024; // 1MB
     if (file.size > maxSize) {
       errors.image = 'Dung lượng file quá lớn. Vui lòng chọn file có dung lượng nhỏ hơn 1MB';
     }
   }
    return errors
}
module.exports = validateBlog