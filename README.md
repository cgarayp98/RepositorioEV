# RepositorioEV

# Clínica Aleph

## Pregunta elegida:

#  ESPERAS Y BRECHAS P1

**Compara el tiempo de espera entre previsiones y especialidades. ¿Hay brechas que merezcan intervención?**

con la intención de responder las hipótesis planteadas:

**Hipótesis 1. Previsión:** los pacientes Fonasa esperan más que los de Isapre y Particular.

**Hipótesis 2. Especialidad:** existen diferencias en el tiempo de espera entre especialidades.

**Hipótesis 3. Tipo de atención:** las atenciones de urgencia esperan menos que las de control, por lo que el tipo de atención debe considerarse al comparar previsiones y especialidades.

### Hito 1: Exploración de datos

## 1. Conocer los datos (diccionario)

- Se realizará un desglose de cada dataset a modo de comprender en primera instancia los datos que tenemos en frente.

# Hallazgos (agenda, pacientes y atenciones)

 # Pacientes: 
 
 - Según la exploración de datos en esta sección, a partir del desglose de los datos y gráfico, se pueden observar edades escritas como texto (40 años, 59,), 60 vacías, al menos una imposible (140) y Ñuñoa escrita de cuatro formas.

 # Agenda: 

 - Son solo 7 profesionales, sin nulos ni duplicados, siendo la base de datos más limpia de las tres.

 # Atenciones: 

 - Las medianas de espera son Fonasa 47 min, Isapre 48 min y Particular 49 min (promedios: 48,2, 48,7 y 49,2). La diferencia máxima es de 2 minutos en la mediana, y Fonasa es el grupo que menos espera.

 - Utilizaremos la mediana porque los valores extremos pueden afectar la media y no reflejar la realidad de la mayoría de los pacientes.

 # Principales hallazgos: 

 - Encontramos 237 filas duplicadas, especialidades escritas de varias formas, dos formatos de fecha y esperas de 999 minutos que parecen un código de error.

 # Hito 2: Limpieza y análisis

- Eliminación de duplicados.
- Las esperas de 999 parecen un código de error, así que se dejaron como dato faltante.
- De esta manera queda un número real de 7.821 de atenciones y que tienen un tiempo de espera registrado.
- Brechas entre medianas: previsión 2 min, especialidad 11 min y tipo de atención 17 min.
- Al mirar solo los controles, las especialidades quedan entre 50 y 53 min.

## Hito 3: aplicación

- La base SQLite guarda los datos limpios, FastAPI los consulta y React muestra los resultados con un filtro por tipo de atención.


## Conclusión
No hay brechas por previsión o especialidad que justifiquen intervención.
La mayor diferencia está entre Control (52 min) y Urgencia (35 min).

**Limitaciones:**
 
- Datos sintéticos, solo 93 pacientes con atenciones de un universo de 3.200, en donde 999
interpretado como error y usó 10 minutos como criterio para considerar relevante una brecha.

## Cómo levantar la app
1. pip install -r requirements.txt
2. Ejecutar H2_analisis.ipynb completo.
3. Terminal 1: uvicorn main:app --app-dir backend --port 8000
4. Terminal 2: cd frontend && npm install && npm run dev
5. Abrir el puerto 5173.

- Usé Claude como asistente: generó buena parte del código y de los borradores, y me ayudó a corregir errores. Yo lo ejecuté y adapté en Codespaces.

## Prompts de IA utilizados

### Planificación y H1
- ¿Me podrías ayudar a realizar la evaluación si te cargo las instrucciones?
- Faltaría el desglose de los otros dos datasets.
- Comparte conmigo el código para corregir estos errores.

### H2 

- ¿Qué código uso para la limpieza y obtener las atenciones para el análisis?

### H3

 ¿En qué consiste el error que muestran estos pantallazos?

### Revisión

- No se ejecutan todos los códigos como al principio, ¿qué sucede?
