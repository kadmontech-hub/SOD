# SØD Ecosystem — Visual MVP v2.0

Primera experiencia visual integrada del **Agente de Claridad Mental**. El proyecto convierte el canon de SØD en un mundo navegable con Portal de Entrada, onboarding, Hub inmersivo, Semillas, Códigos SØD, Observatorio, Elementos 33, Biblioteca, Mapa de Sueños e Identidad.

> SØD no se define por lo que sabe. Se define por cómo piensa.

> La unidad mínima de valor no es la conversación. Es la transformación.

## Estado

Versión `2.0.0`, preparada para:

- subir a GitHub;
- importar directamente en Vercel;
- ejecutar con Node.js 20+;
- instalar como PWA;
- iterar visual y cognitivamente.

## Inicio local

```bash
npm install
npm run dev
```

Abrí `http://127.0.0.1:4173`.

## Validación completa

```bash
npm run validate
```

Ejecuta sintaxis, build, dominio, API local y Vercel Functions.

## Deploy

1. Subí el contenido de la raíz a GitHub.
2. Importá el repositorio en Vercel.
3. Conservá la configuración detectada.
4. Desplegá.

No requiere variables de entorno para este MVP.

Ver [`DEPLOY_VERCEL.md`](./DEPLOY_VERCEL.md).

## Dirección visual

Se incorporaron los **68 archivos originales** entregados por el fundador. La dirección activa es **arqueología cognitiva viva**: piedra oscura, metal antiguo, energía cian consciente y crecimiento orgánico.

- [Dirección visual](./docs/VISUAL_DIRECTION_V2.md)
- [Mapa de assets](./docs/ASSET_MAPPING_V2.md)
- [Deuda de rendimiento consciente](./docs/VISUAL_PERFORMANCE_DEBT.md)
- [Manifest de los 68 assets](./public/assets/sod-visual/manifest.json)

Los PNG originales se mantienen pesados por decisión explícita. La optimización responsive se realizará después de validar la dirección.

## Conceptos implementados

### Semillas SØD

Son conocimiento vivo y preexistente. Se descubren, desbloquean, cultivan e integran. Nunca se crean desde una conversación.

### Códigos SØD

Son evidencia del recorrido. Solo pueden conservarse cuando el usuario confirma una transición real antes → después.

### Observatorio

No es un dashboard de rendimiento. Es el meta-universo que interpreta relaciones entre Semillas, Códigos, hábitos, decisiones y caminos.

## Experiencia incluida

- Portal cinematográfico.
- Onboarding por necesidad humana.
- Hub Canvas con imagen maestra, cámara, partículas, orb y nueve hotspots.
- Mouse, touch, teclado y giroscopio opt-in.
- Fallback 2D completo.
- Hablar con SØD mediante adaptador scripted.
- Confirmación de transformación antes de crear un Código.
- Santuario de Semillas.
- Biblioteca Personal de Códigos.
- Observatorio vivo.
- Journey de 14 días.
- Bitácora CRUD.
- Biblioteca general.
- 165 piezas de Elementos 33.
- Mapa de Sueños, Identidad y La Forja como capas de expansión.
- Configuración, privacidad, accesibilidad y offline visual.

## Persistencia actual

La versión es `local-first`:

- perfil, onboarding, recorrido, Semillas, Códigos y preferencias: navegador;
- diálogo y health: Vercel Functions stateless;
- Bitácora local: API del servidor de desarrollo;
- contenido base: módulos versionados.

La sincronización multi-dispositivo exige base de datos y autenticación productiva en una iteración posterior.

## Arquitectura

- `public/`: SPA/PWA y activos visuales.
- `api/`: Vercel Functions.
- `server.mjs`: servidor local.
- `scripts/build.mjs`: build a `dist/`.
- `tests/`: dominio, API y despliegue.
- `docs/`: canon, arquitectura, seguridad, rendimiento y dirección visual.

## Limitaciones honestas

- Las imágenes son concept art, no panoramas equirectangulares definitivos.
- El Hub es Canvas 2D inmersivo; todavía no es una escena Three.js completa.
- No existe LLM productivo conectado.
- No hay autenticación real ni sincronización en nube.
- No hay voz oficial.
- No hay blockchain, wallet o marketplace transaccional.
- El peso visual debe optimizarse después de aprobar esta dirección.
