const express = require("express");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.urlencoded({ extended: true }));

// Home Page
app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>She Can Foundation Form</title>
      <style>
        body{
          font-family: Arial, sans-serif;
          background:#f4f4f4;
          display:flex;
          justify-content:center;
          align-items:center;
          height:100vh;
        }
        .container{
          background:white;
          padding:25px;
          border-radius:10px;
          width:350px;
          box-shadow:0 0 10px rgba(0,0,0,0.1);
        }
        h2{
          text-align:center;
          color:#8e44ad;
        }
        input, textarea{
          width:100%;
          padding:10px;
          margin:8px 0;
          border:1px solid #ccc;
          border-radius:5px;
        }
        button{
          width:100%;
          padding:10px;
          background:#8e44ad;
          color:white;
          border:none;
          border-radius:5px;
          cursor:pointer;
        }
        button:hover{
          background:#6c3483;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <h2>She Can Foundation</h2>

        <form action="/submit" method="POST">
          <input type="text" name="name" placeholder="Enter Name" required>

          <input type="email" name="email" placeholder="Enter Email" required>

          <textarea name="message" rows="4" placeholder="Enter Message" required></textarea>

          <button type="submit">Submit</button>
        </form>
      </div>
    </body>
    </html>
  `);
});

// Form Submission
app.post("/submit", (req, res) => {
  const { name, email, message } = req.body;

  console.log("Name:", name);
  console.log("Email:", email);
  console.log("Message:", message);

  res.send(`
    <h1>Form Submitted Successfully ✅</h1>
    <p>Thank you, ${name}!</p>
  `);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});