# Rendimiento (área E)

**Versión:** 5.0.0, commit `16665119a46ce88c931a8b5a888729849d219bce`. **Fecha:** 26 de diciembre de 2026.

**Con qué se midió:** un computador en la nube con 2 núcleos, **sin tarjeta gráfica** (el navegador dibuja por programa). **Esto no es un teléfono.** Los cuadros por segundo de la vista 3D aquí salen muchísimo peores que en un celular con chip gráfico; sirven para comparar las vistas entre sí, no para prometer una cifra. Las pantallas en 2D también cambian, aunque menos.

## Medido

### Peso y arranque
| Qué | Cifra |
|---|---|
| `dist/index.html` (el juego entero) | 10 792 882 bytes; 6,3 MB comprimido con gzip |
| Ciudad 3D (`dist/valle/`) | 168 MB en total; se baja por partes |
| Abrir hasta poder jugar, sin frenar el procesador | 0,67 s |
| Igual, procesador frenado 4 veces | 2,4 s |
| Igual, frenado 6 veces | 3,6 s |
| Lo publicado en la página frente a lo compilado aquí | idénticos (misma huella MD5 `2c6490ec…`) |

El arranque se midió abriendo el archivo desde el disco: **no incluye la descarga** por internet (no hay dato; se mide con un teléfono en datos móviles).

### La ciudad: dibujada (2D) contra 3D (`node tools/medir-3d.mjs --cpu 4` y `--cpu 6`)
| Vista y lugar | fps 4× | 5 % peor 4× | memoria 4× | fps 6× | 5 % peor 6× | memoria 6× |
|---|---|---|---|---|---|---|
| Dibujada, San Antonio | 11,2 | 104 ms | 78 MB | 7,0 | 165 ms | 98 MB |
| Dibujada, Santo Domingo | 24,8 | 53 ms | 82 MB | 14,6 | 84 ms | 82 MB |
| 3D, San Antonio | 3,8 | 562 ms | 228 MB | 3,4 | 328 ms | 228 MB |
| 3D, Santo Domingo | 5,3 | 285 ms | 215 MB | 4,2 | 276 ms | 202 MB |

La 3D gasta cerca de **tres veces más memoria** y en esta máquina va entre 3 y 5 veces más lenta.

### Los modos sin frenar el procesador (`node tools/auditoria-jugabilidad.mjs`)
Conducir el metro, tranvía, bus, cable en viaje, despacho, alimentadores, Metroplús y armar cable: 59–60 fps. Ciudad Libre: 47,6. Carrera: 34,3. Al volante: 26. Sin errores.

### Memoria con el juego abierto
Ver la tabla al final (prueba de 20 minutos cambiando de modo).

## Opinión: desde qué aparato vale la pena cada vista
- **Dibujada:** la que debe venir puesta. Incluso frenado 6 veces se puede caminar (7–15 fps aquí).
- **3D:** solo como opción para teléfonos de gama media o alta, con 4 GB de memoria o más. **Es una suposición** hasta que la pruebe en teléfonos reales (un gama baja, uno medio y uno alto, anotando fps, temperatura y batería a los 10 minutos).

## No se pudo medir
Batería, calor, consumo de datos en la calle y fluidez al tacto: hacen falta teléfonos.

## Calificación
**6 / 10.** Arranca rápido y los modos en 2D van bien. Pesa poco para lo que trae. Ciudad Libre y la carrera ya caen en una máquina modesta, y la 3D no está comprobada en ningún teléfono por esta auditoría.

**Tres cambios que más la subirían:** (1) medir en tres teléfonos reales y elegir la vista sola según el resultado; (2) bajar el costo de dibujar Ciudad Libre en sitios densos como San Antonio; (3) decir en pantalla cuánto pesa la 3D y cuándo no está disponible sin internet.

## Memoria en 20 minutos (medido)
Cambiando de modo cada minuto (Ciudad Libre, metro, al volante, carrera, despacho, cable, bus). Es la memoria de JavaScript, no la total del aparato.

| Momento | Memoria | Elementos | Escuchas |
|---|---|---|---|
| Menú | 17 MB | 493 | 69 |
| Minuto 1 | 34 MB | 665 | 114 |
| Minuto 10 | 39 MB | 948 | 119 |
| Minuto 14 | 52 MB | 907 | 111 |
| Minuto 20 | 53 MB | 935 | 119 |

Sube un escalón hacia el minuto 14 y se estabiliza. **No vi fuga** en 20 minutos.
