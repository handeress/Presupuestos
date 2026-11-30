# Presupuestos y APU

App web instalable (celular y PC) para armar presupuestos de obra con análisis de precios unitarios. Funciona sin internet; los datos viven en el equipo (IndexedDB) y se respaldan en un archivo.

Dirección (cuando GitHub Pages esté activo): https://handeress.github.io/Presupuestos/

## Fase 1 (esta versión)
- Biblioteca de APU con capítulos, búsqueda, APU básicos anidados (concretos, morteros, formaleta).
- Mano de obra en 3 modos: cuadrilla con rendimiento, contratista a valor fijo y por días. Herramienta menor como % de la MO.
- Duplicar un APU marca su origen y muestra qué cambió.
- Insumos con precio con IVA, fuente, fecha y marca "estimado sin verificar". Jornales y cuadrillas editables.
- Presupuestos por capítulos, AIU, IVA escogible (no aplica / sobre utilidad / pleno), total redondeado al millar.
- Ítems rápidos para trabajos pequeños y muebles; se pueden pasar a la biblioteca.
- Aprobar congela los precios; volver a borrador los libera.
- PDF para el cliente (texto del presupuesto) y PDF de APU aparte. Nunca salen valores de ejecución.
- Autoguardado, versiones cada 10 minutos (últimas 15) y respaldo en archivo.

## Datos iniciales
`datos-base.json`: 160 insumos, 4 cargos, 8 cuadrillas, 7 APU básicos y 209 APU de actividades (lista aprobada rev4). Lo marcado `est: true` está sin verificar.

## Precios desde Gestión de materiales (v6, 29-nov-2026)
- Lee `handeress/Bitacora-datos/gestion/app/datos.json` (lo sube la app Gestión) con la llave de la Bitácora del mismo navegador; guarda una copia para usar sin señal.
- En cada insumo: "Precios en Gestión de materiales" busca el material y muestra todos los precios (referencia y cotizaciones, con IVA, proveedor y fecha), marca el **mejor** (el más bajo entre referencias y cotizaciones de los últimos 6 meses) y "viejo" a los de más de 6 meses. "Usar" lo pasa al insumo y lo deja enlazado; si las unidades no coinciden pide el factor (ej. 1 caja = 100 und).
- Insumos → "Actualizar precios desde Gestión": pone el mejor precio actual en todos los insumos enlazados y muestra qué cambió.

## Fases siguientes
2: versiones y opciones de presupuesto, adicionales, precio de ejecución, explosión de insumos hacia Gestión de materiales.
3: importación Revit/IFC con "Código APU", rendimientos reales de la Bitácora y cronograma.

- 23-nov-2026: atrás por niveles (subpágina → elemento → lista o inicio → cierra la app); botón Instalar en el celular.

- 29-nov-2026 (v6): precios desde Gestión de materiales (enlace por insumo, mejor precio, factor de unidad).


## Sincronización (desde 7.0, 30/11/2026)

- Los datos se guardan en el repo privado `Bitacora-datos/presupuestos/app/datos.json` con la llave de la Bitácora (o una llave pegada en Ajustes). Así quedan iguales en el PC y el celular.
- Unión de tres vías por id (insumos, APU, cuadrillas, cargos, presupuestos): lo que cambió solo en un equipo se toma; si un mismo elemento cambió en los dos, queda el del equipo que sincroniza y el otro estado completo pasa a Versiones guardadas.
- Claude carga en `Bitacora-datos/presupuestos/claude/entrada/AAAA-MM-DD_tema.json` con formato `{"app":"presupuestos","desc":"…","insumos":[…],"apus":[…],"cuadrillas":[…],"presupuestos":[…]}`, sin cifrar. La app suma cada archivo una sola vez (por nombre) y no reemplaza un presupuesto que ya exista. Claude nunca escribe en `presupuestos/app/`.
- El buzón cifrado (`buzon/`) quedó retirado; su historial sigue en git.
