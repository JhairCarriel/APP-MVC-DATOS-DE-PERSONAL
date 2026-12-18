
const pool = require('../conexion');

async function listar() {
  return await pool.query(
    "SELECT Codigo, Nombre, Edad, Ciudad, Telefono, Sexo, Email, DATE_FORMAT(`Fecha de nacimiento`, '%Y-%m-%d') AS FechaNacimiento, Salario, `Profesión` AS Profesion FROM personal ORDER BY Codigo"
  );
}

async function crear(p) {
  await pool.query(
    'INSERT INTO personal (Nombre, Edad, Ciudad, Telefono, Sexo, Email, `Fecha de nacimiento`, Salario, `Profesión`) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
    [
      p.Nombre,
      p.Edad || null,
      p.Ciudad || null,
      p.Telefono || null,
      p.Sexo || null,
      p.Email || null,
      p.FechaNacimiento || null,
      p.Salario || null,
      p.Profesion || null
    ]
  );
}

module.exports = { listar, crear };
