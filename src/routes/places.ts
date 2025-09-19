import { Router, Request, Response } from "express"
import axios from "axios"

const router = Router()
const GOOGLE_API_KEY = process.env.GOOGLE_MAPS_API_KEY as string
const BASE_URL =
	process.env.BASE_URL_PLACES ||
	"https://maps.googleapis.com/maps/api/place/nearbysearch/json"

router.get("/", async (req: Request, res: Response) => {
	try {
		const { query, lat, lng, radius = 1500 } = req.query

		if (!query || !lat || !lng) {
			return res.status(400).json({ error: "Missing required parameters" })
		}

		const { data } = await axios.get(BASE_URL, {
			params: {
				keyword: query,
				location: `${lat},${lng}`,
				radius,
				key: GOOGLE_API_KEY,
			},
		})

		const results = data.results.map((place: any) => ({
			name: place.name,
			address: place.vicinity,
			map_url: `https://www.google.com/maps/search/?api=1&query=${place.geometry.location.lat},${place.geometry.location.lng}`,
		}))

		res.json({ results })
	} catch (err: any) {
		res.status(500).json({ error: err.message })
	}
})

export default router
