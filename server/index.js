const express = require('express'); 

const app = express();

const mysql = require('mysql');
const cors = require('cors');

app.use(express.json());
app.use(cors());

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'empleados_crud'
});

app.listen(3001, () => {
  console.log('Server is running on port 3001');
});
app.get('/', (req, res) => {
  res.send('Hello, World!');
});

app.post('/create', (req, res) => {
    const nombre = req.body.nombre;
    const edad = req.body.edad;
    const pais = req.body.pais;
    const cargo = req.body.cargo;
    const anios = req.body.anios;

    db.query('INSERT INTO empleados (nombre, edad, pais, cargo, anios) VALUES (?, ?, ?, ?, ?)', 
    [nombre, edad, pais, cargo, anios], 
    (err, result) => {
      if (err) {
        console.log(err);
        res.status(500).send('Error al crear el empleado');
      } else {
        res.send(result);
      }
    }
  );
});
app.get('/empleados', (req, res) => {
  db.query('SELECT * FROM empleados', (err, result) => {
    if (err) {
        console.log(err);
        res.status(500).send('Error al obtener los empleados');
    } else {
        res.json(result);
    }       
    });
});

app.put('/update', (req, res) => {
    const id = req.body.id;
    const nombre = req.body.nombre;
    const edad = req.body.edad;
    const pais = req.body.pais;
    const cargo = req.body.cargo;
    const anios = req.body.anios;

    db.query('UPDATE empleados SET nombre = ?, edad = ?, pais = ?, cargo = ?, anios = ? WHERE id = ?', 
        [nombre, edad, pais, cargo, anios, id],
    (err, result) => {
      if (err) {
        console.log(err);
        res.status(500).send('Error al actualizar el empleado');
      } else {
        res.send(result);
      }
    }
  );
  
});

app.delete('/delete/:id', (req, res) => {
    const id = req.params.id;

    db.query('DELETE FROM empleados  WHERE id = ?',id,
    (err, result) => {
      if (err) {
        console.log(err);
        res.status(500).send('Error al eliminar el empleado');
      } else {
        res.send(result);
      }
    }
  );
  
});