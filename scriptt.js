import express from 'express'

const app = express()

app.get('/', (req, res) => {
  res.send('Hello  World')
})

app.get('/home', (req, res) => {
  res.send('You are at home right now ')
})

app.get('/about', (req, res) => {
  res.send('You are at about page right now my guy!')
})

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000')
})