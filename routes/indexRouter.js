import { Router } from "express";

const indexRouter = Router()

indexRouter.get('/', (req,res) => {
    res.send('Mini Message Board')
})

indexRouter.get('/new', (req,res) => {
    res.send('New Message')
})

export default indexRouter