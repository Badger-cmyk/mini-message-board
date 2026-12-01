import { Router } from "express";

const messages = [
    {
        text: "Hi there! I'm new here.",
        user: "Amando",
        added: new Date()
    },
    {
        text: "Hello World!",
        user: "Charles",
        added: new Date()
    },
    {
        text: "Three pointers get the highlights but a well-run pick and roll is pure poetry.",
        user: "Hoops",
        added: new Date("2026-11-29T21:05:00")
    },
    {
        text: "Spent three hours debugging. It was a missing comma. I'm fine.",
        user: "Dev0psy",
        added: new Date("2026-11-30T14:12:00")
    },
    {
        text: "When's Beyond The Spiderverse dropping? Anyone?...",
        user: "MarcusAurelius",
        added: new Date("2026-11-28T09:16:13")
    },
    {
        text: "..........",
        user: "Anonymous",
        added: new Date("2026-11-25T09:04:53")
    },
    {
        text: "Sindarov leads Gukesh 4-2 going into game 7.",
        user: "Notaddictedtochess",
        added: new Date("2026-11-23T09:19:27")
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

indexRouter.get('/messages/:messageId', (req,res) => {
    const index = Number(req.params.messageId)

    const message = messages[index]

    if(!message){
        return res.status(404).send('Message not found')
    }

    res.render('message', { message: message })
})

export default indexRouter