const express = require("express");
const courseRoutes = require("./src/routes/course.routes");

const app = express();
const PORT = process.env.PORT;

app.use(express.json());

app.use("/api/courses", courseRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on port: http://localhost:${PORT}`);
});

app.get("/", (req, res) => {
  res.send("Hello backend, please success!");
});
