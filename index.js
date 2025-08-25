const express = require('express')
const router = express.Router()

router.get('/', (req, res) => {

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
      <h2>Para ingresar los numeros coloca/#/#
`
  )
})

router.get('/1/:n1/:n2', (req, res) => {
  const n1 = Number(req.params.n1)
  const n2 = Number(req.params.n2)
  const sum = n1 + n2
  res.send({
    "suma": sum,
    })
})

router.get('/2/:n1/:n2', (req, res) => {
  const n1 = Number(req.params.n1)
  const n2 = Number(req.params.n2)
  const rest = n1 - n2
  res.send({
    "resta": rest,
    })
})
  
router.get('/3/:n1/:n2', (req, res) => {
  const n1 = Number(req.params.n1)
  const n2 = Number(req.params.n2)
  const mul = n1 * n2
  res.send({
    "multiplicación": mul,
    })
})

router.get('/4/:n1/:n2', (req, res) => {
  const n1 = Number(req.params.n1)
  const n2 = Number(req.params.n2)
  const div = n1 / n2
  res.send({
    "division": div,
    })
})

module.exports = router