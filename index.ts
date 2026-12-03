
import express from "express";
import cors from "cors";
import Kambaz from "./Kambaz";
import Hello from "./Hello";
import Lab5 from "./Lab5/index";

const app = express();

app.use(cors({ origin: true }));
app.use(express.json());
Lab5(app);
Kambaz(app);
Hello(app);

app.listen(process.env.PORT || 4000, () => console.log("Server listening"));
