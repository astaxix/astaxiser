import { ContactFormData } from "@/types";

export interface PlaceSuggestion {
  label: string;
  lat: number;
  lon: number;
  type?: 'airport' | 'station' | 'hospital' | 'landmark' | 'address';
  subtitle?: string;
}

/**
 * Bekannte, oft genutzte Knotenpunkte (Flughäfen, Bahnhöfe, Krankenhäuser, POIs)
 * mit exakten GPS-Koordinaten für sofortige, verlässliche Treffer.
 */
export const POPULAR_HUBS: (PlaceSuggestion & { keywords: string[] })[] = [
  // Flughäfen
  {
    label: "Flughafen Frankfurt am Main (FRA)",
    subtitle: "Hugo-Eckener-Ring, 60549 Frankfurt am Main (Terminal 1 & 2)",
    lat: 50.03793,
    lon: 8.56215,
    type: 'airport',
    keywords: ["frankfurt", "flughafen", "fra", "airport", "frankfurt airport", "terminal 1", "terminal 2", "frankfurt flughafen", "flughafen frankfurt", "frankfurt am main flughafen"]
  },
  {
    label: "Flughafen Frankfurt-Hahn (HHN)",
    subtitle: "Building 670, 55483 Lautzenhausen (Hunsrück)",
    lat: 49.94870,
    lon: 7.26389,
    type: 'airport',
    keywords: ["hahn", "frankfurt hahn", "flughafen hahn", "hhn", "lautzenhausen", "airport hahn", "hahn airport", "flughafen frankfurt-hahn", "flughafen hahn hunsrück"]
  },
  {
    label: "Flughafen Köln/Bonn (CGN)",
    subtitle: "Kennedystraße, 51147 Köln",
    lat: 50.86591,
    lon: 7.14274,
    type: 'airport',
    keywords: ["köln", "bonn", "cgn", "köln bonn flughafen", "flughafen köln", "flughafen bonn", "cologne airport", "flughafen köln/bonn"]
  },
  {
    label: "Flughafen Stuttgart (STR)",
    subtitle: "Flughafenstraße 32, 70629 Stuttgart",
    lat: 48.68988,
    lon: 9.22196,
    type: 'airport',
    keywords: ["stuttgart", "str", "flughafen stuttgart", "stuttgart airport"]
  },
  {
    label: "Flughafen Mannheim City (MHG)",
    subtitle: "Seckenheimer Landstraße 172, 68163 Mannheim",
    lat: 49.47285,
    lon: 8.51417,
    type: 'airport',
    keywords: ["mannheim", "mhg", "city airport mannheim", "flughafen mannheim"]
  },
  {
    label: "Flughafen Düsseldorf (DUS)",
    subtitle: "Flughafenstraße 105, 40474 Düsseldorf",
    lat: 51.28092,
    lon: 6.76740,
    type: 'airport',
    keywords: ["düsseldorf", "dus", "flughafen düsseldorf", "dusseldorf airport"]
  },
  {
    label: "Flughafen Luxemburg (LUX)",
    subtitle: "4 Rue de Trèves, 2632 Findel, Luxemburg",
    lat: 49.62333,
    lon: 6.20444,
    type: 'airport',
    keywords: ["luxemburg", "luxembourg", "lux", "findel", "flughafen luxemburg"]
  },

  // Bahnhöfe
  {
    label: "Bingen (Rhein) Hauptbahnhof",
    subtitle: "Am Hauptbahnhof, 55411 Bingen am Rhein (Bingerbrück)",
    lat: 49.96780,
    lon: 7.88720,
    type: 'station',
    keywords: ["bingen hbf", "bingen hauptbahnhof", "bingerbrück bahnhof", "hbf bingen", "bahnhof bingen", "hauptbahnhof bingen"]
  },
  {
    label: "Bingen (Rhein) Stadtbahnhof",
    subtitle: "Fruchtmarkt / Am Stadtbahnhof, 55411 Bingen am Rhein",
    lat: 49.96640,
    lon: 7.90210,
    type: 'station',
    keywords: ["bingen stadt", "stadtbahnhof bingen", "bingen stadtbahnhof", "bahnhof bingen stadt"]
  },
  {
    label: "Mainz Hauptbahnhof",
    subtitle: "Bahnhofplatz 1, 55116 Mainz",
    lat: 49.99950,
    lon: 8.25870,
    type: 'station',
    keywords: ["mainz hbf", "mainz hauptbahnhof", "hbf mainz", "bahnhof mainz", "hauptbahnhof mainz"]
  },
  {
    label: "Wiesbaden Hauptbahnhof",
    subtitle: "Bahnhofsplatz 1, 65189 Wiesbaden",
    lat: 50.07110,
    lon: 8.24350,
    type: 'station',
    keywords: ["wiesbaden hbf", "wiesbaden hauptbahnhof", "hbf wiesbaden", "bahnhof wiesbaden", "hauptbahnhof wiesbaden"]
  },
  {
    label: "Frankfurt (Main) Hauptbahnhof",
    subtitle: "Am Hauptbahnhof, 60329 Frankfurt am Main",
    lat: 50.10710,
    lon: 8.66380,
    type: 'station',
    keywords: ["frankfurt hbf", "frankfurt hauptbahnhof", "hbf frankfurt", "bahnhof frankfurt", "hauptbahnhof frankfurt"]
  },
  {
    label: "Bad Kreuznach Bahnhof",
    subtitle: "Wilhelmstraße 84, 55543 Bad Kreuznach",
    lat: 49.84360,
    lon: 7.86790,
    type: 'station',
    keywords: ["bad kreuznach bahnhof", "kreuznach hbf", "bahnhof bad kreuznach", "hbf bad kreuznach", "hauptbahnhof bad kreuznach"]
  },
  {
    label: "Ingelheim Bahnhof",
    subtitle: "Römerstraße, 55218 Ingelheim am Rhein",
    lat: 49.97480,
    lon: 8.05580,
    type: 'station',
    keywords: ["ingelheim bahnhof", "bahnhof ingelheim", "hbf ingelheim", "hauptbahnhof ingelheim"]
  },
  {
    label: "Koblenz Hauptbahnhof",
    subtitle: "Bahnhofplatz 2, 56068 Koblenz",
    lat: 50.35120,
    lon: 7.58840,
    type: 'station',
    keywords: ["koblenz hbf", "koblenz hauptbahnhof", "hbf koblenz", "bahnhof koblenz", "hauptbahnhof koblenz"]
  },

  // Krankenhäuser & Kliniken (für Krankenfahrten / TaxiCare)
  {
    label: "Heilig-Geist-Hospital Bingen (St. Martin)",
    subtitle: "Kapuzinerstraße 17, 55411 Bingen am Rhein",
    lat: 49.96420,
    lon: 7.90150,
    type: 'hospital',
    keywords: ["krankenhaus bingen", "klinik bingen", "heilig geist hospital", "st martin bingen", "hospital bingen"]
  },
  {
    label: "Universitätsmedizin Mainz (Uniklinik)",
    subtitle: "Langenbeckstraße 1, 55131 Mainz",
    lat: 49.99220,
    lon: 8.25700,
    type: 'hospital',
    keywords: ["uniklinik mainz", "universitätsmedizin mainz", "krankenhaus mainz", "klinikum mainz"]
  },
  {
    label: "Katholisches Klinikum Mainz (Vincenz-Hospital)",
    subtitle: "An der Goldgrube 11, 55131 Mainz",
    lat: 49.98680,
    lon: 8.26120,
    type: 'hospital',
    keywords: ["vincenz mainz", "st vincenz hospital", "kkm mainz", "vincenz krankenhaus"]
  },
  {
    label: "Diakonie Krankenhaus Bad Kreuznach",
    subtitle: "Ringstraße 64, 55543 Bad Kreuznach",
    lat: 49.83780,
    lon: 7.85730,
    type: 'hospital',
    keywords: ["diakonie bad kreuznach", "krankenhaus kreuznach", "diakonie krankenhaus"]
  },
  {
    label: "Marienwörth Krankenhaus Bad Kreuznach",
    subtitle: "Mühlenstraße 39, 55543 Bad Kreuznach",
    lat: 49.84060,
    lon: 7.86150,
    type: 'hospital',
    keywords: ["marienwörth", "marienwörth kreuznach", "krankenhaus marienwörth"]
  },

  // Wichtige lokale Treffpunkte
  {
    label: "Bingen Fruchtmarkt / Fußgängerzone",
    subtitle: "Fruchtmarkt, 55411 Bingen am Rhein",
    lat: 49.96700,
    lon: 7.90030,
    type: 'landmark',
    keywords: ["fruchtmarkt", "fruchtmarkt bingen", "fußgängerzone bingen", "zentrum bingen"]
  },
  {
    label: "Bingen Rheinanlagen (KD Schiffsanleger)",
    subtitle: "Hindenburganlage, 55411 Bingen am Rhein",
    lat: 49.96980,
    lon: 7.89650,
    type: 'landmark',
    keywords: ["rheinanlagen bingen", "kd anleger bingen", "schiffsanleger bingen", "kd schiff bingen"]
  },
  {
    label: "Burg Klopp Bingen",
    subtitle: "Kloppgasse, 55411 Bingen am Rhein",
    lat: 49.96490,
    lon: 7.89880,
    type: 'landmark',
    keywords: ["burg klopp", "burg klopp bingen"]
  }
];

