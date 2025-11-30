import express from 'express';
import { authController } from '../../controllers/api/auth.controller';
import profileImageUpload from '../../helper/ProfileImageUpload';
import { categoryController } from '../../controllers/api/category.api.controller';


const categoryApiRouter=express.Router()

// ✅ Browse all service categories
categoryApiRouter.get("/browse-categories", categoryController.browseCategories);


export {categoryApiRouter};