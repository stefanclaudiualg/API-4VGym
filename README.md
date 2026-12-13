# 4V GYM - Gestión de Actividades y Monitores

Aplicación web desarrollada en **Angular** orientada a Tablet y Portátil para gestionar las actividades diarias y los monitores del gimnasio **4V GYM**, siguiendo la especificación OpenAPI proporcionada.

## Entorno de desarrollo

- **Node.js**: v24.x (compatible con v20+)
- **npm**: v11.x
- **Angular / Angular CLI**: v22.x
- **API Mock**: Node.js + Express + CORS (`http://localhost:3000`)

## Instalación y puesta en marcha

1. Instalar las dependencias del proyecto:

```bash
npm install
```

2. Levantar la API Mock en una terminal:

```bash
npm run api
```

La API quedará disponible en `http://localhost:3000`.

3. Levantar la aplicación Angular en otra terminal:

```bash
npm start
```

Abrir el navegador en `http://localhost:4200`.

## Funcionalidades implementadas

- **Cabecera y selector inferior fijos** presentes en todas las pantallas (`ACTIVIDADES` y `MONITORES`).
- **Gestión de Actividades**:
  - Calendario interactivo a la izquierda con botones `Cancelar` y `Aplicar`.
  - Navegación diaria mediante flechas (`<<` y `>>`).
  - 3 franjas horarias fijas por día (`10:00 - 11:30`, `13:30 - 15:00`, `17:30 - 19:00`).
  - Alta, edición y eliminación de actividades.
  - Selector dinámico de monitores (1..N) según el campo `number-monitors` del tipo de actividad elegido (por ejemplo, Spinning requiere 1 monitor y BodyPump requiere 2).
- **Gestión de Monitores**:
  - Buscador en tiempo real por nombre.
  - Carrusel de tarjetas (hasta 3 visibles) con navegación lateral (`<<` y `>>`).
  - Alta, edición y eliminación de monitores.
  - Control de borrado: no permite eliminar monitores que tengan actividades asignadas.

## Diagrama de componentes Angular

```mermaid
flowchart TD
    App["App (app-root)"]
    Cabecera["CabeceraComponent (app-cabecera)"]
    Enrutador["RouterOutlet"]
    Pie["PieComponent (app-pie)"]

    PagAct["PaginaActividadesComponent (app-pagina-actividades)"]
    Cal["CalendarioComponent (app-calendario)"]
    SelFecha["SelectorFechaComponent (app-selector-fecha)"]
    TarjAct["TarjetaActividadComponent (app-tarjeta-actividad) x3"]
    ModAct["ModalActividadComponent (app-modal-actividad)"]

    PagMon["PaginaMonitoresComponent (app-pagina-monitores)"]
    TarjMon["TarjetaMonitorComponent (app-tarjeta-monitor) x3"]
    ModMon["ModalMonitorComponent (app-modal-monitor)"]

    SrvAct["ActividadService"]
    SrvMon["MonitorService"]

    App --> Cabecera
    App --> Enrutador
    App --> Pie

    Enrutador -->|/actividades| PagAct
    Enrutador -->|/monitores| PagMon

    PagAct --> Cal
    PagAct --> SelFecha
    PagAct --> TarjAct
    PagAct --> ModAct

    PagMon --> TarjMon
    PagMon --> ModMon

    PagAct -.-> SrvAct
    PagAct -.-> SrvMon
    PagMon -.-> SrvMon
```

### Descripción de componentes

| Componente | Responsabilidad |
| --- | --- |
| `App` | Estructura principal con cabecera, contenido enrutado y barra inferior. |
| `CabeceraComponent` | Cabecera fija con el logo de 4V GYM y el título. |
| `PieComponent` | Selector inferior de navegación entre Actividades y Monitores. |
| `PaginaActividadesComponent` | Pantalla de actividades, gestiona la fecha activa y las 3 franjas fijas. |
| `CalendarioComponent` | Calendario reutilizable para seleccionar fechas con confirmación. |
| `SelectorFechaComponent` | Barra de fecha actual con botones para avanzar y retroceder de día. |
| `TarjetaActividadComponent` | Tarjeta reutilizable de franja horaria (estado `LIBRE` o actividad ocupada). |
| `ModalActividadComponent` | Ventana modal reutilizable para crear y editar actividades con monitores dinámicos. |
| `PaginaMonitoresComponent` | Pantalla de monitores con buscador por nombre y carrusel. |
| `TarjetaMonitorComponent` | Tarjeta reutilizable con datos y acciones de un monitor. |
| `ModalMonitorComponent` | Ventana modal reutilizable para crear y editar monitores. |

## Estructura del proyecto

```text
API-4VGym/
├── api-mock/
│   ├── servidor.js
│   ├── datos.js
│   ├── datos-mock/
│   │   ├── tipos-actividad.json
│   │   ├── monitores.json
│   │   └── actividades.json
│   └── rutas/
│       ├── tipos-actividad.js
│       ├── monitores.js
│       └── actividades.js
├── public/
│   └── iconos/
├── src/
│   └── app/
│       ├── componentes/
│       │   ├── cabecera/
│       │   ├── pie/
│       │   ├── calendario/
│       │   ├── selector-fecha/
│       │   ├── tarjeta-actividad/
│       │   ├── modal-actividad/
│       │   ├── tarjeta-monitor/
│       │   └── modal-monitor/
│       ├── paginas/
│       │   ├── pagina-actividades/
│       │   └── pagina-monitores/
│       ├── modelos/
│       └── servicios/
└── README.md
```

## Endpoints de la API Mock (OpenAPI)

- `GET /activity-types`: lista de tipos de actividad.
- `GET /monitors`: lista de monitores.
- `POST /monitors`: crea un monitor.
- `PUT /monitors/:monitorId`: modifica un monitor.
- `DELETE /monitors/:monitorId`: elimina un monitor (devuelve `400` si tiene actividades asignadas).
- `GET /activities?date=dd-MM-yyyy`: lista actividades filtradas por fecha.
- `POST /activities`: crea una actividad.
- `PUT /activities/:activityId`: modifica una actividad.
- `DELETE /activities/:activityId`: elimina una actividad.

## Instrucciones para continuar el desarrollo

- **Conectar a un servidor real**: cambiar la propiedad `urlApi` en `src/app/servicios/actividad.service.ts` y `src/app/servicios/monitor.service.ts` apuntando a la URL del servidor real.
- **Añadir nuevos tipos de actividad**: añadir el registro en `api-mock/datos-mock/tipos-actividad.json` e incluir su icono en `public/iconos/` actualizando el método `obtenerIconoActividad` en `src/app/componentes/tarjeta-actividad/tarjeta-actividad.ts`.
- **Compilar para producción**: ejecutar `npm run build` para generar el paquete en `dist/`.
