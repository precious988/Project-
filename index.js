const db = require("./result.json");
const http = require("http");
const fs = require("fs");
const PORT = 1984;

const server = http.createServer((req, res) => {
  const { url, method } = req;

  if (url.startsWith("/calculate") && method === "POST") {
    let body = "";

    req.on("data", (chunk) => {
      body += chunk;
    });

    req.on("end", () => {
      const data = JSON.parse(body);

      if (!data.name1 || !data.name2) {
        res.writeHead(400, { "Content-Type": "application/json" });
        return res.end(JSON.stringify({ error: "Both names are required!" }));
      }

      console.log("Hold on...");
      setTimeout(() => {
        console.log("Checking match...");
        setTimeout(() => {
          console.log("Calculating love result...");
          setTimeout(() => {
            console.log("Sending result...");

            const score1 = Math.floor(Math.random() * 101);
            const score2 = Math.floor(Math.random() * 101);
            const average = Math.floor((score1 + score2) / 2);

            const loveMessage = (score) => {
              if (score > 1 && score <= 30) return "Ouch! This might not be your fairy tale ending.";
              if (score > 30 && score <= 60) return "This connection needs a software update - some love and care.";
              if (score > 60 && score <= 90) return "Two hearts, one algorithm. Match made in code... The stars are whispering... and they ship you two!";
              else return "And this is a match made true by heaven.";
            };

            const message = loveMessage(average);

            const result = {
              name1: data.name1,
              score1,
              name2: data.name2,
              score2,
              average,
              message,
            };

            db.push(result);

            if (db.length < 2) {
              const textFile = `${result.name1} scored ${result.score1}\n${result.name2} scored ${result.score2}\nAverage score: ${result.average} - ${result.message}\n\n`
              fs.writeFile('./result.txt', textFile, 'utf-8', (error, data) => {
                if (error) {
                  console.log(error)
                }
              })
            } else {
              fs.readFile('./result.txt', 'utf-8', (error, data) => {
                if (error) {
                  console.log('Error reading file')
                } else {
                  if (data.length === 0) {
                    db.forEach((e) => {
                      const textFile = `${e.name1} scored ${e.score1}\n${e.name2} scored ${e.score2}\nAverage score: ${e.average} - ${e.message}\n\n`
                      fs.appendFile('./result.txt', textFile, 'utf-8', (error, data) => {
                        if (error) {
                          console.log(error)
                        }
                      })
                    });
                  } else {
                    const textFile = `${result.name1} scored ${result.score1}\n${result.name2} scored ${result.score2}\nAverage score: ${result.average} - ${result.message}`
                    fs.appendFile('./result.txt', `${textFile}\n\n`, 'utf-8', (error, data) => {
                      if (error) {
                        console.log(error)
                      }
                    })
                  }
                }
              })
            };

            fs.writeFile("./result.json", JSON.stringify(db, null, 2), (err) => {
              if (err) {
                res.writeHead(500, { "Content-Type": "text/plain" });
                return res.end("Internal Server Error");
              }

              res.writeHead(201, { "Content-Type": "application/json" });
              res.end(JSON.stringify(result, null, 2));
              console.log("Love details saved successfully.");
            });
          }, 1000);
        }, 1000);
      }, 1000);
    });
  } else {
    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "Route not found or method not allowed" }));
  }
});

server.listen(PORT, () => {
  console.log("Server is listening at Port", PORT);
});