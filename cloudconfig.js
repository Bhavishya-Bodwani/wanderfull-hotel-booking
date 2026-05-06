const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');

cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.CLOUD_API_KEY,
    api_secret: process.env.CLOUD_API_SECRET,
});

const storage = new CloudinaryStorage({ // kaha pr jakr files ko store karwana h 
  cloudinary: cloudinary,
  params: {
    folder: 'wanderfull_DEV',
    allowedFormats: ["png","jpg","jpeg","pdf"],
  },
});

module.exports={
    cloudinary,
    storage
}