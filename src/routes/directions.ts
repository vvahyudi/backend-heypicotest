import { Router, Request, Response } from "express"
import axios from "axios"

const router = Router()
const GOOGLE_API_KEY = process.env.GOOGLE_MAPS_API_KEY as string
const BASE_URL =
	process.env.BASE_URL_DIRECTIONS ||
	"https://maps.googleapis.com/maps/api/directions/json"

router.get("/", async (req: Request, res: Response) => {
	try {
		const { origin, destination, mode = "driving" } = req.query

		if (!origin || !destination) {
			return res.status(400).json({ error: "Missing required parameters" })
		}

		const { data } = await axios.get(BASE_URL, {
			params: {
				origin,
				destination,
				mode,
				key: GOOGLE_API_KEY,
			},
		})

		const embedUrl = `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}&travelmode=${mode}`

		res.json({ routes: data.routes, map_url: embedUrl })
	} catch (err: any) {
		res.status(500).json({ error: err.message })
	}
})

export default router
