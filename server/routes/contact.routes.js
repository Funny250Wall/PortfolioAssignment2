import express from 'express'
import contactCtrl from '../controllers/contact.controller.js'
import auth from '../middleware/auth.js'
import admin from '../middleware/admin.js'

const router = express.Router()

router.route('/api/contacts')
    .get(contactCtrl.list)
    .post(contactCtrl.create)
    .delete(auth, admin, contactCtrl.removeAll)

router.route('/api/contacts/:id')
    .get(contactCtrl.contactByID)
    .put(auth, admin, contactCtrl.update)
    .delete(auth, admin, contactCtrl.remove)

export default router