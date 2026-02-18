

# Rick & Morty Explorer - Angular

Esta aplicación es un explorador interactivo de personajes basado en la famosa serie *Rick and Morty*. Utiliza la [API pública de Rick & Morty](https://rickandmortyapi.com/) para mostrar información detallada sobre los habitantes del multiverso.

## 🌟 Características

* **Listado de Personajes**: Visualización dinámica de personajes mediante tarjetas.
* **Información Detallada**: Estado (vivo/muerto), especie, origen y última ubicación conocida.
* **Paginación**: Navegación fluida entre las distintas páginas de la API.
* **Filtros Interactivos**: Búsqueda por nombre o filtrado por estado y género.
* **Diseño Responsivo**: Interfaz adaptada a dispositivos móviles y escritorio utilizando CSS moderno o frameworks como Bootstrap.

## 🛠️ Stack Tecnológico

* **Angular 17+**: Framework principal.
* **RxJS**: Manejo de flujos de datos y operadores para las peticiones HTTP.
* **HttpClientModule**: Para el consumo de la API REST.
* **TypeScript**: Definición de interfaces para los modelos `Character`, `Location` y `Origin`.

## 🚀 Instalación y Configuración

1. **Clonar el repositorio**:
```bash
git clone https://github.com/FranciscoBelda/web-Angular-Rick-Morty.git
cd web-Angular-Rick-Morty

```


2. **Instalar dependencias**:
```bash
npm install

```


3. **Ejecutar la aplicación**:
```bash
ng serve

```


Visita `http://localhost:4200/` en tu navegador.

## 📁 Estructura del Proyecto

* **`src/app/services/rick-morty.service.ts`**: Servicio centralizado que gestiona las peticiones `GET` hacia la API.
* **`src/app/components/character-list/`**: Componente principal que realiza el ciclo de vida de carga y renderizado.
* **`src/app/components/character-card/`**: Componente reutilizable para mostrar la imagen y datos de cada personaje.
* **`src/app/interfaces/`**: Contiene las interfaces que tipan la respuesta de la API para un desarrollo más seguro.

## 📖 Conceptos Practicados

* **Inyección de Dependencias**: Uso de servicios para compartir datos.
* **Directivas Estructurales**: Uso de `@for` (o `*ngFor`) para iterar sobre la lista de personajes y `@if` para estados de carga.
* **Pipes**: Transformación de datos en la vista (ej. poner en mayúsculas la especie).
* **Manejo de Errores**: Control de fallos en las peticiones HTTP para mejorar la experiencia de usuario.

---

**Autor:** [Francisco Belda](https://github.com/FranciscoBelda)

**Fuente de datos:** [Rick and Morty API](https://rickandmortyapi.com/)
