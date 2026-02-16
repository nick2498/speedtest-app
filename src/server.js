import express from "express";
import mysql from "mysql2";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "root01data",
    database: "speedtest"
});

app.post("/api/result", (req, res) => {
    const { download, upload, ping, isp, country, city, lat, lng } = req.body;
    db.query(
        "INSERT INTO results (download,upload,ping,isp,country,city,lat,lng) VALUES (?,?,?,?,?,?,?,?)",
        [download, upload, ping, isp, country, city, lat, lng]
    );
    res.sendStatus(200);
});

app.get("/api/stats", (req, res) => {
    db.query(
        `SELECT DATE(created_at) as date, AVG(download) as avgDownload
     FROM results
     GROUP BY DATE(created_at)
     ORDER BY created_at DESC
     LIMIT 30`,
        (err, rows) => res.json(rows)
    );
});

app.get("/api/global", (req, res) => {
    db.query(
        `SELECT lat,lng,AVG(download) avgDownload FROM results GROUP BY lat,lng`,
        (e, r) => res.json(r)
    );
});

app.listen(3000, () => console.log("Server running"));