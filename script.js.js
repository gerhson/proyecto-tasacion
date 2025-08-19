// =============================
// CONFIGURACIÓN
// =============================
// Tipo de cambio para conversión a USD (edítalo según mercado)
const FX_PEN_USD = 3.75; // S/ por USD

// Datos base por distrito y zonas
// base: precio por m² en S/ (referencial). zones: factor multiplicador por zona.
// Nota: Incluye TODOS los distritos de Lima Metropolitana (43) + Callao (6). Zonas genéricas por defecto.
const DATA = {
  // Lima Top
  "San Isidro":      { base: 9200, zones: { "Prime":1.18, "Central":1.00, "Periférica":0.88 } },
  "Miraflores":      { base: 8800, zones: { "Malecones/Parques (Prime)":1.20, "Central":1.00, "Baja/Periférica":0.90 } },
  "Barranco":        { base: 9400, zones: { "Malecón":1.18, "Central":1.00, "Periférica":0.88 } },
  "San Borja":       { base: 6900, zones: { "Cercano a parques":1.08, "Central":1.00, "Periférica":0.92 } },
  "Santiago de Surco":{ base: 6800, zones: { "Monterrico/Prime":1.12, "Central":1.00, "Periférica":0.90 } },
  "Magdalena del Mar":{ base: 6900, zones: { "Vista mar/Prime":1.12, "Central":1.00, "Límites":0.92 } },
  "Pueblo Libre":    { base: 6300, zones: { "Parques":1.06, "Central":1.00, "Periférica":0.94 } },
  "Jesús María":     { base: 6500, zones: { "Campo de Marte":1.08, "Central":1.00, "Periférica":0.93 } },
  "Lince":           { base: 6100, zones: { "Límite SI/Mira":1.08, "Central":1.00, "Periférica":0.92 } },
  "San Miguel":      { base: 6100, zones: { "Costa Verde":1.08, "Central":1.00, "Periférica":0.92 } },
  // Lima Intermedia
  "La Molina":       { base: 6700, zones: { "La Molina Vieja":1.10, "Central":1.00, "Periférica":0.90 } },
  "Chorrillos":      { base: 5200, zones: { "La Encantada":1.10, "Central":1.00, "Periférica":0.90 } },
  "Surquillo":       { base: 6700, zones: { "Límite Miraflores":1.08, "Central":1.00, "Periférica":0.92 } },
  "Rímac":           { base: 5000, zones: { "Centro Histórico":1.04, "Central":1.00, "Periférica":0.94 } },
  "Breña":           { base: 5600, zones: { "Parques":1.05, "Central":1.00, "Periférica":0.95 } },
  "Cercado de Lima": { base: 6000, zones: { "Histórico/Prime":1.08, "Central":1.00, "Periférica":0.92 } },
  "La Victoria":     { base: 6600, zones: { "Santa Catalina":1.08, "Central":1.00, "Periférica":0.92 } },
  "Ate":             { base: 4700, zones: { "Camacho/Prime":1.10, "Central":1.00, "Periférica":0.92 } },
  "Santa Anita":     { base: 4900, zones: { "Parques":1.05, "Central":1.00, "Periférica":0.95 } },
  "El Agustino":     { base: 4500, zones: { "Mejoradas":1.04, "Central":1.00, "Periférica":0.94 } },
  // Lima Norte
  "Los Olivos":      { base: 5200, zones: { "Universitaria/Prime":1.08, "Central":1.00, "Periférica":0.92 } },
  "San Martín de Porres":{ base: 3000, zones: { "Pro/Mejorada":1.06, "Central":1.00, "Periférica":0.94 } },
  "Comas":           { base: 3200, zones: { "Av. Universitaria":1.06, "Central":1.00, "Periférica":0.94 } },
  "Independencia":   { base: 4000, zones: { "MegaPlaza":1.06, "Central":1.00, "Periférica":0.94 } },
  "Carabayllo":      { base: 2800, zones: { "Consolidadas":1.04, "Central":1.00, "Periférica":0.95 } },
  "Puente Piedra":   { base: 3000, zones: { "Consolidadas":1.04, "Central":1.00, "Periférica":0.95 } },
  "Ancón":           { base: 3200, zones: { "Balneario":1.10, "Central":1.00, "Periférica":0.92 } },
  "Santa Rosa":      { base: 3000, zones: { "Balneario":1.08, "Central":1.00, "Periférica":0.92 } },
  // Lima Este adicional
  "San Juan de Lurigancho": { base: 3600, zones: { "Zárate/Prime":1.06, "Central":1.00, "Periférica":0.94 } },
  "Lurigancho-Chosica": { base: 3800, zones: { "Club/Prime":1.08, "Central":1.00, "Periférica":0.92 } },
  // Lima Sur
  "Villa María del Triunfo": { base: 3000, zones: { "Consolidadas":1.05, "Central":1.00, "Periférica":0.95 } },
  "Villa El Salvador": { base: 3200, zones: { "Consolidadas":1.05, "Central":1.00, "Periférica":0.95 } },
  "San Juan de Miraflores": { base: 3600, zones: { "Cercano a Surco":1.06, "Central":1.00, "Periférica":0.94 } },
  "Pachacámac":       { base: 3000, zones: { "Consolidadas":1.06, "Central":1.00, "Periférica":0.94 } },
  "Punta Hermosa":    { base: 5200, zones: { "Playa":1.12, "Central":1.00, "Periférica":0.90 } },
  "Punta Negra":      { base: 4800, zones: { "Playa":1.12, "Central":1.00, "Periférica":0.90 } },
  "San Bartolo":      { base: 4500, zones: { "Playa":1.12, "Central":1.00, "Periférica":0.90 } },
  "Santa María del Mar": { base: 7000, zones: { "Playa":1.15, "Central":1.00, "Periférica":0.90 } },
  "Pucusana":         { base: 3600, zones: { "Playa":1.10, "Central":1.00, "Periférica":0.92 } },
  "Lurín":            { base: 4200, zones: { "Playas/Prime":1.10, "Central":1.00, "Periférica":0.92 } },
  "Chaclacayo":       { base: 5200, zones: { "Club/Prime":1.12, "Central":1.00, "Periférica":0.90 } },
  "Cieneguilla":      { base: 4300, zones: { "La Molina Alta":1.10, "Central":1.00, "Periférica":0.92 } },