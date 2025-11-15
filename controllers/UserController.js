import { BaseController } from "./BaseController.js";
import { UserService } from "../services/UserService.js";

// Example: User Controller using BaseController
export const UserController = BaseController(UserService);

