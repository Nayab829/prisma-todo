import {Router} from "express"
import { createTodo, deleteTodo, listTodos, updateTodo } from "../controllers/todos.controllers.js"
const router = Router()

router.post("/",createTodo)
router.get("/",listTodos)
router.put("/:id",updateTodo)
router.delete("/:id",deleteTodo)


export default router