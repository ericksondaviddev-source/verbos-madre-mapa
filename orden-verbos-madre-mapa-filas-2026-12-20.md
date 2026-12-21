# ORDEN ED-Dev — Verbos Madre: integrar mapa de filas (inglés A1→B2)
Fecha: 20 dic 2026 · De: Jisus · Para: agente de Erickson · Proyecto: Verbos Madre (carpeta actual de la webapp, sesión dentro de ella)

## Puerta 0
- ¿Diseño/feature nueva? SÍ → aplica EXPLORACIÓN (REA) ligera: referentes = mapa ramificado de Erickson y lista CEFR A1→B2 (adjuntas en el prompt); mecanismo a minar: vista de posición + pieza del frente + prueba de dominio.
- ¿Visual/pantalla? SÍ → MOCKUP PRIMERO: construir SOLO el mockup de la vista Mapa y detenerse a esperar aprobación visual de Erickson. No tocar código real de niveles/historias.
- ¿Arreglo sin diseño? NO.

## Base congelada (iterar, nunca regenerar)
9 niveles, 44 historias, 528 chunks, videos cerrados, Luz Costeña 70/20/10, gota del estándar. Nada de eso se reescribe.

## Tareas
1. Mockup de pantalla «Mi mapa»: niveles A1, A2, B1, B2 con piezas; posición marcada A2 sólido; salto a B1 en 7 piezas; pieza del frente destacada: presentarse y su trabajo 1 min sin guion, con su prueba.
2. Cada pieza: estado (dominada/en proceso/pendiente) editable en datos JSON, sin backend.
3. Enlace desde el mapa a los niveles existentes (GET etc.) sin romper navegación actual.
4. Capturas del mockup en teléfono vertical y escritorio.

## Prohibido
- Regenerar la app, cambiar historias/chunks/videos, desplegar sin «publica», WhatsApp hardcodeado, librerías nuevas sin aprobación.

## Verificación
- Capturas entregadas; build en verde si toca código; conteos intactos: 9 niveles, 44 historias, 528 chunks.

## Reporte
Qué se hizo / qué falló / qué sigue, con capturas. Esperar aprobación visual de Erickson antes de código real.
