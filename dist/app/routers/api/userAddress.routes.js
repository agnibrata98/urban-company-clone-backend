"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.userAddressRouter = void 0;
const express_1 = __importDefault(require("express"));
const userAddress_controller_1 = require("../../controllers/api/userAddress.controller");
const VerifyUserRoleToken_1 = require("../../middleware/VerifyUserRoleToken");
const userAddressRouter = express_1.default.Router();
exports.userAddressRouter = userAddressRouter;
/**
 * @swagger
 * tags:
 *   name: User Addresses
 *   description: APIs to manage user saved addresses
 */
/**
 * @swagger
 * /user/address:
 *   post:
 *     summary: Add a new address for the logged-in user
 *     tags: [User Addresses]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - label
 *               - address
 *               - city
 *               - pincode
 *             properties:
 *               label:
 *                 type: string
 *                 example: Home
 *               address:
 *                 type: string
 *                 example: "New Town, Action Area 1, Kolkata"
 *               city:
 *                 type: string
 *                 example: Kolkata
 *               pincode:
 *                 type: string
 *                 example: "700156"
 *     responses:
 *       201:
 *         description: Address added successfully
 *       400:
 *         description: Invalid input data
 *       401:
 *         description: Unauthorized — token missing or invalid
 */
// ✅ Add a new address
userAddressRouter.post("/user/address", (0, VerifyUserRoleToken_1.verifyUserRoleToken)("user"), userAddress_controller_1.userAddressController.addAddress);
/**
 * @swagger
 * /user/address/{index}:
 *   put:
 *     summary: Update an existing address by index
 *     tags: [User Addresses]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: index
 *         required: true
 *         schema:
 *           type: integer
 *         description: Address index in user's address list
 *         example: 0
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               label:
 *                 type: string
 *                 example: Office
 *               address:
 *                 type: string
 *                 example: "Sector 5, Salt Lake City, Kolkata"
 *               city:
 *                 type: string
 *                 example: Kolkata
 *               pincode:
 *                 type: string
 *                 example: "700091"
 *     responses:
 *       200:
 *         description: Address updated successfully
 *       400:
 *         description: Invalid address index or data
 *       401:
 *         description: Unauthorized — token missing/invalid
 *       404:
 *         description: Address not found
 */
// ✅ Update existing address (by index)
userAddressRouter.put("/user/address/:index", (0, VerifyUserRoleToken_1.verifyUserRoleToken)("user"), userAddress_controller_1.userAddressController.updateAddress);
/**
 * @swagger
 * /user/addresses:
 *   get:
 *     summary: Get all addresses saved by the user
 *     tags: [User Addresses]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: List of user addresses
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       label:
 *                         type: string
 *                         example: Home
 *                       address:
 *                         type: string
 *                         example: "New Town, Action Area 1"
 *                       city:
 *                         type: string
 *                         example: Kolkata
 *                       pincode:
 *                         type: string
 *                         example: "700156"
 *       401:
 *         description: Unauthorized — token missing/invalid
 */
// ✅ Get all user addresses
userAddressRouter.get("/user/addresses", (0, VerifyUserRoleToken_1.verifyUserRoleToken)("user"), userAddress_controller_1.userAddressController.getAddresses);
/**
 * @swagger
 * /user/address/{index}:
 *   delete:
 *     summary: Delete an address by its index
 *     tags: [User Addresses]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: index
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *         description: Index of the address to delete
 *     responses:
 *       200:
 *         description: Address deleted successfully
 *       401:
 *         description: Unauthorized — token missing/invalid
 *       404:
 *         description: Address not found
 */
// ✅ Delete address
userAddressRouter.delete("/user/address/:index", (0, VerifyUserRoleToken_1.verifyUserRoleToken)("user"), userAddress_controller_1.userAddressController.deleteAddress);
