import express from 'express';
import connection from './connectMYSQL/connection.js';
import student from './routes/student.js';

const app = express();
app.use(express.json());

await connection.query(
  'CREATE TABLE IF NOT EXISTS students (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(255),age INT,className VARCHAR(20));'
);

app.use('/students', student);

console.log('mysql connection!');

app.listen(3000, () => {
  console.log('server run on port http://localhost:3000');
});
