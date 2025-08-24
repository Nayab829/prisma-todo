import { prisma } from "../prisma.js"

export const listTodos = async (req, res) => {
    const todos = await prisma.todo.findMany()
    res.json(todos);
}


export const createTodo = async (req, res) => {
    const { title } = req.body;
    const todo = await prisma.todo.create({ data: { title } })
    res.json(todo)
}

export const updateTodo = async (req, res) => {
    const { id } = req.params;
    const { completed } = req.body;
    const todo = await prisma.todo.update(
        { where: { id: Number(id) } ,
         data: { completed } }
    )
    res.json(todo)

}

export const deleteTodo = async (req, res) => {
    const { id } = req.params;
    await prisma.todo.delete({ where: { id: Number(id) } })
    res.json({ message: "Todo deleted" })
}