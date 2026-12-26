# Código (área A), archivos (área B) y seguridad (área M)

Versión 5.0.0, commit `1666511`.

## Medido
| Qué | Cifra |
|---|---|
| Archivos en `src/js` | 98, con 14 223 líneas |
| Líneas de más de 300 caracteres | 1 001 (la más larga: 2 619) |
| Veces que un archivo reemplaza `Menu.bind` por encima de otro | 7 (`Menu.settings` 6, `Menu.levels` 4) |
| `catch` vacíos (errores que se callan) | 11 con esa forma exacta |
| Peso: `motor-city/` | 50 MB (otro proyecto de motor dentro de este) |
| Peso: `src/` · `docs/` · `arte/` | 37 · 8 · 6,7 MB |
| Ramas en GitHub | cerca de 30 |
| `node tools/build.mjs` | compila en ~1,3 s sin instalar nada |
| `node tools/test.mjs 100` | 0 errores |
| `node tools/test-campana.mjs 1 50` y `51 100` | 100 de 100 (con la trampa de abajo) |
| `node tools/test-mapa.mjs` | todo en verde |
| `comentarios-tragados.mjs` | ninguno |

## Las pruebas: hasta dónde se les puede creer
Dañé el juego a propósito en una copia:

| Daño | `test.mjs` | `test-campana` 1–10 | `test-mapa --solo=web` |
|---|---|---|---|
| Nadie puede caminar | **pasa** | **pasa** | falla (lo ve) |
| No se guarda nada | **pasa** | no la corrí | no la corrí |

Además, el robot de campaña **no juega las 12 misiones a pie**: se teletransporta a la meta o marca la meta como cumplida (`tools/test-campana.mjs`, línea 13). Las revisé aparte: las 8 de «ir de A a B» sí tienen camino transitable. Las de probar comida y rodar metros no las comprobé.
La automatización que publica (`.github/workflows/el-metro.yml`) **no corre la prueba de campaña**.

## Lectura del código (opinión)
- Funciona como capas puestas una encima de otra: para saber qué hace un botón hay que leer 7 archivos y el orden en que se cargan. Es lo primero que se va a romper.
- Los nombres `96e1`, `98ba`, `98g` no le dicen nada a una persona nueva.
- Bueno: un solo HTML sin librerías (salvo la 3D), compila de una, hay errores capturados en `EM.errors` y los créditos están dentro del juego.

**Calificación código: 5/10.** Tres cambios: (1) un solo lugar donde los modos se apuntan a los menús, sin reemplazar funciones; (2) una prueba que falle si no se camina o no se guarda; (3) partir las líneas gigantes y poner los textos en archivos de datos.

**Calificación archivos: 4/10.** Una persona nueva puede compilar, pero no sabe cuál documento manda: hay más de 40 documentos, protocolos para varias IA, otro motor entero (`motor-city/`) y unas 30 ramas. Tres cambios: (1) sacar `motor-city/` a su repositorio; (2) un solo documento de estado y el resto a `docs/archivo/`; (3) borrar ramas ya unidas (lo decide el autor).

## Seguridad y privacidad
| Tema | Estado |
|---|---|
| Llave de firma de desarrollo publicada | `android/keystore/elmetro-dev.jks`, con su clave por defecto en `android/app/build.gradle.kts` (~líneas 49–53). **No copio el valor.** `SECURITY.md` ya lo reconoce; los APK de la página siguen firmados así. S1 |
| Correo personal en el historial de git | 68 confirmaciones con un correo de Gmail. No lo copio. S3 |
| Otras llaves o claves en archivos e historial | No encontré (búsqueda por patrones: **no es garantía**) |
| Permisos Android | Cámara, red local, internet, vibrar. La cámara se usa para leer QR al jugar juntos: en la tienda habrá que explicarlo |
| Política de seguridad de la página (CSP) | Existe y es razonable; permite scripts en línea (necesario con un solo HTML) |
| Puente Android | No deja leer archivos; `abrir` solo acepta https. Bien |
| Guardado editado a mano | Acepta cualquier cosa, incluidas las compras |
| Texto inyectado en el nombre | No se ejecuta. Bien |

**Calificación: 6/10.** Tres cambios: (1) llave de publicación nueva y guardada fuera del repositorio antes de cualquier tienda; (2) usar el correo anónimo de GitHub de ahora en adelante; (3) validar el guardado.

## Donde los documentos y el juego no coinciden
| Documento | Dice | En el juego |
|---|---|---|
| `docs/BIBLIA-EL-METRO.md` (línea 121) | «Doce: la interfaz completa» | En diez idiomas sale mezclada con inglés y español |
| `README.md` (línea 3) y `docs/LANZAMIENTO.md` | doce idiomas | Igual que arriba |
| `README.md` | se juega sin internet | La ciudad dibujada sí; la 3D necesita red la primera vez en la web |
| `docs/LANZAMIENTO.md` | compras por conectar | Coincide: aún no existen |

## La ciudad 3D propia
`src/3d/` (sin `valle/`) son 5 archivos y 1.185 líneas, sin errores callados. No revisé línea por línea ni medí fugas solo de la 3D.
