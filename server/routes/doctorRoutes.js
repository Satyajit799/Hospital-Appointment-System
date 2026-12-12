const express =
    require("express");

const router =
    express.Router();

const protect = require(
    "../middleware/authMiddleware"
);

const adminOnly = require(
    "../middleware/adminMiddleware"
);

const uploadSingleImage = require("../middleware/uploadMiddleware");

const {

    createDoctor,

    getDoctors,

    getDoctorById,

    deleteDoctor,

    updateDoctor,

    createDoctorWithUser,

    uploadDoctorImage,

} = require(
    "../controllers/doctorController"
);

router.post(
    "/",
    protect,
    adminOnly,
    createDoctor
);

router.get(
    "/",
    getDoctors
);

router.post(
    "/upload-image",
    protect,
    adminOnly,
    uploadSingleImage,
    uploadDoctorImage
);

router.get(
    "/:id",
    getDoctorById
);

router.put(

    "/:id",

    protect,

    adminOnly,

    updateDoctor

);

router.post(

    "/create-with-user",

    protect,

    adminOnly,

    createDoctorWithUser

);

router.delete(

    "/:id",

    protect,

    adminOnly,

    deleteDoctor

);

module.exports = router;