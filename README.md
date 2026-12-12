<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Óptica Valdespino

Aplicación web de Óptica Valdespino.

## Ejecutar localmente

**Prerequisites:**  Node.js

1. Instala las dependencias con `npm install`.
2. Inicia la vista previa de desarrollo con `npm run dev`.

La tienda, el catálogo y el carrito funcionan sin claves de API.

## Agenda de citas

El botón **Agendar cita** abre un formulario flotante con datos de contacto y fecha/hora. El formulario entrega un objeto `AppointmentRequest` y acepta un manejador `onSubmit` para conectarlo con Google Sheets, Calendar o un backend propio. Hasta configurar esa conexión, informa que la cita no fue registrada.
