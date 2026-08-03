import express from 'express'
import { deleteUser, getUser, getUsers, updateUser } from '../controllers/user.Controller.js'
import { verifyToken } from '../middleware/verifyToken.js'

const router = express.Router()

router.get("/" , getUsers)
router.get("/:id" , verifyToken , getUser)
router.patch("/:id" , verifyToken , updateUser)
router.delete("/:id" , verifyToken , deleteUser)

export default router