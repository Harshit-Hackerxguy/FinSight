// require("dotenv").config();
// const express = require("express");
// const cors = require("cors");

// const app = express();

// // const authRoutes = require("./routes/authRoutes");
// console.log(require("./routes/authRoutes"));
// app.use(cors());
// app.use(express.json());

// // app.use("/auth", authRoutes);

// app.get("/", (req, res) => {
//     res.json({
//         success: true,
//         message: "Backend Running"
//     });
// });

// app.post("/test", (req, res) => {
//   res.json({
//     success: true,
//     message: "POST route working"
//   });
// });


// const PORT = 5000;
// app.listen(PORT,() =>{
//     console.log(`Server runnning on port http://localhost:${PORT}`);
// });

// console.log("Auth routes loaded");


require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();

const authRoutes = require("./routes/authRoutes");
const profileRoutes = require("./routes/profileRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const recommendationRoutes = require("./routes/recommendationRoutes");
const simulatorRoutes = require("./routes/simulatorRoutes");

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/recommendation", recommendationRoutes);
app.use("/api/simulate", simulatorRoutes);

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Backend Running"
    });
});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server runnning on port http://localhost:${PORT}`);
});