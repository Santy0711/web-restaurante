# Wakana — Sitio Web de Restaurante Japonés

Aplicación web *frontend* responsive para restaurante de comida japonesa, desarrollada con HTML5, CSS3, JavaScript y jQuery, con banner de vídeo, menú dinámico generado desde un objeto JS, galería visual, sección *Nosotros* y formulario de contacto.

## ✨ Características principales

- **Banner con vídeo (`headerVideo.mp4`):** Cabecera audiovisual en la página de inicio.
- **Efecto cortina en el footer:** El pie de página queda revelado por detrás al avanzar hasta el final del desplazamiento.
- **Menú dinámico con JS y jQuery:** Renderizado de platos y categorías en el DOM a partir del objeto `comidasJaponesas` definido en `js/script.js`.
- **Galería gastronómica:** Muestra fotográfica de platos y detalles culinarios (*rollos*, *taquitos*, cuchillería japonesa, etc.).
- **Navegación multipágina:** Vistas independientes para inicio, menú, galería, nosotros y contacto.
- **Diseño responsive:** Adaptación visual a distintos anchos de pantalla con menú hamburguesa en móviles.

## 📁 Estructura del proyecto

```text
Proyecto/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
├── media/
│   └── headerVideo.mp4
├── img/
│   ├── favicon/
│   │   └── favicon.jpeg
│   ├── icons/
│   │   ├── icons8-aplicación-telegrama.svg
│   │   ├── icons8-instagram.svg
│   │   └── icons8-twitterx.svg
│   ├── img/
│   │   ├── cuchillojapones.jpg
│   │   ├── Nosotros.jpeg
│   │   ├── rollos1.jpg
│   │   ├── rollos2.jpg
│   │   ├── rollos3.jpg
│   │   ├── taquito.jpg
│   │   └── WakanaComidaJaponesa.jpg
│   └── logos/
│       ├── logo.png
│       ├── logoWK.png
│       └── logoWK2.png
└── views/
    ├── contacto.html
    ├── galeria.html
    ├── menu.html
    └── nosotros.html
```

## 🛠️ Tecnologías utilizadas

- **HTML5**
- **CSS3** (`css/style.css`)
- **JavaScript (ES6+) y manipulación del DOM** (`js/script.js`)
- **jQuery 3.7.1** (vía CDN)

## 🚀 Ejecución en local

1. Clona el repositorio:
   ```bash
   git clone https://github.com/Santy0711/web-restaurante.git
   ```
2. Entra en la carpeta del proyecto y abre `index.html` directamente en tu navegador, o sírvelo con una extensión como **Live Server** en VS Code.

## 📄 Licencia

Proyecto de uso educativo / demostración.
