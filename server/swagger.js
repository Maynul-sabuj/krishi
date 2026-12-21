import swaggerUi from "swagger-ui-express";

const json = (example) => ({ required: true, content: { "application/json": { schema: { type: "object" }, example } } });
const op = (tag, summary, extra = {}) => ({ tags: [tag], summary, responses: { 200: { description: "Success" } }, ...extra });
const secure = { security: [{ bearerAuth: [] }] };
const query = (name, required = false) => ({ name, in: "query", required, schema: { type: "string" } });

const spec = {
  openapi: "3.0.3",
  info: { title: "Krishi Bondhu API", version: "1.0.0" },
  components: { securitySchemes: { bearerAuth: { type: "http", scheme: "bearer" } } },
  paths: {
    "/api/health": { get: op("System", "Health check") },
    "/api/auth/request-otp": { post: op("Auth", "Request a login code", { requestBody: json({ phone: "01712345678" }) }) },
    "/api/auth/verify-otp": { post: op("Auth", "Verify code and get a token", {
      requestBody: json({ phone: "01712345678", code: "123456", name: "Test Farmer", role: "farmer", district: "Dhaka" }) }) },
    "/api/auth/me": { get: op("Auth", "Current user", secure) },
    "/api/listings": {
      get: op("Listings", "Active listings", { parameters: [query("crop"), query("district")] }),
      post: op("Listings", "Create a listing (farmer)", { ...secure,
        requestBody: json({ crop_en: "Potato", crop_bn: "আলু", grade: "A", qty: 100, price: 30 }),
        responses: { 201: { description: "Created" } } }),
    },
    "/api/listings/price-suggestion": { get: op("Listings", "Fair-price range", { parameters: [query("crop", true), query("grade")] }) },
  },
};

export const docs = [swaggerUi.serve, swaggerUi.setup(spec)];
