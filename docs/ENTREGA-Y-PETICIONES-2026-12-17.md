# Entrega y peticiones vigentes · El Metro, La última vuelta

Corte del 17 de diciembre de 2026. Rama de producto `main`, commit `2ae037f05bb780d37da2f9d502cb9dd377a79532`.

Simulación de transporte y exploración de Medellín. La historia de Rosalba conecta la movilidad cotidiana con las líneas y estaciones. Web clásica y El Metro 3D. APK clásica disponible 3.16.0 y APK 3D 3.17.0, ambas con certificado de desarrollo.

## Peticiones y criterios de cierre

- **Distribución inventariada.** 2 HTML entregados para uso local y 2 APK identificadas por paquete, versión, certificado y SHA-256. La comparación de firmas sirve para planear actualizaciones.
- **Pendiente de la sección.** Hacer recorrido táctil con embarque, transbordo y llegada. Validar el material de cada estación, procedencia de fotos y condición de demo independiente. Preparar firma de publicación separada.
- **Prueba con el titular.** Cuatro de cinco participantes llegan sin guía y un aliado confirma interés por escrito.
- **Derechos antes de comercializar.** No insinuar aval del operador. Verificar derechos de nombres, marcas, mapas, iconografía y fotografías por separado.

## Cómo continuar

Asume la sección de El Metro, La última vuelta en https://github.com/juanfeliperico369-stack/MetroZero. Trabaja desde la rama main; el corte de entrega es 2ae037f05bb780d37da2f9d502cb9dd377a79532. Comprueba primero si cambió HEAD y revisa las PR y peticiones nuevas. Lee README.md, docs/FUENTES.md, docs/PLAN.md, docs/NOTA-DEL-CLAUDE-CENTRAL-15DIC.md. Web clásica y El Metro 3D. APK clásica disponible 3.16.0 y APK 3D 3.17.0, ambas con certificado de desarrollo.

El objetivo jugable o de uso es el siguiente. Elegir una línea u oficio, recorrer una estación, viajar o manejar y cerrar la vuelta. En Ciudad Libre se alterna transporte y desplazamiento a pie. La implementación está organizada así. src/head.html, body.html, style.css, js/ y data/ se ensamblan en orden. La escena 3D reutiliza partes fijadas de Run-City y conserva su interfaz.

Tu primer encargo es reproducir la distribución entregada y resolver la primera tarea comprobable de esta lista. Hacer recorrido táctil con embarque, transbordo y llegada. Validar el material de cada estación, procedencia de fotos y condición de demo independiente. Preparar firma de publicación separada. Usa estos puntos de entrada según la rama: node tools/build.mjs; node tools/prueba-rutas.mjs; para 3D preparar Run-City en el SHA indicado y ejecutar node tools/build-3d.mjs. Registra dispositivo, versión, pasos y resultado observado. Conserva las partidas y la compatibilidad de la edición original. No insinuar aval del operador. Verificar derechos de nombres, marcas, mapas, iconografía y fotografías por separado.

Abre una rama pequeña y entrega por PR si modificas código. Concluye con el commit de base y el nuevo, diferencias de edición, prueba ejecutada, hallazgos y siguiente decisión del titular. Vincula los archivos o enlaces verificables. Una prueba en un navegador de escritorio no acredita una instalación en teléfono ni una publicación en tienda.

## Fuentes y distribución

- [README.md](https://github.com/juanfeliperico369-stack/MetroZero/blob/2ae037f05bb780d37da2f9d502cb9dd377a79532/README.md)
- [docs/FUENTES.md](https://github.com/juanfeliperico369-stack/MetroZero/blob/2ae037f05bb780d37da2f9d502cb9dd377a79532/docs/FUENTES.md)
- [docs/PLAN.md](https://github.com/juanfeliperico369-stack/MetroZero/blob/2ae037f05bb780d37da2f9d502cb9dd377a79532/docs/PLAN.md)
- [docs/NOTA-DEL-CLAUDE-CENTRAL-15DIC.md](https://github.com/juanfeliperico369-stack/MetroZero/blob/2ae037f05bb780d37da2f9d502cb9dd377a79532/docs/NOTA-DEL-CLAUDE-CENTRAL-15DIC.md)

- [El Metro · La última vuelta](https://juanfeliperico369-stack.github.io/MetroZero/)
- [El Metro 3D](https://juanfeliperico369-stack.github.io/MetroZero/3d/)
