import multer from "multer";

const storage = multer.diskStorage({
    destination: function(req, file, callback) {
        callback(null, __dirname + "/uploads");
    },
    filename: function(req, file, callback){
        callback(null, file.originalname);
    }
});

export const uploads = multer({storage: storage})

