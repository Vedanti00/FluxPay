import swaggerAutogen from "swagger-autogen";

const doc = {
  info: {
    title: "FluxPay API Documentation",
    description: "API documentation for FluxPay Payment Platform",
    version: "1.0.0",
  },
  host: "localhost:3000",
  schemes: ["http"],
  consumes: ["application/json"],
  produces: ["application/json"],
};

const outputFile = "./swagger-output.json";

const endpointsFiles = ["./server.js"]; // Root file is all that is needed

swaggerAutogen(outputFile, endpointsFiles, doc).then(() => {
  console.log("Swagger JSON generated!");
});
