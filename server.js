const express = require("express");
const app = express();
const PORT = 3000;

// set view engine
app.set("view engine", "ejs");

// static files
app.use(express.static("public"));

// routes
app.get("/", (req, res) => {
  res.render("index", {
    title: "My Website",
    description: "Simple, clean, and responsive"
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
