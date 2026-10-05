import Project from '../model/project.model.js'

const list = async (req, res) => {
    try {
        const projects = await Project.find()
        return res.json(projects)
    } catch (err) {
        return res.status(400).json({
            error: err.message
        })
    }
}

const projectByID = async (req, res) => {
    try {
        const project = await Project.findById(req.params.id)
        return res.json(project)
    } catch (err) {
        return res.status(400).json({
            error: err.message
        })
    }
}

const create = async (req, res) => {
    try {
        const project = new Project(req.body)
        await project.save()
        return res.json(project)
    } catch (err) {
        return res.status(400).json({
            error: err.message
        })
    }
}

const update = async (req, res) => {
    try {
        const project = await Project.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        )
        return res.json(project)
    } catch (err) {
        return res.status(400).json({
            error: err.message
        })
    }
}

const remove = async (req, res) => {
    try {
        const project = await Project.findByIdAndDelete(req.params.id)
        return res.json(project)
    } catch (err) {
        return res.status(400).json({
            error: err.message
        })
    }
}

const removeAll = async (req, res) => {
    try {
        await Project.deleteMany({})
        return res.json({ message: 'All projects deleted' })
    } catch (err) {
        return res.status(400).json({
            error: err.message
        })
    }
}

export default {
    list,
    projectByID,
    create,
    update,
    remove,
    removeAll
}