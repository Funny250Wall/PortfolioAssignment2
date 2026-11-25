import User from '../model/user.model.js'
import jwt from 'jsonwebtoken'
import config from '../../config/config.js'

export const signup = async (req, res) => {
  const { name, email, password } = req.body

const user = await User.create({
    name,
    email,
    password
})

  res.status(201).json({
    message: "User created successfully"
})
}

export const signin = async (req, res) => {
  const { email, password } = req.body

  const user = await User.findOne({ email })
  if (!user) return res.status(404).json({ message: "User not found" })

  const match = user.encryptPassword(password) === user.hashed_password
  if (!match) return res.status(400).json({ message: "Invalid password" })

  const token = jwt.sign(
    { id: user._id, email: user.email, role: user.role },
    config.jwtSecret,
    { expiresIn: "1h" }
  )

  res.json({ token })
  
}
export const signout = (req, res) => {
    res.json({ message: "Signed out successfully" })
}