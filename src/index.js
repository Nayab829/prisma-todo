import express from "express"
import cors from "cors"
import todoRoutes from "../src/routes/todos.routes.js"
 const app = express()

 app.use(cors())
 app.use(express.json())

 // API routes
app.use("/todos", todoRoutes);

app.listen(5000, () => {
  console.log("🚀 Server running on http://localhost:5000");
});