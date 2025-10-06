# Sistema de Gestión de Seguridad y Salud en el Trabajo (SG-SST)

## 📋 Descripción

Aplicación web completa basada en la nube para la gestión del Sistema de Gestión de Seguridad y Salud en el Trabajo según el **Decreto 1072 de 2015** y la **Resolución 0312 de 2019** en Colombia.

## 🎯 Características Principales

### 1. Dashboard Ejecutivo
- Vista general de indicadores clave (KPIs)
- Gráficos de cumplimiento por estándar
- Tendencia de accidentalidad
- Actividades recientes del sistema

### 2. Ciclo PHVA (Planear, Hacer, Verificar, Actuar)

#### 📌 PLANEAR
- **Política de SST**: Definición y documentación de la política
- **Objetivos SST**: Gestión de objetivos estratégicos
- **Responsable del SG-SST**: Información del responsable y licencia
- **COPASST/Vigía**: Gestión de miembros del comité

#### ✅ HACER
- **Plan de Trabajo Anual**: Programación de actividades
- Seguimiento de ejecución
- Asignación de responsables
- Control de estados y fechas

#### 🔍 VERIFICAR
- **Inspecciones de Seguridad**: Registro y seguimiento
- **Auditorías Internas**: Programación y resultados
- Evidencias de cumplimiento

#### 🔄 ACTUAR
- **Plan de Mejoramiento**: Acciones correctivas y preventivas
- Seguimiento de no conformidades
- Medidas de mejora continua

### 3. Matriz de Riesgos (GTC 45)
- Identificación de peligros
- Valoración de riesgos
- Clasificación por nivel (Crítico, Alto, Medio, Bajo)
- Controles implementados
- Acciones de mitigación

### 4. Gestión de Accidentes e Incidentes
- Reporte de eventos
- Investigación de accidentes
- Clasificación por gravedad
- Análisis de causas
- Medidas correctivas

### 5. Capacitaciones
- Plan de formación anual
- Registro de asistencia
- Control de instructores
- Evidencias fotográficas
- Certificados

### 6. Indicadores de Gestión
- **Índice de Frecuencia (IF)**: Accidentes por cada 100 trabajadores
- **Índice de Severidad (IS)**: Días perdidos por accidentes
- **Índice de Lesión Incapacitante (ILI)**: IF x IS / 1000
- Gráficos de tendencia
- Comparativos históricos

### 7. Evaluación Resolución 0312
- Autoevaluación de estándares mínimos
- Clasificación automática:
  - **Crítico**: < 60 puntos
  - **Moderadamente Aceptable**: 60-85 puntos
  - **Aceptable**: > 85 puntos
- Distribución por ciclo PHVA:
  - Planear: 25 puntos
  - Hacer: 60 puntos
  - Verificar: 5 puntos
  - Actuar: 10 puntos
- Generación de informes

### 8. Gestión Documental
- Política de SST
- Plan de Trabajo Anual
- Matriz de Riesgos
- Registros de capacitación
- Investigación de accidentes
- Carga de documentos adicionales

## 🚀 Tecnologías Utilizadas

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Framework CSS**: Tailwind CSS
- **Gráficos**: Chart.js
- **Iconos**: Font Awesome 6
- **Almacenamiento**: localStorage (puede migrarse a backend)

## 📦 Instalación y Uso

### Opción 1: Uso Local

1. Clone o descargue el repositorio
2. Abra el archivo `sg-sst-app.html` en su navegador web
3. ¡Comience a usar la aplicación!

### Opción 2: Despliegue en Servidor Web

1. Suba el archivo `sg-sst-app.html` a su servidor web
2. Configure HTTPS para seguridad de datos
3. Acceda desde cualquier dispositivo con navegador

### Opción 3: Integración con Backend

Para un sistema empresarial completo, se recomienda:

1. **Backend**: Node.js, Python (Django/Flask), PHP (Laravel)
2. **Base de Datos**: PostgreSQL, MySQL, MongoDB
3. **Autenticación**: JWT, OAuth 2.0
4. **Almacenamiento**: AWS S3, Google Cloud Storage
5. **API REST**: Para integración con otros sistemas

## 📊 Estructura de Datos

El sistema utiliza la siguiente estructura de datos (almacenada en localStorage):

```javascript
{
  empresa: {
    nombre: "Mi Empresa S.A.S.",
    nit: "",
    sector: "",
    trabajadores: 0
  },
  politica: "",
  objetivos: [],
  responsable: {
    nombre: "",
    cargo: "",
    licencia: ""
  },
  copasst: [],
  planTrabajo: [],
  riesgos: [],
  accidentes: [],
  capacitaciones: [],
  inspecciones: [],
  auditorias: [],
  accionesMejora: [],
  evaluacion: {},
  actividades: []
}
```

