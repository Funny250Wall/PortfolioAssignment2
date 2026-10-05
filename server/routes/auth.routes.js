import express from 'express'
import { signin, signup } from '../controllers/auth.controller.js'

const router = express.Router()

router.post('/api/auth/signup', signup)
router.post('/api/auth/signin', signin)

export default router
