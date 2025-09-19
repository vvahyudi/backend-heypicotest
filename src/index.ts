import express from "express"
import dotenv from "dotenv"
import morgan from "morgan"
import cors from "cors"
import rateLimit from "express-rate-limit"

import placesRouter from "./routes/places"
import directionsRouter from "./routes/directions"

dotenv.config()
const app = express()
const port = process.env.PORT || 4000
const BASE_URL = process.env.BASE_URL || `http://localhost:${port}`

// Middleware
app.use(cors())
app.use(morgan("dev"))
app.use(express.json())
app.use(
	rateLimit({
		windowMs: 60 * 1000,
		max: 30, // max 30 req per minute per IP
	}),
)

// Routes
app.use("/places", placesRouter)
app.use("/directions", directionsRouter)

// Default route
app.get("/", (_, res) => {
	res.send("🚀 Maps Backend API is running!")
})

// Start server
app.listen(port, () => {
	console.log(`✅ Server running on ${BASE_URL}`)
})
