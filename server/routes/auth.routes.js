import express from 'express'
import { signin, signup, signout } from '../controllers/auth.controller.js'

const router = express.Router()

router.post('/api/auth/signup', signup)
router.post('/api/auth/signin', signin)
router.get('/api/auth/signout', signout)


export default router
