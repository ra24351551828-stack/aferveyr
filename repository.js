import { conection } from './conection.js';

// ALUNO
export async function listarAlunos() {
  const comando = `SELECT * FROM aluno`;
  const [registros] = await conection.query(comando);
  return registros;
}

export async function inserirAluno(novoAluno) {
  const comando = `
    INSERT INTO aluno (nome, idade, curso_id)
    VALUES (?, ?, ?)
  `;
  const [info] = await conection.query(comando, [novoAluno.nome, novoAluno.idade, novoAluno.curso_id]);
  return info.insertId;
}

// CURSO
export async function listarCursos() {
  const comando = `SELECT * FROM curso`;
  const [registros] = await conection.query(comando);
  return registros;
}

export async function inserirCurso(novoCurso) {
  const comando = `
    INSERT INTO curso (nome, carga_horaria, area)
    VALUES (?, ?, ?)
  `;
  const [info] = await conection.query(comando, [novoCurso.nome, novoCurso.carga_horaria, novoCurso.area]);
  return info.insertId;
}

// PROFESSOR
export async function listarProfessores() {
  const comando = `SELECT * FROM professor`;
  const [registros] = await conection.query(comando);
  return registros;
}

export async function inserirProfessor(novoProfessor) {
  const comando = `
    INSERT INTO professor (nome, departamento_id)
    VALUES (?, ?)
  `;
  const [info] = await conection.query(comando, [novoProfessor.nome, novoProfessor.departamento_id]);
  return info.insertId;
}

// DISCIPLINA
export async function listarDisciplinas() {
  const comando = `SELECT * FROM disciplina`;
  const [registros] = await conection.query(comando);
  return registros;
}

export async function inserirDisciplina(novaDisciplina) {
  const comando = `
    INSERT INTO disciplina (nome, professor_id)
    VALUES (?, ?)
  `;
  const [info] = await conection.query(comando, [novaDisciplina.nome, novaDisciplina.professor_id]);
  return info.insertId;
}

// MATRICULA
export async function listarMatriculas() {
  const comando = `SELECT * FROM matricula`;
  const [registros] = await conection.query(comando);
  return registros;
}

export async function inserirMatricula(novaMatricula) {
  const comando = `
    INSERT INTO matricula (aluno_id, turma_id, data_matricula)
    VALUES (?, ?, ?)
  `;
  const [info] = await conection.query(comando, [novaMatricula.aluno_id, novaMatricula.turma_id, novaMatricula.data_matricula]);
  return info.insertId;
}

// SALA
export async function listarSalas() {
  const comando = `SELECT * FROM sala`;
  const [registros] = await conection.query(comando);
  return registros;
}

export async function inserirSala(novaSala) {
  const comando = `
    INSERT INTO sala (nome, capacidade)
    VALUES (?, ?)
  `;
  const [info] = await conection.query(comando, [novaSala.nome, novaSala.capacidade]);
  return info.insertId;
}

// DEPARTAMENTO
export async function listarDepartamentos() {
  const comando = `SELECT * FROM departamento`;
  const [registros] = await conection.query(comando);
  return registros;
}

export async function inserirDepartamento(novoDepartamento) {
  const comando = `
    INSERT INTO departamento (nome)
    VALUES (?)
  `;
  const [info] = await conection.query(comando, [novoDepartamento.nome]);
  return info.insertId;
}

// TURMA
export async function listarTurmas() {
  const comando = `SELECT * FROM turma`;
  const [registros] = await conection.query(comando);
  return registros;
}

export async function inserirTurma(novaTurma) {
  const comando = `
    INSERT INTO turma (nome, sala_id)
    VALUES (?, ?)
  `;
  const [info] = await conection.query(comando, [novaTurma.nome, novaTurma.sala_id]);
  return info.insertId;
}

// NOTA
export async function listarNotas() {
  const comando = `SELECT * FROM nota`;
  const [registros] = await conection.query(comando);
  return registros;
}

export async function inserirNota(novaNota) {
  const comando = `
    INSERT INTO nota (aluno_id, disciplina_id, valor)
    VALUES (?, ?, ?)
  `;
  const [info] = await conection.query(comando, [novaNota.aluno_id, novaNota.disciplina_id, novaNota.valor]);
  return info.insertId;
}

// USUARIO
export async function listarUsuarios() {
  const comando = `SELECT * FROM usuario`;
  const [registros] = await conection.query(comando);
  return registros;
}

export async function inserirUsuario(novoUsuario) {
  const comando = `
    INSERT INTO usuario (nome, email, senha)
    VALUES (?, ?, ?)
  `;
  const [info] = await conection.query(comando, [novoUsuario.nome, novoUsuario.email, novoUsuario.senha]);
  return info.insertId;
}
