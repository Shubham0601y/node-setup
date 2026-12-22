import express from "express";

let app = express();

// Hostinger's HTTPS reverse proxy
app.set("trust proxy", 1);
app.set("etag", "weak");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ======> APIs
app.get("/", (req, res, next) => {
  try {
    const user = {
      name: "Tutu",
      age: "500 years",
    };
    res.status(200).send({
      success: true,
      message: "sab sahi ha tu bata",
      data: user,
    });
  } catch (error) {
    res.status(500).send({
      success: false,
      message: "kand ho gaya",
    });
  }
});

export default app;
