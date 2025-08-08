import express from 'express';

import { listarAlunos, inserirAluno } from './alunoRepository.js';
import { listarCursos, inserirCurso } from './cursoRepository.js';
import { listarProfessores, inserirProfessor } from './professorRepository.js';
import { listarDisciplinas, inserirDisciplina } from './disciplinaRepository.js';
import { listarMatriculas, inserirMatricula } from './matriculaRepository.js';
import { listarSalas, inserirSala } from './salaRepository.js';
import { listarDepartamentos, inserirDepartamento } from './departamentoRepository.js';
import { listarTurmas, inserirTurma } from './turmaRepository.js';
import { listarNotas, inserirNota } from './notaRepository.js';
import { listarUsuarios, inserirUsuario } from './usuarioRepository.js';

const api = express();
api.use(express.json());

// ALUNO
api.get('/aluno', async (req, res) => {
  const lista = await listarAlunos();
  res.send(lista);
});
api.post('/aluno', async (req, res) => {
  const novo = req.body;
  const id = await inserirAluno(novo);
  res.send({ novoId: id });
});

// CURSO
api.get('/curso', async (req, res) => {
  const lista = await listarCursos();
  res.send(lista);
});
api.post('/curso', async (req, res) => {
  const novo = req.body;
  const id = await inserirCurso(novo);
  res.send({ novoId: id });
});

// PROFESSOR
api.get('/professor', async (req, res) => {
  const lista = await listarProfessores();
  res.send(lista);
});
api.post('/professor', async (req, res) => {
  const novo = req.body;
  const id = await inserirProfessor(novo);
  res.send({ novoId: id });
});

// DISCIPLINA
api.get('/disciplina', async (req, res) => {
  const lista = await listarDisciplinas();
  res.send(lista);
});
api.post('/disciplina', async (req, res) => {
  const novo = req.body;
  const id = await inserirDisciplina(novo);
  res.send({ novoId: id });
});

// MATRICULA
api.get('/matricula', async (req, res) => {
  const lista = await listarMatriculas();
  res.send(lista);
});
api.post('/matricula', async (req, res) => {
  const novo = req.body;
  const id = await inserirMatricula(novo);
  res.send({ novoId: id });
});

// SALA
api.get('/sala', async (req, res) => {
  const lista = await listarSalas();
  res.send(lista);
});
api.post('/sala', async (req, res) => {
  const novo = req.body;
  const id = await inserirSala(novo);
  res.send({ novoId: id });
});

// DEPARTAMENTO
api.get('/departamento', async (req, res) => {
  const lista = await listarDepartamentos();
  res.send(lista);
});
api.post('/departamento', async (req, res) => {
  const novo = req.body;
  const id = await inserirDepartamento(novo);
  res.send({ novoId: id });
});

// TURMA
api.get('/turma', async (req, res) => {
  const lista = await listarTurmas();
  res.send(lista);
});
api.post('/turma', async (req, res) => {
  const novo = req.body;
  const id = await inserirTurma(novo);
  res.send({ novoId: id });
});

// NOTA
api.get('/nota', async (req, res) => {
  const lista = await listarNotas();
  res.send(lista);
});
api.post('/nota', async (req, res) => {
  const novo = req.body;
  const id = await inserirNota(novo);
  res.send({ novoId: id });
});

// USUARIO
api.get('/usuario', async (req, res) => {
  const lista = await listarUsuarios();
  res.send(lista);
});
api.post('/usuario', async (req, res) => {
  const novo = req.body;
  const id = await inserirUsuario(novo);
  res.send({ novoId: id });
});

api.listen(5010, () => console.log('API rodando na porta 5010'));
