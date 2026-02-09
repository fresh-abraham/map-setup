// Diese Datei ist der ZENTRALE Einstiegspunkt für alle HTTP-Aufrufe
// (REST / API / Backend / Datenbank-Zugriffe)
//
// WICHTIGES KONZEPT:
// - KEIN React
// - KEIN JSX
// - KEINE Map-Logik
// - NUR Kommunikation mit dem Backend
//
// Vorteil:
// - Wenn sich dein Backend ändert (URL, Auth, Header, Token, etc.)
//   musst du NUR diese Datei anfassen.

import { env } from "../../app/config/env";

/**
 * httpGet
 * -------
 * Führt einen HTTP-GET Request aus und gibt typisierte JSON-Daten zurück.
 *
 * Typischer Einsatz:
 *   const data = await httpGet<MyType>("/datasets/roads.geojson");
 *
 * Was hier passiert:
 * 1. env.API_BASE_URL kommt aus der .env Datei
 *    z.B. "http://localhost:8080" oder "" (leer)
 * 2. path ist der API-Pfad, z.B. "/routing/route"
 * 3. fetch ruft das Backend auf
 * 4. Bei Fehler (z.B. 404, 500) wird eine Exception geworfen
 * 5. Bei Erfolg wird JSON zurückgegeben
 */
export async function httpGet<T>(path: string): Promise<T> {
  // Zusammensetzen der vollständigen URL
  // Beispiel:
  //   API_BASE_URL = "http://localhost:8080"
  //   path         = "/datasets/roads"
  //   => http://localhost:8080/datasets/roads
  const url = env.API_BASE_URL + path;

  // HTTP Request ausführen
  const res = await fetch(url);

  // Wenn der HTTP-Status kein 2xx ist → Fehler werfen
  // Dadurch landen Fehler sauber im catch()-Block
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} while GET ${url}`);
  }

  // Antwort als JSON interpretieren
  // <T> sorgt dafür, dass TypeScript weiß, was zurückkommt
  return res.json() as Promise<T>;
}

/**
 * httpPost
 * --------
 * Führt einen HTTP-POST Request aus (z.B. Routing, Filter, Suchanfragen).
 *
 * Typischer Einsatz:
 *   const route = await httpPost<RouteResult>(
 *     "/routing/route",
 *     { waypoints }
 *   );
 *
 * Gedacht für:
 * - Routing-Berechnung
 * - Heatmap-Anfragen
 * - komplexe Filter
 * - alles, was Daten an das Backend senden muss
 */
export async function httpPost<T>(path: string, body: unknown): Promise<T> {
  const url = env.API_BASE_URL + path;

  // POST Request mit JSON-Body
  const res = await fetch(url, {
    method: "POST",

    // Backend erwartet JSON
    headers: {
      "Content-Type": "application/json",
    },

    // Body wird serialisiert
    body: JSON.stringify(body),
  });

  // Fehlerbehandlung wie bei GET
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} while POST ${url}`);
  }

  // JSON-Antwort zurückgeben
  return res.json() as Promise<T>;
}

/**
 * ZUKÜNFTIGE ERWEITERUNGEN (hier nur als Erklärung):
 *
 * - Authentifizierung:
 *     headers: { Authorization: `Bearer ${token}` }
 *
 * - Timeout / AbortController
 *
 * - Zentrale Fehler-Logs
 *
 * - Refresh Tokens
 *
 * - httpPut / httpDelete
 *
 * ALLES davon gehört GENAU HIER rein.
 * Diese Datei ist dein "Backend-Gateway".
 */
