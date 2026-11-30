## SPRINT 5 

## Qué es 
Una aplicacion que gestiona un centro de capacitaciones.

## Link del Demo
**Demo:** https://sprint-5-crud.netlify.app/


## Qué recurso administra y qué API usás (tu backend o MockAPI, con el link / la doc).
Gestiona una MockAPi de cursos de formación correspondiente al área de Desarrollo de Software. 
Cada curso, posee atributos como titulo, docente, imagen, duracion total del curso, precio, estado (activo/inactivo), id.

**Link:** https://6b0345779e7cafb37dbf30d0.mockapi.io/api/cursos

## Cómo correrlo 

1. pnpm install

2. Crear el archivo .env con base en el archivo .env.example

3. pnpm run dev


## Decisiones tomadas
1. Mantener la misma arquitectura vista en el Sprint 3 y 4. 
2. Reutilizar componentes como el listado, o la card. Ademas del contexto del tema claro/oscuro.
3. La entrega se ajusto a la guía proporcionada por el docente.  

### ¿Cómo separaste la capa de API?
La API, se organiza en dos carpetas. /api, que realiza una única llamada, y la capa de servicios que contiene todos los metodos https.

### ¿Cómo se armó el contexto?

En el contexto, se importan las funciones get, post, put y delete de la capa de servicios.

Primero se crea el contexto. Luego el proveedor, donde se declaran tres variables de estado (cursos, cargando y error) que se utilizaran para crear las funciones asincronicas que llamaran a la api. Cada funcion correspondera a uno de los metodos http. Es decir, la informacion de la api, en consecuencia al método utilizado de la capa de servicio (getCursos(), getCursoById(), createCurso(), updateCurso(), deleteCurso()). 

Para cada funcion asincrona, se utiliza la estructura try/catch/finally donde utilizamos las variables de estado para organizar el proceso. Por ejemplo, en la funcion editarCurso(): 
    1. try: Al intentar actualizar el curso, si la API encuentra una coincidencia entre el id solicitado y los id de los cursos, setCursos actualiza la variable de estado cursos y devuelve true. 
    2. catch: devuelve el mensaje de error si no encontro coindidencia de ids. 
    3. finally: setCargando cambia a false, independientemente del resultado. 

El provider devuelve las variables de estado, y las funciones para ejecutar las llamadas correspondientes. 

Al final se realizo el hook para utilizarlo. 

#### Que no puse en el contexto

Como se utiliza una arquitectura o estructura para organizar el proyecto, se busca que cada componente o modulo solo tenga una responsabilidad. 

1. La url de la api, porque es informacion sensible que se guarda en una variable de entorno, y es utilizada por axiosInstance.js
2. Las llamadas http se pusieron en la capa de servicio. 
3. La navegación y los toasts se guardan en los componentes. 

### Donde usé la IA
1. Estilo reciclado del Sprint 3 y adaptado a este nuevo Sprint (nuevas clases para formularios)
2. handleEliminar en CursoCard.jsx
3. Correcciones en CursosContext.
4. El archivo DetalleCurso.jsx, y 404NotFound.jsx
5. Correcciones en AgregarCurso y EditarCurso
6. Explicacion de la Funcion "isSubmitting" en formularios. 
7. Me explico que era el Toast y como utilizarlo. 


### Correcciones personales
1. El axiosInstance.js lo hice como lo mostro el docenten en clases. Ademas de la capa de Services. 
2. Correcciones en DetalleCurso. 
3. Los archivos AgregarCurso y EditarCurso, los hice usando de guia el Detalle Curso y las clases. Mayormente las estructuras de las funciones las hice o las corregi para que queden similares a las estructuras mostradas en clase.
4. La estructura de CursosContext, la realice usando la misma base que el sprint 3: crear el contexto, configurar el proveedor, y crear el hook. Me ayude con guias de la IA. 
5. Formularios, reciclados del sprint 3 y adaptados. 
6. Routes siguiendo la estructuras de las clases. 

