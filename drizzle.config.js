import { defineConfig } from "drizzle-kit";

export default defineConfig({
  dialect: "postgresql",
  schema: "./utils/schema.js",
  dbCredentials:{
    url:'postgresql://neondb_owner:wJX8TIMPDkA5@ep-old-cell-a5r3g19n.us-east-2.aws.neon.tech/ai-interview-mocker?sslmode=require',
  }
});
