import Education from '../model/education.model.js'

const list = async (req, res) => {
    try {
        const educations = await Education.find()
        return res.json(educations)
    } catch (err) {
        return res.status(400).json({ error: err.message })
    }
}

const educationByID = async (req, res) => {
    try {
        const education = await Education.findById(req.params.id)
        return res.json(education)
    } catch (err) {
        return res.status(400).json({ error: err.message })
    }
}

const create = async (req, res) => {
    try {
        const education = new Education(req.body)
        await education.save()
        return res.json(education)
    } catch (err) {
        return res.status(400).json({ error: err.message })
    }
}

const update = async (req, res) => {
    try {
        const education = await Education.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        )
        return res.json(education)
    } catch (err) {
        return res.status(400).json({ error: err.message })
    }
}

const remove = async (req, res) => {
    try {
        const education = await Education.findByIdAndDelete(req.params.id)
        return res.json(education)
    } catch (err) {
        return res.status(400).json({ error: err.message })
    }
}

const removeAll = async (req, res) => {
    try {
        await Education.deleteMany({})
        return res.json({ message: 'All education records deleted' })
    } catch (err) {
        return res.status(400).json({ error: err.message })
    }
}

export default {
    list,
    educationByID,
    create,
    update,
    remove,
    removeAll
}