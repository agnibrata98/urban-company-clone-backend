import express from 'express';
import { serviceController } from '../../controllers/api/service.api.controller';


const serviceApiRouter=express.Router()

// ✅ Get all services for a specific category (User must be verified)
serviceApiRouter.get("/category/:categoryId", serviceController.getServicesByCategory);

// ✅ Get all services 
serviceApiRouter.get("/", serviceController.getAllServices);


export {serviceApiRouter};