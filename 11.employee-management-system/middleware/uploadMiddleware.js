import multer from "multer";

const storage = multer.diskStorage({
    destination: "uploads/",

    filename: (req, file, cb) => {
        const extension = file.mimetype === "image/png"
            ? ".png" : ".jpg";

        cb(null, Date.now() + extension);
    }
});

const upload = multer({
    storage: storage,

    fileFilter: (req, file, cb) => {
        if (file.mimetype === "image/jpeg" ||
            file.mimetype === "image/png") {
            cb(null, true);
        } else {
            cb(new Error("Only JPG and PNG images are allowed"));
        }
    },

    limits: {
        fileSize: 5 * 1024 * 1024
    }
});

export default upload;