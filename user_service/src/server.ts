import { configDotenv } from "dotenv";
import APP from "./App";
configDotenv();
const PORT = process.env._PORT;

APP.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
