import express from 'express'
import projectCtrl from '../controllers/project.controller.js'
import auth from '../middleware/auth.js'
import admin from '../middleware/admin.js'


const router = express.Router()

router.route('/api/projects')
    .get(projectCtrl.list)
    .post(auth, admin, projectCtrl.create)
    .delete(auth, admin, projectCtrl.removeAll)

router.route('/api/projects/:id')
    .get(projectCtrl.projectByID)
    .put(auth, admin, projectCtrl.update)
    .delete(auth, admin, projectCtrl.remove)


export default router