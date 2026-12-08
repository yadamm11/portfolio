/* ==========================================================
   INHALTE – nur diese Datei bearbeiten
   ----------------------------------------------------------
   Fotos:  Pexels-Foto -> die Nummer am Ende des Links eintragen
             https://www.pexels.com/de-de/foto/34285246/ -> pexels: "34285246"
           Eigenes Bild -> in /images ablegen und
             { src: "images/meinbild.jpg", alt: "…" }
           alt = kurze Bildbeschreibung (für Barrierefreiheit/Google)
           title (optional) = Bildunterschrift

   Videos: ganzen YouTube-Link oder nur die ID eintragen.
           title und info (z. B. "imagefilm, 2025") frei anpassen.
           zoom (optional) = Thumbnail vergrössern, falls schwarze Balken
             im Bild sind, z. B. zoom: 1.34 bei einem 4:3-Video
           Eigenes Video ohne YouTube -> mp4 in /videos ablegen:
             { file: "videos/film.mp4", poster: "images/film.jpg",
               title: "…", info: "…" }
   ========================================================== */

const PHOTOS = [
  { pexels: "41526536", alt: "Pariser Strasse mit Altbauten, Bäumen und Café-Terrasse" },
  { pexels: "41526535", alt: "Grüne Metro an der Station Rome in Paris" },
  { pexels: "41526537", alt: "Blick durch eine Pariser Strasse auf den Eiffelturm" },
  { pexels: "41526538", alt: "Strasse in Paris mit Blick auf Sacré-Cœur im Abendlicht" },
  { pexels: "41526539", alt: "Arc de Triomphe mit frischen Frühlingsblättern im Vordergrund" },
  { pexels: "40561541", alt: "Zarter Falter ruht auf grünem Grashalm" },
  { pexels: "40561539", alt: "Nahaufnahme einer rosa Kleeblüte mit weichem Hintergrund" },
  { pexels: "40561534", alt: "Foto von Yanic Dammann" },
  { pexels: "40561533", alt: "Türkentaube auf sandigem Boden" },
  { pexels: "40561532", alt: "Foto von Yanic Dammann" },
  { pexels: "34285246", alt: "Foto von Yanic Dammann" },
  { pexels: "34285244", alt: "Porsche GT3 RS von oben mit Carbon-Dach" },
  { pexels: "34285241", alt: "Foto von Yanic Dammann" },
  { pexels: "34285240", alt: "Flugzeugwrack am schwarzen Sandstrand in Island" },
  { pexels: "34285236", alt: "Kirche in dramatischer Landschaft bei Selfoss, Island" },
  { pexels: "34285235", alt: "Foto von Yanic Dammann" },
  { pexels: "34285234", alt: "Wasserfall Seljalandsfoss in Island" },
  { pexels: "34285233", alt: "Foto von Yanic Dammann" },
  { pexels: "34285232", alt: "Foto von Yanic Dammann" },
  { pexels: "34285231", alt: "Foto von Yanic Dammann" },
  { pexels: "34285230", alt: "Nächtliche Autofahrt von innen, dunkle Strasse und grünes Gras" },
  { pexels: "34285229", alt: "Foto von Yanic Dammann" },
  { pexels: "34285228", alt: "Foto von Yanic Dammann" },
  { pexels: "34285227", alt: "Foto von Yanic Dammann" },
  { pexels: "34285226", alt: "Foto von Yanic Dammann" },
  { pexels: "34285225", alt: "Foto von Yanic Dammann" },
  { pexels: "34285223", alt: "Foto von Yanic Dammann" },
  { pexels: "34274165", alt: "Stausee in den Bergen mit Spiegelung" },
  { pexels: "34274116", alt: "Foto von Yanic Dammann" },
  { pexels: "34274115", alt: "Sonnenaufgang über den verschneiten österreichischen Alpen" },
  { pexels: "34274114", alt: "Foto von Yanic Dammann" },
  { pexels: "34274113", alt: "Wanderer am Gipfelkreuz in den österreichischen Alpen" },
  { pexels: "34274112", alt: "Alpengipfel im Vorarlberg bei Sonnenaufgang" },
  { pexels: "34274111", alt: "Paragliding in den österreichischen Alpen" },
  { pexels: "34274109", alt: "Hängebrücke im Bergwald" },
  { pexels: "34274108", alt: "Paragliding in den Bergen" },
  { pexels: "34274099", alt: "Berghütte in den Österreichischen Alpen" },
  { pexels: "34274097", alt: "Nebelige Alpenlandschaft in Österreich" }
];

const VIDEOS = [
  /* Reisevideos */
  { youtube: "https://youtu.be/bLIdyrXrXRo", title: "Island Reise Recap ", info: "Reise-Recap aus Island, privates Projekt" },
  { youtube: "https://youtu.be/nyk4h0uHGJI", title: "Ticino 2026", info: "Reisevideo aus dem Tessin, Oktober 2026, privates Projekt", zoom: 1.34 },
  /* Nike */
  { youtube: "https://youtu.be/zdBmfzcP9TU", title: "Chase your Dreams / Nike Spec Ad", info: "Spec Ad für Nike" },
  /* Filmische Arbeiten */
  { youtube: "https://youtu.be/jPHh7lrLre4", title: "Nürensdorf", info: "Video aus Nürensdorf, privates Projekt" },
  { youtube: "https://youtu.be/oazCLC_1CQA", title: "Summit Wander Cinematic Short", info: "Cinematic Short vom Wandern, privates Projekt" },
  { youtube: "https://youtu.be/GHARHRr7ZAI", title: "S'Koffein Trailer", info: "Trailer, privates Projekt" },
  /* KPMG Inhouse */
  { youtube: "https://youtu.be/zscj9zY5Bh0", title: "SwissVR / KPMG Event Video ", info: "Eventvideo für SwissVR / KPMG, Inhouse-Produktion" },
  { youtube: "https://youtu.be/_HlArkwMVIY", title: "KPMG Event Video", info: "Event-Recap für KPMG Tax, Inhouse-Produktion" },
  /* Uhr */
  { youtube: "https://youtu.be/lwT6IzGVAms", title: "Uhren Spec Ad", info: "Spec Ad für eine Uhr, Konzept „heure du Soleil“" }
];
