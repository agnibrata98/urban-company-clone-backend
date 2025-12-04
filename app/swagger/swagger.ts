import swaggerJsDoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";

const swaggerOptions = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Urban Company Clone API",
      version: "1.0.0",
      description: "API documentation for Home Service Booking Platform",
      contact: {
        name: "Developer",
      },
    },
    servers: [
      {
        url: "http://localhost:8000/api",
        description: "Development server",
      },
    ],
    components: {
      securitySchemes: {
        BearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
    },
    security: [
      {
        BearerAuth: [],
      },
    ],
  },

  // path where API route files exist
  apis: ["./app/routers/api/*.ts"],
};

export const swaggerSpec = swaggerJsDoc(swaggerOptions);

export const swaggerDocs = (app: any) => {
  app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

  console.log("📘 Swagger API Docs available at: http://localhost:8000/api/docs");
};