## 🔐 Seguridad y Cumplimiento

### Cumplimiento Normativo
- ✅ Decreto 1072 de 2015 (Decreto Único Reglamentario del Sector Trabajo)
- ✅ Resolución 0312 de 2019 (Estándares Mínimos SG-SST)
- ✅ GTC 45 (Guía para identificación de peligros)
- ✅ Resolución 1111 de 2017 (Estándares Mínimos anteriores)

### Recomendaciones de Seguridad
1. Implementar autenticación de usuarios
2. Encriptar datos sensibles
3. Realizar backups periódicos
4. Usar HTTPS en producción
5. Implementar roles y permisos
6. Auditoría de accesos

## 📈 Roadmap de Desarrollo

### Fase 1 ✅ (Completada)
- [x] Dashboard principal
- [x] Módulos PHVA
- [x] Matriz de riesgos
- [x] Gestión de accidentes
- [x] Evaluación Res. 0312
- [x] Sistema de indicadores

### Fase 2 🚧 (Próximamente)
- [ ] Modals para entrada de datos
- [ ] Sistema de notificaciones toast
- [ ] Exportación a PDF
- [ ] Exportación a Excel
- [ ] Integración con API backend
- [ ] Sistema de usuarios y permisos

### Fase 3 🔮 (Futuro)
- [ ] App móvil (React Native / Flutter)
- [ ] Integración con ARL
- [ ] Firma digital de documentos
- [ ] Reportes a MinTrabajo
- [ ] Dashboard predictivo con IA
- [ ] Geolocalización de inspecciones

## 🛠️ Personalización

### Cambiar Colores Corporativos

Edite las clases de Tailwind en el HTML:
```html
<!-- Ejemplo: Cambiar azul por verde -->
<div class="bg-green-600">...</div>
```

### Agregar Nuevos Módulos

1. Cree una nueva sección en el HTML
2. Agregue el link en el sidebar
3. Implemente la lógica en JavaScript
4. Actualice la estructura de datos

### Integración con Backend

Ejemplo de conexión con API:

```javascript
// Guardar datos en servidor
async function guardarDatosServidor() {
  const response = await fetch('https://api.miempresa.com/sgsst', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer TOKEN'
    },
    body: JSON.stringify(appData)
  });
  
  if (response.ok) {
    mostrarNotificacion('Datos guardados en servidor', 'success');
  }
}
```

## 📱 Responsive Design

La aplicación está optimizada para:
- 🖥️ Desktop (1920px+)
- 💻 Laptop (1366px - 1919px)
- 📱 Tablet (768px - 1365px)
- 📱 Mobile (320px - 767px)

## 🤝 Contribuir

Si desea mejorar este sistema:

1. Fork del repositorio
2. Cree una rama para su feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit de cambios (`git commit -am 'Agregar nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Cree un Pull Request

## 📞 Soporte

Para soporte técnico o consultas:
- 📧 Email: soporte@sgsst.com
- 📱 WhatsApp: +57 XXX XXX XXXX
- 🌐 Web: www.sgsst.com

## 📄 Licencia

Este sistema está disponible bajo licencia MIT. Puede usarlo libremente para su empresa.

## ⚠️ Disclaimer

Este sistema es una herramienta de gestión. La responsabilidad del cumplimiento legal del SG-SST recae en la empresa y el responsable designado. Se recomienda validación por parte de profesionales licenciados en SST.

## 🎓 Referencias

- [Decreto 1072 de 2015](https://www.mintrabajo.gov.co/documents/20147/0/DUR+Sector+Trabajo+Actualizado+a+15+de+abril++de+2016.pdf)
- [Resolución 0312 de 2019](https://www.mintrabajo.gov.co/documents/20147/59995826/Resolucion+0312+de+2019-+Estandares+Minimos+del+Sistema+de+la+Seguridad+y+Salud.pdf)
- [Guía Técnica Colombiana GTC 45](https://www.icontec.org/)
- [MinTrabajo Colombia](https://www.mintrabajo.gov.co/)

## 📊 Capturas de Pantalla

### Dashboard Principal
![Dashboard](screenshots/dashboard.png)

### Matriz de Riesgos
![Matriz de Riesgos](screenshots/matriz-riesgos.png)

### Evaluación Res. 0312
![Evaluación](screenshots/evaluacion.png)

---

**Desarrollado con ❤️ para mejorar la seguridad y salud de los trabajadores colombianos**

**Versión:** 1.0.0  
**Última actualización:** Octubre 2025
