import express from 'express'
import educationCtrl from '../controllers/education.controller.js'

const router = express.Router()

router.route('/api/qualifications')
    .get(educationCtrl.list)
    .post(educationCtrl.create)
    .delete(educationCtrl.removeAll)

router.route('/api/qualifications/:id')
    .get(educationCtrl.educationByID)
    .put(educationCtrl.update)
    .delete(educationCtrl.remove)

export default router