/**
 * Filtert bekannte Hubs basierend auf dem Suchbegriff mit präzisem Token-Matching
 */
export const matchPopularHubs = (query: string): PlaceSuggestion[] => {
  if (!query || query.trim().length < 2) return [];
  const cleanQ = query.trim().toLowerCase().replace(/[,.-]/g, ' ');
  const words = cleanQ.split(/\s+/).filter(w => w.length > 1 && !["in", "am", "an", "der", "die", "das", "von", "zu", "nach", "straße", "str"].includes(w));

  if (words.length === 0) return [];

  const matched: { hub: PlaceSuggestion; score: number }[] = [];

  for (const hub of POPULAR_HUBS) {
    const hubLabel = hub.label.toLowerCase();
    let score = 0;

    // 1. Exakter Keyword-Treffer oder Wort-Treffer
    for (const kw of hub.keywords) {
      if (kw === cleanQ) {
        score += 150;
      } else if (cleanQ.startsWith(`${kw} `) || cleanQ.endsWith(` ${kw}`) || cleanQ.includes(` ${kw} `)) {
        score += 90;
      } else if (kw.length >= 4 && cleanQ.includes(kw)) {
        score += 60;
      }
    }

    // 2. Wort-Matching gegen Keywords oder Hub-Titel (ganze Wörter)
    let matchedWordCount = 0;
    for (const w of words) {
      const matchInKeyword = hub.keywords.some(k => k.split(/\s+/).includes(w) || (w.length >= 4 && k.includes(w)));
      const matchInLabel = hubLabel.split(/[\s,()/.-]+/).some(part => part === w || (w.length >= 4 && part.startsWith(w)));

      if (matchInKeyword || matchInLabel) {
        matchedWordCount++;
      }
    }

    if (matchedWordCount === words.length) {
      score += 60;
    } else if (matchedWordCount > 0 && words.length > 1) {
      score += matchedWordCount * 20;
    }

    // 3. Typ-spezifische Boni
    if ((cleanQ.includes("flughafen") || cleanQ.includes("airport") || cleanQ === "fra" || cleanQ === "hhn") && hub.type === "airport") {
      if (cleanQ.includes("frankfurt") && hubLabel.includes("frankfurt am main")) score += 80;
      if (cleanQ.includes("hahn") && hubLabel.includes("hahn")) score += 80;
      if (cleanQ.includes("köln") && hubLabel.includes("köln")) score += 80;
      if (cleanQ.includes("stuttgart") && hubLabel.includes("stuttgart")) score += 80;
    }

    if ((cleanQ.includes("bahnhof") || cleanQ.includes("hbf")) && hub.type === "station") {
      if (cleanQ.includes("mainz") && hubLabel.includes("mainz")) score += 80;
      if (cleanQ.includes("bingen") && hubLabel.includes("bingen")) score += 80;
      if (cleanQ.includes("frankfurt") && hubLabel.includes("frankfurt")) score += 80;
      if (cleanQ.includes("wiesbaden") && hubLabel.includes("wiesbaden")) score += 80;
    }

    if (score >= 50) {
      matched.push({
        hub: {
          label: hub.label,
          subtitle: hub.subtitle,
          lat: hub.lat,
          lon: hub.lon,
          type: hub.type
        },
        score
      });
    }
  }

  // Sortiere nach Relevanz
  matched.sort((a, b) => b.score - a.score);
  return matched.map(m => m.hub);
};

