import User from '../model/user.model.js'

const list = async (req, res) => {
    try {
        const users = await User.find()
        return res.json(users)
    } catch (err) {
        return res.status(400).json({ error: err.message })
    }
}

const userByID = async (req, res) => {
    try {
        const user = await User.findById(req.params.id)
        return res.json(user)
    } catch (err) {
        return res.status(400).json({ error: err.message })
    }
}

const create = async (req, res) => {
    try {
        const user = new User(req.body)
        await user.save()
        return res.json(user)
    } catch (err) {
        return res.status(400).json({ error: err.message })
    }
}

const update = async (req, res) => {
    try {
        const user = await User.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        )
        return res.json(user)
    } catch (err) {
        return res.status(400).json({ error: err.message })
    }
}

const remove = async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id)
        return res.json(user)
    } catch (err) {
        return res.status(400).json({ error: err.message })
    }
}

const removeAll = async (req, res) => {
    try {
        await User.deleteMany({})
        return res.json({ message: 'All users deleted' })
    } catch (err) {
        return res.status(400).json({ error: err.message })
    }
}

export default {
    list,
    userByID,
    create,
    update,
    remove,
    removeAll
}