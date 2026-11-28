# Taller Jest - BiciPark

**Integrante:** Luis Eduardo Niño Camacho (#15)
**N:** 15
**tasaEquipo:** (15 mod 5) + 5 = 5%

## Negocio
Parqueadero de bicicletas. Tarifa: $2000/hora (redondeo hacia arriba). Descuento del 5% para estudiantes.

## Casos de prueba
1. Normal: 3h, no estudiante -> $6000
2. Normal: 5h, estudiante -> $9500 (aplica tasaEquipo)
3. Normal: 1.5h, no estudiante -> $4000
4. Borde: 0h -> $0
5. Borde: -1h -> Error
6. Borde: "dos" -> Error
7. Borde exacto: 10h, estudiante -> $19000

![Pruebas en verde](./captura.png)