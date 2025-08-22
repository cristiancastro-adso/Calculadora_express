const express = require('express')
const app = express()
const PORT = 3000

const n1 = 15
const n2 = 8

app.get('/', (req, res) => {

  res.send(`
      <h1>Bienvenido a la Calculadora</h1>
      <hr/>
      <h2>Opciones</h2>
      <br/>
      <ul>
        <li><p>/1 = Suma</p> </li>
        <li><p>/2 = Resta</p> </li>
        <li><p>/3 = Multiplicación</p> </li>
        <li><p>/4 = Division</p> </li>
      </ul>
      <h2>coloca cualquier opcion en la URL<h2/>
`
  )
})

app.get('/1', (req, res) => {
  const sum = n1 + n2

  res.send({
    "suma": sum,
    })
})

app.get('/2', (req, res) => {
  const rest = n1 - n2

  res.send({
    "resta": rest,
    })
})

app.get('/3', (req, res) => {
  const mul = n1 * n2

  res.send({
    "multiplicación": mul,
    })
})

app.get('/4', (req, res) => {
  const div = n1 / n2

  res.send({
    "division": div,
    })
})



app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
})
