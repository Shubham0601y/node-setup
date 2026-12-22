import "dotenv/config";
import app from "./src/app.js";

const PORT = process.env.PORT || 1000;
const serverStart = () => {
  try {
    app.listen(PORT, () => console.log(`App is runing on PORT:${PORT}`));
  } catch (error) {}
};
serverStart();
