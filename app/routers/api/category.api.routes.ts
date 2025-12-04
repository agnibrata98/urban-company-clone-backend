import express from 'express';
import { authController } from '../../controllers/api/auth.controller';
import profileImageUpload from '../../helper/ProfileImageUpload';
import { categoryController } from '../../controllers/api/category.api.controller';


const categoryApiRouter=express.Router()


/**
 * @swagger
 * tags:
 *   name: Categories
 *   description: APIs for browsing service categories
 */


/**
 * @swagger
 * /category/browse-categories:
 *   get:
 *     summary: Get all service categories
 *     description: Returns all service categories available in the Urban Company platform.
 *     tags: [Categories]
 *     responses:
 *       200:
 *         description: List of categories fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: All categories fetched successfully
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       _id:
 *                         type: string
 *                         example: "6913402445b736497f758982"
 *                       name:
 *                         type: string
 *                         example: Electrician
 *                       icon:
 *                         type: string
 *                         example: https://res.cloudinary.com/app/electrician.png
 *                       createdAt:
 *                         type: string
 *                         format: date-time
 *                         example: "2025-02-10T12:30:45.123Z"
 *       500:
 *         description: Internal server error
 */

// ✅ Browse all service categories
categoryApiRouter.get("/browse-categories", categoryController.browseCategories);


export {categoryApiRouter};