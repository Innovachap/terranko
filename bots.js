/* INTERRUPTOR DE BOTS de Terranko (Ranking a ciegas, ¿Qué país es?, ¿Cuál tiene más? y ¿Dónde es?).
   Los bots son rivales marcados con 🤖 que juegan de verdad el reto del día, simulado en el teléfono con la semilla del día:
   no escriben en Firebase, no cuentan en GoatCounter ni en las métricas y nunca se presentan como personas.
   - Apagar TODOS:   BOTS_ENCENDIDOS: false
   - Apagar UNO:     en su fila, on: false
   Después de cambiarlo: ./publicar.sh. Criterio sugerido para apagarlos: ~20 jugadores reales al día (lo decide Franco).
   Leo y Vera (modo Ruta Imposible) NO dependen de este interruptor: son las IA reales de los videos (ver rivales.js). */
window.TK_BOTS = {
  BOTS_ENCENDIDOS: true,
  lista: [
    { id: "condor",  es: "Bot Cóndor",  en: "Condor Bot",  acierto: 0.9, on: true },
    { id: "puma",    es: "Bot Puma",    en: "Puma Bot",    acierto: 0.7, on: true },
    { id: "llama",   es: "Bot Llama",   en: "Llama Bot",   acierto: 0.5, on: true },
    { id: "tortuga", es: "Bot Tortuga", en: "Turtle Bot",  acierto: 0.3, on: true }
  ]
};
