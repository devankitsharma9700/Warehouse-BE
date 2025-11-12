import { Router } from "express";
import { asyncHandler } from "../utils/asyncWrapper.js";
const userRouter = Router();
import userController from "../controllers/user.js";
userRouter.post("/register", asyncHandler(userController.userRegistration));
userRouter.post("/login", asyncHandler(userController.userLogin));
userRouter.get("/allUserDetails", asyncHandler(userController.userList));
export default userRouter;
