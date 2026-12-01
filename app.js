import express from 'express'
import indexRouter from './routes/indexRouter.js'

const app = express()
const PORT = process.env.PORT || 3000

app.use('/', indexRouter)

app.listen(PORT, () => {
    console.log(`Server is live and listening on PORT: ${PORT}`)
})
