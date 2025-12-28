import express from 'express';
import connection from '../connectMYSQL/connection.js';

const student = express();
student.post('/', async (req, res) => {
  try {
    const studentBody = req.body;
    const bodyLen = Object.keys(studentBody);
    if (
      studentBody.name &&
      studentBody.age &&
      studentBody.className &&
      bodyLen.length === 3
    ) {
      const sql = `INSERT INTO students (name,age,classname) VALUES (?,?,?)`;
      connection.query(sql, [
        studentBody.name,
        studentBody.age,
        studentBody.className,
      ]);
      res.status(200).send('student create!');
    }
    res.status(400).send('missing fields');
  } catch (err) {
    console.error(err.message);
  }
});

student.get('/', async (req, res) => {
  try {
    const data = await connection.query('SELECT * FROM students');
    const countStudents = data[0].length;
    res.status(200).json({
      count: countStudents,
      students: data[0],
    });
  } catch (err) {
    console.error(err.message);
  }
});

student.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const data = await connection.query('SELECT * FROM students');
    for (let i = 0; i < data[0].length; i++) {
      if (data[0][i].id == id) {
        res.status(200).send(data[0][i]);
      }
    }
    res.status(404).send('id not found');
  } catch (err) {
    console.error(err.message);
  }
});

student.put('/:id', async (req, res) => {
  const { id } = req.params;
  const updateBode = req.body;
  const lenUpdateBode = Object.keys(updateBode);
  if (
    updateBode.name &&
    updateBode.age &&
    updateBode.className &&
    lenUpdateBode.length === 3
  ) {
    const data = await connection.query('SELECT * FROM students');
    for (let i = 0; i < data[o].length; i++) {
      if (data[0][i].id == id) {
        await connection.query(`UPDATE students SET `);
      }
    }
  }
});
export default student;
