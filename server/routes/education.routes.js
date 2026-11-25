import express from 'express'
import auth from '../middleware/auth.js'
import admin from '../middleware/admin.js'
import educationCtrl from '../controllers/education.controller.js'

const router = express.Router()

router.route('/api/qualifications')
    .get(educationCtrl.list)
    .post(auth, admin, educationCtrl.create)
    .delete(auth, admin, educationCtrl.removeAll)

router.route('/api/qualifications/:id')
    .get(educationCtrl.educationByID)
    .put(auth, admin, educationCtrl.update)
    .delete(auth, admin, educationCtrl.remove)

export default router