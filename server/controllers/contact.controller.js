import Contact from '../model/contact.model.js'
const list = async (req, res) => {
    try {
        const contacts = await Contact.find()
        return res.json(contacts)
    } catch (err) {
        return res.status(400).json({
            error: err.message
        })
    }
}

const contactByID = async (req, res) => {
    try {
        const contact = await Contact.findById(req.params.id)
        return res.json(contact)
    } catch (err) {
        return res.status(400).json({
            error: err.message
        })
    }
}

const create = async (req, res) => {
    try {
        const contact = new Contact(req.body)
        await contact.save()
        return res.json(contact)
    } catch (err) {
        return res.status(400).json({
            error: err.message
        })
    }
}

const update = async (req, res) => {
    try {
        const contact = await Contact.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        )
        return res.json(contact)
    } catch (err) {
        return res.status(400).json({
            error: err.message
        })
    }
}

const remove = async (req, res) => {
    try {
        const contact = await Contact.findByIdAndDelete(req.params.id)
        return res.json(contact)
    } catch (err) {
        return res.status(400).json({
            error: err.message
        })
    }
}

const removeAll = async (req, res) => {
    try {
        await Contact.deleteMany({})
        return res.json({ message: 'All contacts deleted' })
    } catch (err) {
        return res.status(400).json({
            error: err.message
        })
    }
}

export default {
    list,
    contactByID,
    create,
    update,
    remove,
    removeAll
}