/**
 * Formatiert Nominatim Rohdaten zu klaren, vollständigen Adressen
 */
const formatNominatimData = (data: any[], userInput: string): PlaceSuggestion[] => {
  const inputNumberMatch = userInput.match(/\s(\d+[a-zA-Z]?)$/);
  const inputNumber = inputNumberMatch ? inputNumberMatch[1] : null;

  return data.map((item: any) => {
    const addr = item.address || {};
    
    // Erkennung von Typen (Flughafen, Bahnhof, POI)
    let type: PlaceSuggestion['type'] = 'address';
    if (addr.aeroway || addr.aerodrome || item.class === 'aeroway' || (item.name && item.name.toLowerCase().includes('flughafen'))) {
      type = 'airport';
    } else if (addr.railway || addr.station || item.class === 'railway' || (item.name && item.name.toLowerCase().includes('bahnhof'))) {
      type = 'station';
    } else if (addr.amenity === 'hospital' || addr.healthcare || (item.name && (item.name.toLowerCase().includes('krankenhaus') || item.name.toLowerCase().includes('klinik')))) {
      type = 'hospital';
    }

    // Ermittle den besten Hauptnamen
    const mainName = item.name || '';
    const street = addr.road || addr.pedestrian || addr.cycleway || addr.path || addr.street || "";
    let houseNumber = addr.house_number || "";

    const displayNameParts = (item.display_name || '').split(',').map((p: string) => p.trim());
    const firstPart = displayNameParts[0] || "";

    if (!houseNumber && /^\d+[a-zA-Z]?$/.test(firstPart)) {
      houseNumber = firstPart;
    }
    if (!houseNumber && inputNumber && street && !street.includes(inputNumber)) {
      houseNumber = inputNumber;
    }

    let label = '';
    if (type === 'airport' || type === 'station' || type === 'hospital' || (mainName && mainName !== street)) {
      label = mainName || firstPart;
    } else {
      label = street;
      if (houseNumber) {
        label = label ? `${label} ${houseNumber}` : houseNumber;
      }
    }

    if (!label || label.length < 2) {
      label = firstPart || item.display_name;
    }

    // Stadt, Postleitzahl & Ortsteil bestimmen
    const city = addr.city || addr.town || addr.municipality || addr.village || addr.hamlet || "";
    const suburb = addr.suburb || addr.neighbourhood || addr.district || "";
    const postcode = addr.postcode || "";

    let locationDetails = "";
    const isBingen = (city + addr.county + addr.municipality).toLowerCase().includes("bingen");

    if (isBingen) {
      locationDetails = "Bingen am Rhein";
      if (suburb && !["bingen", "innenstadt", "zentrum", "altstadt"].includes(suburb.toLowerCase())) {
        locationDetails += ` (${suburb})`;
      }
    } else if (city) {
      locationDetails = city;
      if (suburb && suburb.toLowerCase() !== city.toLowerCase() && !label.toLowerCase().includes(suburb.toLowerCase())) {
        locationDetails += ` - ${suburb}`;
      }
    } else if (suburb) {
      locationDetails = suburb;
    }

    let subtitle = "";
    if (postcode && locationDetails) {
      subtitle = `${postcode} ${locationDetails}`;
    } else if (locationDetails) {
      subtitle = locationDetails;
    } else {
      subtitle = displayNameParts.slice(1, 3).join(', ');
    }

    // Vollständiges Label zusammensetzen, falls nicht schon enthalten
    if (locationDetails && !label.toLowerCase().includes(locationDetails.toLowerCase()) && type === 'address') {
      label = `${label}, ${locationDetails}`;
      if (postcode && !label.includes(postcode)) {
        label += ` (${postcode})`;
      }
    }

    return {
      label: label.trim(),
      subtitle: subtitle.trim(),
      lat: parseFloat(item.lat),
      lon: parseFloat(item.lon),
      type
    };
  });
};

