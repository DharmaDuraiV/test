const app = require("./app");

app.listen(8000, "localhost", (err) => {
  if (err) throw err;
  console.log("server is running");
});
