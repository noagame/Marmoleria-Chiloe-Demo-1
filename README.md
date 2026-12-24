# Marmoleria Chiloe Demo #1

Demo estática ("Clásica y solemne") para presentar a Marmolería Chiloé.

## Contenido
- `index.html` — Inicio: presentación, categorías, instalación, diseños especiales, testimonios y contacto.
- `marmol.html` — Placas de mármol y agregados.
- `letras.html` — Letras en acero inoxidable, acrílico y bronce cromado.
- `madera.html` — Trabajos en madera.
- `acrilico.html` — Placas en acrílico.
- `contacto.html` — WhatsApp, correo y mapa / "Cómo llegar".
- `styles.css` y `app.js` — Estilos y comportamiento (menú móvil, fichas de producto y enlaces de contacto).

## Uso local
Abre `index.html` directamente en el navegador, o sirve esta carpeta:

```bash
python3 -m http.server 3000
```

## Despliegue en Vercel
Sitio 100% estático: en Vercel elige **Add New → Project**, importa este repositorio y deja la configuración por defecto (Framework Preset: *Other*, Root Directory: `./`). No requiere comandos de build ni variables de entorno.

## Antes de publicar al cliente
Edita `CONFIG` al inicio de `app.js` con los datos confirmados:

- `whatsappNumero` (ej.: `56987654321`, sin `+` ni espacios) y `whatsappDisplay`
- `correo`
- `direccion` y `mapsQuery` (dirección exacta para el mapa y "Cómo llegar")

Reemplaza los recuadros "Foto pendiente" por fotos reales, completa medidas/precios en las fichas de producto y sustituye los "Testimonio de ejemplo" por testimonios reales.
