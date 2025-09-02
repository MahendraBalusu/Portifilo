const express = require("express");
const app = express();
const PORT = 3000;

// Serve all static files from /public
app.use(express.static("public"));

app.listen(PORT, () => {
  console.log(`Portfolio running at http://localhost:${PORT}`);
});

