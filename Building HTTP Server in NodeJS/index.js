const http = require("http");
const fs = require("fs");
const now = new Date();

const myServer = http.createServer((req, res) => {
  console.log("my server is starteg");


const log = `${now.getDate()}-${now.getMonth() + 1}-${now.getFullYear()} ${now.getHours()}:${now.getMinutes()}:${now.getSeconds()} ${req.url}: new request received\n`;

  fs.appendFile("log.txt", log, (err) => {
    if (err) {
      console.log("Error writting log:", err);
      res.statusCode(200);
      res.end("Internal server error");
      return;
    }

    switch (req.url) {
      case "/":
        res.end("This is home page");

        break;
      case "/about":
        res.end("This is about page");

        break;

      default:
        res.statusCode = 404;
        res.end("404 not found");
        break;
    }
  });
});

myServer.listen(8000, () => {
  console.log("my server in running 8000");
});
