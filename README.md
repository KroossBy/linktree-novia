# Linktree editable ✨

Una página de enlaces (como Linktree) en HTML, CSS y JavaScript puros, sin dependencias.
Se publica gratis con **GitHub Pages**. Se edita desde **`editar.html`**, con formularios y un botón **Publicar**, sin tocar código.

| Archivo | Qué es |
|---|---|
| `index.html` | La página pública |
| `editar.html` | El editor (nombre, foto, bio, colores, efecto, enlaces) |
| `config.json` | Los datos de la página. El editor lo reescribe al publicar |
| `comun.js` | Iconos y reglas de enlaces que comparten la página y el editor |
| `foto.jpg` | La foto de perfil. Aparece la primera vez que se sube una desde el editor |

---

## 1. Publicarla (lo haces tú una sola vez)

1. Sube esta carpeta a un repositorio **público** de GitHub (por ejemplo `linktree-novia`).
   Con una cuenta gratuita, GitHub Pages solo funciona en repositorios públicos.
2. En el repositorio, ve a **Settings → Pages → Build and deployment**:
   *Source*: **Deploy from a branch**; *Branch*: **main**, carpeta **/ (root)** → **Save**.
3. En 1 o 2 minutos la página estará en `https://kroossby.github.io/linktree-novia/`
   y el editor en `https://kroossby.github.io/linktree-novia/editar.html`.

## 2. Crear la «llave» para que ella pueda publicar

La llave es un *token* de GitHub que **solo** puede modificar este repositorio.

1. Ve a GitHub → tu foto → **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**.
2. Rellena:
   - **Token name**: `editor linktree`
   - **Expiration**: lo máximo que permita (o sin caducidad, si te deja). Cuando caduque, crea otra llave igual.
   - **Repository access**: *Only select repositories* → `linktree-novia`
   - **Permissions → Repository permissions → Contents**: **Read and write**. No hace falta nada más.
3. Pulsa **Generate token** y copia la llave (empieza por `github_pat_`). Pásasela a ella por un medio privado.

Si algún día la llave se filtra, bórrala en esa misma pantalla y crea otra. Con esa llave solo se puede tocar este repositorio.

## 3. Cómo la usa ella (desde el móvil o el ordenador)

1. Abre **`…/editar.html`**. Conviene guardarlo en favoritos o en la pantalla de inicio: en Safari, botón Compartir → «Añadir a pantalla de inicio».
2. **La primera vez**: pega la llave en «🔑 Llave para publicar» y pulsa **Comprobar llave**. Debe aparecer «lista ✓». El dispositivo la recuerda.
3. Cambia lo que quiera:
   - **👤 Tú**: foto (se recorta cuadrada y se reduce sola), nombre y bio.
   - **🎨 Estilo**: una paleta rápida o cada color a mano, el estilo de los botones (Cristal, Relleno, Borde) y el efecto (3D, 2D suave, Ninguno).
   - **🔗 Enlaces**: elige la red y escribe solo el usuario (`@ella`). Para WhatsApp, el número con prefijo. El interruptor «Visible» oculta un enlace sin borrarlo, y ↑ ↓ cambian el orden.
4. Pulsa **👁 Ver** para ver cómo quedará y luego **Publicar**. En 1 o 2 minutos está en internet.

Si cierra el editor sin publicar, los cambios siguen guardados en ese dispositivo. «Deshacer cambios sin publicar» vuelve a lo que hay publicado.

## Probarla en tu Mac

```bash
python3 -m http.server 8765
```

Después abre http://localhost:8765 y http://localhost:8765/editar.html. Sin llave, el botón Publicar avisa de que falta.
