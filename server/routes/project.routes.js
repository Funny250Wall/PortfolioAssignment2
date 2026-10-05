import express from 'express'
import projectCtrl from '../controllers/project.controller.js'
import auth from '../middleware/auth.js'


const router = express.Router()

router.route('/api/projects')
    .get(projectCtrl.list)
    .post(projectCtrl.create)
    .delete(projectCtrl.removeAll)

router.route('/api/projects/:id')
    .get(projectCtrl.projectByID)
    .put(projectCtrl.update)
    .delete(projectCtrl.remove)

router.post('/api/projects', auth, projectCtrl.create)
export default router