import express from "express"

const app = express()

app.get('/', (req, res) => {
    res.send('Hello from get route')
})

app.listen(5000, () => {
    console.log('Your server is started on port 5000')
})