const multer = require("multer");

const upload = multer({
    storage: multer.memoryStorage(), // keep file in memory, don't write to disk
    limits: { fileSize: 2 * 1024 * 1024 }, // 2 MB
    fileFilter: (req, file, cb) => {
        const allowed = ["image/jpeg", "image/png", "image/webp"];
        if (allowed.includes(file.mimetype)) cb(null, true);
        else cb(new Error("Only JPG, PNG or WEBP images are allowed"));
    },
});

// Wrapper so multer errors return clean 400 responses
const uploadSingleImage = (req, res, next) => {
    upload.single("image")(req, res, (err) => {
        if (err) return res.status(400).json({ message: err.message });
        next();
    });
};

module.exports = uploadSingleImage;