/**
 * Photon API Fallback (Ultra-schneller OpenStreetMap Geocoder von Komoot)
 */
const fetchPhotonSuggestions = async (query: string): Promise<PlaceSuggestion[]> => {
  try {
    const url = `https://photon.komoot.io/api/?q=${encodeURIComponent(query)}&lat=49.96&lon=7.90&limit=10&lang=de`;
    const res = await fetch(url);
    if (!res.ok) return [];
    const data = await res.json();
    if (!data.features || data.features.length === 0) return [];

    return data.features.map((f: any) => {
      const props = f.properties || {};
      const coords = f.geometry?.coordinates || [0, 0];
      const name = props.name || props.street || '';
      const street = props.street || '';
      const housenumber = props.housenumber || '';
      const city = props.city || props.town || props.district || '';
      const postcode = props.postcode || '';

      let label = name;
      if (street && housenumber && !label.includes(housenumber)) {
        label = `${street} ${housenumber}`;
      } else if (street && !label) {
        label = street;
      }

      let type: PlaceSuggestion['type'] = 'address';
      if (props.osm_value === 'aerodrome' || props.osm_key === 'aeroway' || (name && name.toLowerCase().includes('flughafen'))) {
        type = 'airport';
      } else if (props.osm_value === 'station' || props.osm_key === 'railway' || (name && name.toLowerCase().includes('bahnhof'))) {
        type = 'station';
      } else if (props.osm_value === 'hospital' || (name && name.toLowerCase().includes('krankenhaus'))) {
        type = 'hospital';
      }

      let subtitle = '';
      if (postcode && city) subtitle = `${postcode} ${city}`;
      else if (city) subtitle = city;

      if (city && !label.toLowerCase().includes(city.toLowerCase()) && type === 'address') {
        label = `${label}, ${city}`;
      }

      return {
        label: label.trim(),
        subtitle: subtitle.trim(),
        lat: coords[1],
        lon: coords[0],
        type
      };
    });
  } catch (err) {
    console.warn("Photon search error:", err);
    return [];
  }
};

