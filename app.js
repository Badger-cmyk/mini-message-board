import express from 'express'

const app = express()
const PORT = process.env.PORT || 3000

app.get('/', (req,res) => {
    res.send('Mini Message Board')
})

app.listen(PORT, () => {
    console.log(`Server is live and listening on PORT: ${PORT}`)
})
