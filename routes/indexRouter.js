import { Router } from "express";

const messages = [
    {
        text: "Hi there!",
        user: "Amando",
        added: new Date()
    },
    {
        text: "Hello World!",
        user: "Charles",
        added: new Date()
    }
];

const indexRouter = Router()

indexRouter.get('/', (req,res) => {
    res.render('index', { messages: messages})
})

indexRouter.get('/new', (req,res) => {
    res.render('form')
})

indexRouter.post('/new', (req,res) => {
    const { name, message } = req.body

    const newMessage = {
        text: message.trim().charAt(0).toUpperCase() + message.slice(1),
        user: name.charAt(0).toUpperCase() + name.slice(1),
        added: new Date()
    }

    messages.push(newMessage)
    res.redirect('/')
})

export default indexRouter