/**
 * Liefert Adressvorschläge mit Vorrang für bekannte Knotenpunkte (Flughäfen, Bahnhöfe, etc.)
 */
export const fetchPlaceSuggestions = async (input: string): Promise<PlaceSuggestion[]> => {
  if (!input || input.trim().length < 2) return [];

  const cleanInput = input.trim();
  
  // 1. Sofortige Treffer aus den kuratierten Hubs (z.B. "Frankfurt flughafen", "Hahn", "Mainz Hbf", etc.)
  const hubMatches = matchPopularHubs(cleanInput);

  try {
    const viewbox = "7.70,50.05,8.10,49.85";
    const normalizedQuery = cleanInput.replace(/\bstr\b\.?/gi, "straße").replace(/\bpl\b\.?/gi, "platz");

    // Nominatim Request mit Timeout
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 2500);

    const nominatimUrl = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(normalizedQuery)}&addressdetails=1&limit=15&countrycodes=de&viewbox=${viewbox}&bounded=0`;
    
    let nominatimResults: PlaceSuggestion[] = [];
    try {
      const response = await fetch(nominatimUrl, {
        signal: controller.signal,
        headers: { 
          'Accept-Language': 'de',
          'User-Agent': 'AS-Mietwagen-Bingen-App'
        }
      });
      clearTimeout(timeoutId);
      if (response.ok) {
        const data = await response.json();
        if (Array.isArray(data) && data.length > 0) {
          nominatimResults = formatNominatimData(data, cleanInput);
        }
      }
    } catch (e) {
      // Nominatim failed or timed out
    }

    // Photon Fallback wenn Nominatim wenige Resultate hat
    let photonResults: PlaceSuggestion[] = [];
    if (nominatimResults.length < 3) {
      photonResults = await fetchPhotonSuggestions(normalizedQuery);
    }

    // Kombinieren und Duplikate filtern
    const combined: PlaceSuggestion[] = [...hubMatches];
    const seenCoordinates = new Set<string>();

    // Markiere Koordinaten der Hubs
    hubMatches.forEach(h => {
      seenCoordinates.add(`${h.lat.toFixed(3)},${h.lon.toFixed(3)}`);
      seenCoordinates.add(h.label.toLowerCase());
    });

    // Füge Nominatim & Photon Ergebnisse hinzu
    for (const item of [...nominatimResults, ...photonResults]) {
      const coordKey = `${item.lat.toFixed(3)},${item.lon.toFixed(3)}`;
      const labelKey = item.label.toLowerCase();
      if (!seenCoordinates.has(coordKey) && !seenCoordinates.has(labelKey)) {
        seenCoordinates.add(coordKey);
        seenCoordinates.add(labelKey);
        combined.push(item);
      }
      if (combined.length >= 15) break;
    }

    return combined;
  } catch (error) {
    console.error("Location Search Error:", error);
    return hubMatches;
  }
};

/**
 * Geocodiert eine Adresse direkt in Koordinaten (z.B. falls der Nutzer ohne Klick auf "Weiter" klickt)
 */
export const geocodeAddress = async (query: string): Promise<PlaceSuggestion | null> => {
  if (!query || query.trim().length < 2) return null;

  // 1. Prüfe Hubs
  const hubMatches = matchPopularHubs(query);
  if (hubMatches.length > 0) {
    return hubMatches[0];
  }

  // 2. Suche über fetchPlaceSuggestions
  const suggestions = await fetchPlaceSuggestions(query);
  if (suggestions.length > 0) {
    return suggestions[0];
  }

  return null;
};
