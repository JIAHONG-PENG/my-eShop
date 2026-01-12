import express from "express";
import bootstrapRoute from "./routes/bootstrapRoute.js";

const app = express();
app.use(express.json());
const router = express.Router();

router.get("/", async (req, res) => {
  res.json('hello world');
});

// Register routes
app.use('/', router);
app.use("/bootstrap", bootstrapRoute);

// Start express
app.listen(3000, () =>
  console.log("🚀 Server running at http://localhost:3000")
);