import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./utils/db.js";
import userRoute from "./routes/user.route.js";
import companyRoute from "./routes/company.route.js";
import jobRoute from "./routes/job.route.js";
import applicationRoute from "./routes/application.route.js";

dotenv.config({});

const app = express();

// middleware
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());
// For local development allow any localhost origin (5173/5174/etc)
const corsOptions = {
    origin: function(origin, callback) {
        // allow requests with no origin like mobile apps or curl
        if (!origin) return callback(null, true);
        try {
            const url = new URL(origin);
            const host = url.hostname;
            // allow common local dev hostnames
            if (host === 'localhost' || host === '127.0.0.1' || host === '::1') return callback(null, true);
        } catch (e) {
            // fall through to additional checks
        }
        // fallback: accept origins that contain localhost or 127.0.0.1 (covers some dev tooling forms)
        if (typeof origin === 'string' && (origin.includes('localhost') || origin.includes('127.0.0.1') || origin.includes('[::1]'))) {
            return callback(null, true);
        }
        callback(new Error('Not allowed by CORS'));
    },
    credentials:true
};

app.use(cors(corsOptions));

// serve uploaded files
import path from 'path';
app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));

const PORT = process.env.PORT || 3000;


// api's
app.use("/api/v1/user", userRoute);
app.use("/api/v1/company", companyRoute);
app.use("/api/v1/job", jobRoute);
app.use("/api/v1/application", applicationRoute);



app.listen(PORT,()=>{
    connectDB();
    console.log(`Server running at port ${PORT}`);
})