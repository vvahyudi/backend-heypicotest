import request from "supertest"
import app from "../src/index" // perlu export app dari index.ts

describe("API tests", () => {
	it("should return 400 for missing params in /places", async () => {
		const res = await request(app).get("/places")
		expect(res.status).toBe(400)
	})

	it("should return 400 for missing params in /directions", async () => {
		const res = await request(app).get("/directions")
		expect(res.status).toBe(400)
	})
})
