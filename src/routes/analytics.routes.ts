import { Router } from "express"
import { getCity } from "../controllers/analytics.controller"

const router = Router()

router.get("/city/:name", getCity)

export default router