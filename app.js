import express from 'express'
import indexRouter from './routes/indexRouter.js'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const app = express()
const PORT = process.env.PORT || 3000

app.use(express.urlencoded({ extended: true }))

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const assetsPath = path.join(__dirname, 'public')

app.set('views', path.join(__dirname, 'views'))
app.set('view engine', 'ejs')

app.use(express.static(assetsPath))

app.use('/', indexRouter)

app.listen(PORT, () => {
    console.log(`Server is live and listening on PORT: ${PORT}`)
})
