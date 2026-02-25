import { Router } from "express";
import { 
    loginUser, 
    logoutUser, 
    registerUser, 
    refreshAccessToken, 
    changeCurrentPassword, 
    getCurrentUser, 
    updateUserAvatar, 
    updateAccountDetails
} from "../controllers/user.controller.js";

import { upload } from "../middlewares/multer.middleware.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = Router();


/* ================================
   🟢 CREATE ROUTES
   ================================ */

// CREATE → Register New User
router.route("/register").post(upload.single("avatar"), registerUser);


/* ================================
   🟡 AUTH ROUTES (Not CRUD)
   ================================ */

// Login User
router.route("/login").post(loginUser);

// Logout User (Protected)
router.route("/logout").post(verifyJWT, logoutUser);

// Refresh Access Token
router.route("/refresh-token").post(refreshAccessToken);


/* ================================
   🔵 READ ROUTES
   ================================ */

// READ → Get Current Logged-in User
router.route("/current-user").get(verifyJWT, getCurrentUser);


/* ================================
   🟠 UPDATE ROUTES
   ================================ */

// UPDATE → Change Password
router.route("/change-password").post(verifyJWT, changeCurrentPassword);

// UPDATE → Update Account Details
router.route("/update-account").patch(verifyJWT, updateAccountDetails);

// UPDATE → Update User Avatar
router.route("/avatar").patch(
    verifyJWT, 
    upload.single("avatar"), 
    updateUserAvatar
);


/* ================================
   DELETE ROUTES
   ================================ */
//i will define later acc to schema based requirements



export default router;