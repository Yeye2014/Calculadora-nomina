/**
 * Backend API Example for SG-SST System
 * Framework: Express.js (Node.js)
 * Database: MongoDB with Mongoose
 * 
 * Este es un ejemplo de cómo implementar un backend para el sistema SG-SST
 */

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Conexión a MongoDB
mongoose.connect('mongodb://localhost:27017/sgsst', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

// ==================== SCHEMAS ====================

// Schema de Usuario
const usuarioSchema = new mongoose.Schema({
  nombre: String,
  email: { type: String, unique: true },
  password: String,
  rol: { type: String, enum: ['admin', 'responsable', 'trabajador'], default: 'trabajador' },
  empresa: { type: mongoose.Schema.Types.ObjectId, ref: 'Empresa' },
  activo: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});

// Schema de Empresa
const empresaSchema = new mongoose.Schema({
  nombre: String,
  nit: String,
  sector: String,
  direccion: String,
  telefono: String,
  email: String,
  numeroTrabajadores: Number,
  nivelRiesgo: { type: String, enum: ['I', 'II', 'III', 'IV', 'V'] },
  arl: String,
  createdAt: { type: Date, default: Date.now }
});

// Schema de Riesgo
const riesgoSchema = new mongoose.Schema({
  empresa: { type: mongoose.Schema.Types.ObjectId, ref: 'Empresa' },
  proceso: String,
  actividad: String,
  peligro: String,
  tipo: { type: String, enum: ['Físico', 'Químico', 'Biológico', 'Ergonómico', 'Psicosocial', 'Mecánico', 'Eléctrico', 'Locativo', 'Condiciones de seguridad'] },
  efectos: String,
  controles: String,
  nivelRiesgo: { type: String, enum: ['Bajo', 'Medio', 'Alto', 'Crítico'] },
  probabilidad: Number,
  consecuencia: Number,
  valoracionRiesgo: Number,
  estado: { type: String, enum: ['Activo', 'Controlado', 'Eliminado'], default: 'Activo' },
  createdAt: { type: Date, default: Date.now },
  updatedAt: Date
});

// Schema de Accidente
const accidenteSchema = new mongoose.Schema({
  empresa: { type: mongoose.Schema.Types.ObjectId, ref: 'Empresa' },
  trabajador: {
    nombre: String,
    cedula: String,
    cargo: String
  },
  fecha: Date,
  hora: String,
  lugar: String,
  tipo: { type: String, enum: ['Accidente de Trabajo', 'Incidente', 'Enfermedad Laboral'] },
  descripcion: String,
  parteDelCuerpo: String,
  gravedad: { type: String, enum: ['Leve', 'Moderado', 'Grave', 'Mortal'] },
  diasIncapacidad: Number,
  causasInmediatas: String,
  causasBasicas: String,
  accionesCorrectivas: String,
  responsableInvestigacion: String,
  fechaInvestigacion: Date,
  estado: { type: String, enum: ['Reportado', 'En Investigación', 'Cerrado'], default: 'Reportado' },
  evidencias: [String],
  createdAt: { type: Date, default: Date.now }
});

// Schema de Capacitación
const capacitacionSchema = new mongoose.Schema({
  empresa: { type: mongoose.Schema.Types.ObjectId, ref: 'Empresa' },
  tema: String,
  objetivo: String,
  fecha: Date,
  duracion: Number, // en horas
  instructor: {
    nombre: String,
    empresa: String,
    licencia: String
  },
  asistentes: [{
    nombre: String,
    cedula: String,
    cargo: String,
    firma: String,
    asistio: Boolean
  }],
  metodologia: String,
  evaluacion: Boolean,
  evidencias: [String], // URLs de fotos o documentos
  estado: { type: String, enum: ['Programada', 'Realizada', 'Cancelada'], default: 'Programada' },
  createdAt: { type: Date, default: Date.now }
});

// Schema de Plan de Trabajo
const planTrabajoSchema = new mongoose.Schema({
  empresa: { type: mongoose.Schema.Types.ObjectId, ref: 'Empresa' },
  anio: Number,
  actividades: [{
    nombre: String,
    objetivo: String,
    responsable: String,
    fechaInicio: Date,
    fechaFin: Date,
    presupuesto: Number,
    estado: { type: String, enum: ['Pendiente', 'En Progreso', 'Completada', 'Cancelada'], default: 'Pendiente' },
    avance: { type: Number, default: 0 }, // porcentaje
    evidencias: [String]
  }],
  createdAt: { type: Date, default: Date.now },
  updatedAt: Date
});

// Schema de Evaluación Res. 0312
const evaluacionSchema = new mongoose.Schema({
  empresa: { type: mongoose.Schema.Types.ObjectId, ref: 'Empresa' },
  fecha: Date,
  evaluador: String,
  estandares: {
    planear: [{
      estandar: String,
      peso: Number,
      cumplimiento: { type: Number, enum: [0, 0.5, 1], default: 0 },
      observaciones: String
    }],
    hacer: [{
      estandar: String,
      peso: Number,
      cumplimiento: { type: Number, enum: [0, 0.5, 1], default: 0 },
      observaciones: String
    }],
    verificar: [{
      estandar: String,
      peso: Number,
      cumplimiento: { type: Number, enum: [0, 0.5, 1], default: 0 },
      observaciones: String
    }],
    actuar: [{
      estandar: String,
      peso: Number,
      cumplimiento: { type: Number, enum: [0, 0.5, 1], default: 0 },
      observaciones: String
    }]
  },
  puntajes: {
    planear: Number,
    hacer: Number,
    verificar: Number,
    actuar: Number,
    total: Number
  },
  clasificacion: { type: String, enum: ['Crítico', 'Moderadamente Aceptable', 'Aceptable'] },
  planMejoramiento: String,
  createdAt: { type: Date, default: Date.now }
});

// Modelos
const Usuario = mongoose.model('Usuario', usuarioSchema);
const Empresa = mongoose.model('Empresa', empresaSchema);
const Riesgo = mongoose.model('Riesgo', riesgoSchema);
const Accidente = mongoose.model('Accidente', accidenteSchema);
const Capacitacion = mongoose.model('Capacitacion', capacitacionSchema);
const PlanTrabajo = mongoose.model('PlanTrabajo', planTrabajoSchema);
const Evaluacion = mongoose.model('Evaluacion', evaluacionSchema);

// ==================== MIDDLEWARE DE AUTENTICACIÓN ====================

const verificarToken = (req, res, next) => {
  const token = req.headers['authorization']?.split(' ')[1];
  
  if (!token) {
    return res.status(403).json({ error: 'Token no proporcionado' });
  }
  
  jwt.verify(token, process.env.JWT_SECRET || 'secret_key', (err, decoded) => {
    if (err) {
      return res.status(401).json({ error: 'Token inválido' });
    }
    req.userId = decoded.id;
    next();
  });
};

// ==================== RUTAS DE AUTENTICACIÓN ====================

// Registro de usuario
app.post('/api/auth/register', async (req, res) => {
  try {
    const { nombre, email, password, rol } = req.body;
    
    const usuarioExiste = await Usuario.findOne({ email });
    if (usuarioExiste) {
      return res.status(400).json({ error: 'El usuario ya existe' });
    }
    
    const hashedPassword = await bcrypt.hash(password, 10);
    
    const usuario = new Usuario({
      nombre,
      email,
      password: hashedPassword,
      rol: rol || 'trabajador'
    });
    
    await usuario.save();
    
    res.status(201).json({ mensaje: 'Usuario creado exitosamente' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Login
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    const usuario = await Usuario.findOne({ email });
    if (!usuario) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }
    
    const passwordValido = await bcrypt.compare(password, usuario.password);
    if (!passwordValido) {
      return res.status(401).json({ error: 'Contraseña incorrecta' });
    }
    
    const token = jwt.sign(
      { id: usuario._id, rol: usuario.rol },
      process.env.JWT_SECRET || 'secret_key',
      { expiresIn: '24h' }
    );
    
    res.json({
      token,
      usuario: {
        id: usuario._id,
        nombre: usuario.nombre,
        email: usuario.email,
        rol: usuario.rol
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== RUTAS DE EMPRESA ====================

// Obtener empresa
app.get('/api/empresa/:id', verificarToken, async (req, res) => {
  try {
    const empresa = await Empresa.findById(req.params.id);
    if (!empresa) {
      return res.status(404).json({ error: 'Empresa no encontrada' });
    }
    res.json(empresa);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Crear/Actualizar empresa
app.post('/api/empresa', verificarToken, async (req, res) => {
  try {
    const empresa = new Empresa(req.body);
    await empresa.save();
    res.status(201).json(empresa);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== RUTAS DE RIESGOS ====================

// Listar riesgos
app.get('/api/riesgos', verificarToken, async (req, res) => {
  try {
    const { empresaId } = req.query;
    const riesgos = await Riesgo.find({ empresa: empresaId });
    res.json(riesgos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Crear riesgo
app.post('/api/riesgos', verificarToken, async (req, res) => {
  try {
    const riesgo = new Riesgo(req.body);
    await riesgo.save();
    res.status(201).json(riesgo);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Actualizar riesgo
app.put('/api/riesgos/:id', verificarToken, async (req, res) => {
  try {
    const riesgo = await Riesgo.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: new Date() },
      { new: true }
    );
    res.json(riesgo);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Eliminar riesgo
app.delete('/api/riesgos/:id', verificarToken, async (req, res) => {
  try {
    await Riesgo.findByIdAndDelete(req.params.id);
    res.json({ mensaje: 'Riesgo eliminado' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== RUTAS DE ACCIDENTES ====================

// Listar accidentes
app.get('/api/accidentes', verificarToken, async (req, res) => {
  try {
    const { empresaId, anio } = req.query;
    let query = { empresa: empresaId };
    
    if (anio) {
      const inicioAnio = new Date(anio, 0, 1);
      const finAnio = new Date(anio, 11, 31);
      query.fecha = { $gte: inicioAnio, $lte: finAnio };
    }
    
    const accidentes = await Accidente.find(query).sort({ fecha: -1 });
    res.json(accidentes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Crear accidente
app.post('/api/accidentes', verificarToken, async (req, res) => {
  try {
    const accidente = new Accidente(req.body);
    await accidente.save();
    res.status(201).json(accidente);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== RUTAS DE CAPACITACIONES ====================

// Listar capacitaciones
app.get('/api/capacitaciones', verificarToken, async (req, res) => {
  try {
    const { empresaId } = req.query;
    const capacitaciones = await Capacitacion.find({ empresa: empresaId }).sort({ fecha: -1 });
    res.json(capacitaciones);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Crear capacitación
app.post('/api/capacitaciones', verificarToken, async (req, res) => {
  try {
    const capacitacion = new Capacitacion(req.body);
    await capacitacion.save();
    res.status(201).json(capacitacion);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== RUTAS DE INDICADORES ====================

// Calcular indicadores
app.get('/api/indicadores', verificarToken, async (req, res) => {
  try {
    const { empresaId, anio } = req.query;
    
    // Obtener datos de la empresa
    const empresa = await Empresa.findById(empresaId);
    
    // Contar accidentes del año
    const inicioAnio = new Date(anio, 0, 1);
    const finAnio = new Date(anio, 11, 31);
    
    const accidentes = await Accidente.find({
      empresa: empresaId,
      fecha: { $gte: inicioAnio, $lte: finAnio }
    });
    
    const numeroAccidentes = accidentes.length;
    const diasPerdidos = accidentes.reduce((sum, acc) => sum + (acc.diasIncapacidad || 0), 0);
    
    // Calcular horas hombre trabajadas (aproximado)
    const horasHombre = empresa.numeroTrabajadores * 2080; // 52 semanas * 40 horas
    
    // Calcular índices
    const indiceGravedad = empresa.numeroTrabajadores > 0 
      ? (numeroAccidentes / empresa.numeroTrabajadores) * 100 
      : 0;
    
    const indiceSeveridad = horasHombre > 0 
      ? (diasPerdidos * 240000) / horasHombre 
      : 0;
    
    const indiceILI = (indiceGravedad * indiceSeveridad) / 1000;
    
    res.json({
      numeroAccidentes,
      diasPerdidos,
      horasHombre,
      indiceGravedad: indiceGravedad.toFixed(2),
      indiceSeveridad: indiceSeveridad.toFixed(2),
      indiceILI: indiceILI.toFixed(2)
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== RUTAS DE EVALUACIÓN ====================

// Crear/Actualizar evaluación
app.post('/api/evaluacion', verificarToken, async (req, res) => {
  try {
    const { empresaId, estandares } = req.body;
    
    // Calcular puntajes
    let puntajePlanear = 0;
    let puntajeHacer = 0;
    let puntajeVerificar = 0;
    let puntajeActuar = 0;
    
    estandares.planear.forEach(e => {
      puntajePlanear += e.peso * e.cumplimiento;
    });
    estandares.hacer.forEach(e => {
      puntajeHacer += e.peso * e.cumplimiento;
    });
    estandares.verificar.forEach(e => {
      puntajeVerificar += e.peso * e.cumplimiento;
    });
    estandares.actuar.forEach(e => {
      puntajeActuar += e.peso * e.cumplimiento;
    });
    
    const puntajeTotal = puntajePlanear + puntajeHacer + puntajeVerificar + puntajeActuar;
    
    let clasificacion = 'Crítico';
    if (puntajeTotal > 85) clasificacion = 'Aceptable';
    else if (puntajeTotal >= 60) clasificacion = 'Moderadamente Aceptable';
    
    const evaluacion = new Evaluacion({
      empresa: empresaId,
      fecha: new Date(),
      estandares,
      puntajes: {
        planear: puntajePlanear,
        hacer: puntajeHacer,
        verificar: puntajeVerificar,
        actuar: puntajeActuar,
        total: puntajeTotal
      },
      clasificacion
    });
    
    await evaluacion.save();
    res.status(201).json(evaluacion);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Obtener última evaluación
app.get('/api/evaluacion/:empresaId', verificarToken, async (req, res) => {
  try {
    const evaluacion = await Evaluacion.findOne({ empresa: req.params.empresaId })
      .sort({ createdAt: -1 });
    res.json(evaluacion);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== SERVIDOR ====================

app.listen(PORT, () => {
  console.log(`Servidor SG-SST corriendo en puerto ${PORT}`);
});

module.exports = app;
