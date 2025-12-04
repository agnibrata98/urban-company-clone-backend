"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.serviceApiRouter = void 0;
const express_1 = __importDefault(require("express"));
const service_api_controller_1 = require("../../controllers/api/service.api.controller");
const serviceApiRouter = express_1.default.Router();
exports.serviceApiRouter = serviceApiRouter;
/**
 * @swagger
 * tags:
 *   name: Services
 *   description: APIs for browse & manage services
 */
/**
 * @swagger
 * /service/category/{categoryId}:
 *   get:
 *     summary: Get all services under a specific category
 *     tags: [Services]
 *     parameters:
 *       - in: path
 *         name: categoryId
 *         required: true
 *         schema:
 *           type: string
 *           example: "6913402445b736497f758982"
 *         description: Category ID for which services are requested
 *     responses:
 *       200:
 *         description: Services fetched successfully for the given category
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
 *                   example: Services fetched successfully
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       _id:
 *                         type: string
 *                         example: "69253f8686726605e353ff07"
 *                       name:
 *                         type: string
 *                         example: "Electrician On-Demand"
 *                       description:
 *                         type: string
 *                         example: "Electrician visit for switch repair, wiring, installation..."
 *                       price:
 *                         type: number
 *                         example: 299
 *                       estimatedDuration:
 *                         type: string
 *                         example: "45 mins"
 *                       categoryId:
 *                         type: string
 *                         example: "6913402445b736497f758982"
 *       404:
 *         description: No services found for this category
 *       500:
 *         description: Internal server error
 */
// ✅ Get all services for a specific category (User must be verified)
serviceApiRouter.get("/category/:categoryId", service_api_controller_1.serviceController.getServicesByCategory);
/**
 * @swagger
 * /service:
 *   get:
 *     summary: Get all services available
 *     tags: [Services]
 *     responses:
 *       200:
 *         description: List of all services fetched successfully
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
 *                   example: All services fetched successfully
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       _id:
 *                         type: string
 *                         example: "69253f8686726605e353ff07"
 *                       name:
 *                         type: string
 *                         example: "Plumber - Tap Repair"
 *                       description:
 *                         type: string
 *                         example: "Fixing leaking or damaged taps"
 *                       price:
 *                         type: number
 *                         example: 199
 *                       estimatedDuration:
 *                         type: string
 *                         example: "30 mins"
 *                       categoryId:
 *                         type: string
 *                         example: "69023ff8686726605e353aa09"
 *       500:
 *         description: Internal server error
 */
// ✅ Get all services 
serviceApiRouter.get("/", service_api_controller_1.serviceController.getAllServices);
