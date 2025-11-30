import express from "express";
import { userAddressController } from "../../controllers/api/userAddress.controller";
import { verifyUserRoleToken } from "../../middleware/VerifyUserRoleToken";

const userAddressRouter = express.Router();

// ✅ Add a new address
userAddressRouter.post("/user/address", verifyUserRoleToken("user"), userAddressController.addAddress);

// ✅ Update existing address (by index)
userAddressRouter.put("/user/address/:index", verifyUserRoleToken("user"), userAddressController.updateAddress);

// ✅ Get all user addresses
userAddressRouter.get("/user/addresses", verifyUserRoleToken("user"), userAddressController.getAddresses);

// ✅ Delete address
userAddressRouter.delete("/user/address/:index", verifyUserRoleToken("user"), userAddressController.deleteAddress);

export {userAddressRouter};
