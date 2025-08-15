const express = require('express')
const app = express()
const PORT = 3000

const n1 = 15
const n2 = 8

app.get('/suma', (req, res) => {
  const sum = n1 + n2

  res.send({
    "suma": sum,
    })
})

app.get('/resta', (req, res) => {
  const rest = n1 - n2

  res.send({
    "resta": rest,
    })
})

app.get('/multiplicacion', (req, res) => {
  const mul = n1 * n2

  res.send({
    "multiplicación": mul,
    })
})

app.get('/division', (req, res) => {
  const div = n1 / n2

  res.send({
    "division": div,
    })
})



app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
})
