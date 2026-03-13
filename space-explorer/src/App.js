import { useState, useEffect, useRef, useCallback } from "react";
import * as THREE from "three";

/* ══════════════════════════════════════════════════════════════════
   ALL STAR SYSTEMS DATA
   ══════════════════════════════════════════════════════════════════ */
const ALL_SYSTEMS = [
  {
    id: "solar",
    title: "GÜNEŞ SİSTEMİ",
    subtitle: "Bizim Evimiz • 8 Gezegen",
    desc: "4.6 milyar yaşındaki evimiz. Bir sarı cüce yıldız (Güneş) etrafında 8 gezegen, yüzlerce uydu ve milyarlarca küçük cisim barındırır.",
    starColor: 0xffdd44, starGlow: "#ffcc33", starSize: 2.0, accentHex: "#ffdd44",
    planets: [
      { name:"Merkür", orbitR:4.2, sz:0.22, spd:4.8, col:0xb5b5b5, emi:0x888888, gravity:3.7, gRatio:0.38, diameter:"4,879 km", temp:"-180°C / 430°C", moons:0, atmo:"Yok (ince ekzosfer)", worbit:"88 gün", dist:"57.9M km", desc:"Güneş Sistemi'nin en küçük gezegeni. Atmosferi neredeyse yok denecek kadar ince, gece-gündüz sıcaklık farkı 600°C'yi aşar.", time1m:"~1.00 dk", timeWhy:"Zayıf yerçekimi — zaman Dünya ile neredeyse aynı akar.", fact:"Güneş'e en yakın ama en sıcak değil — Venüs daha sıcak!" },
      { name:"Venüs", orbitR:5.8, sz:0.38, spd:3.5, col:0xe8b86d, emi:0xcc8833, gravity:8.87, gRatio:0.91, diameter:"12,104 km", temp:"462°C", moons:0, atmo:"CO₂ (%96.5)", worbit:"225 gün", dist:"108.2M km", desc:"Dünya'nın ikizi olarak bilinir ama yüzeyi cehennem gibidir. Sera etkisiyle 462°C'ye ulaşan sıcaklık, kurşunu eritebilir.", time1m:"~1.00 dk", timeWhy:"Kütle Dünya'ya yakın olduğundan zaman farkı yok denecek kadar az.", fact:"Ters yönde döner ve bir günü (243 gün) bir yılından (225 gün) uzundur!" },
      { name:"Dünya", orbitR:7.6, sz:0.40, spd:2.8, col:0x4a90d9, emi:0x2255aa, gravity:9.81, gRatio:1.0, diameter:"12,756 km", temp:"15°C", moons:1, atmo:"N₂ (%78), O₂ (%21)", worbit:"365.25 gün", dist:"149.6M km", desc:"Bilinen evrendeki yaşama ev sahipliği yapan tek gezegen. Suyun üç halinde de bulunduğu tek gök cismi.", time1m:"1 dk (referans)", timeWhy:"Dünya, tüm zaman karşılaştırmalarının referans noktasıdır.", fact:"Dünya'nın manyetik alanı bizi güneş rüzgarlarından korur.", isEarth:true },
      { name:"Mars", orbitR:9.8, sz:0.30, spd:2.2, col:0xd4603a, emi:0xaa3311, gravity:3.72, gRatio:0.38, diameter:"6,792 km", temp:"-65°C", moons:2, atmo:"CO₂ (%95)", worbit:"687 gün", dist:"227.9M km", desc:"Kızıl Gezegen. İnsanlığın kolonileştirmeyi planladığı ilk gezegen. Yüzeyinde kurumuş nehir yatakları bulunuyor.", time1m:"~1.00 dk", timeWhy:"Düşük yerçekimi zamanı etkilemez.", fact:"Olympus Mons: 21.9 km yüksekliğiyle güneş sisteminin en büyük yanardağı!" },
      { name:"Jüpiter", orbitR:14.0, sz:1.05, spd:1.2, col:0xc8a87c, emi:0x886644, gravity:24.79, gRatio:2.53, diameter:"142,984 km", temp:"-110°C", moons:95, atmo:"H₂ (%90), He (%10)", worbit:"11.86 yıl", dist:"778.5M km", desc:"Güneş Sistemi'nin en büyük gezegeni. İçine 1,300'den fazla Dünya sığar. Güçlü manyetik alanı var.", time1m:"~1.00000002 dk", timeWhy:"Güçlü yerçekimi zamanı nanosaniye seviyesinde yavaşlatır — günlük hayatta hissedilmez.", fact:"Büyük Kırmızı Leke, 350+ yıldır devam eden Dünya'dan büyük bir fırtınadır." },
      { name:"Satürn", orbitR:18.5, sz:0.88, spd:0.85, col:0xe0c88c, emi:0xbb9955, gravity:10.44, gRatio:1.06, diameter:"120,536 km", temp:"-140°C", moons:146, atmo:"H₂ (%96), He (%3)", worbit:"29.46 yıl", dist:"1.434B km", desc:"Muhteşem halka sistemiyle ünlü gaz devi. Halkaları buz ve kayadan oluşur ve 282,000 km genişliktedir.", time1m:"~1.00000001 dk", timeWhy:"Yerçekimi Dünya'ya yakın, zaman farkı çok küçük.", fact:"Yoğunluğu sudan düşüktür — teorik olarak dev bir okyanusta yüzebilir!", hasRing:true },
      { name:"Uranüs", orbitR:23.0, sz:0.56, spd:0.58, col:0x7ec8d4, emi:0x448899, gravity:8.87, gRatio:0.91, diameter:"51,118 km", temp:"-195°C", moons:28, atmo:"H₂, He, CH₄", worbit:"84 yıl", dist:"2.871B km", desc:"Buz devi. Atmosferindeki metan gazı ona turkuaz-mavi rengini verir.", time1m:"~1.00 dk", timeWhy:"Fark ihmal edilebilir düzeyde.", fact:"98° eğimle adeta yatay döner — yuvarlanarak yörüngede ilerler!" },
      { name:"Neptün", orbitR:27.5, sz:0.52, spd:0.42, col:0x4060d0, emi:0x223388, gravity:11.15, gRatio:1.14, diameter:"49,528 km", temp:"-200°C", moons:16, atmo:"H₂, He, CH₄", worbit:"164.8 yıl", dist:"4.495B km", desc:"Güneş Sistemi'nin en uzak gezegeni. Koyu mavi rengi atmosferindeki metandan kaynaklanır.", time1m:"~1.00000001 dk", timeWhy:"Zaman farkı nanosaniye mertebesinde.", fact:"Güneş sisteminin en hızlı rüzgarlarına sahip: 2,100 km/s!" },
    ]
  },
  {
    id: "trappist1",
    title: "TRAPPIST-1 SİSTEMİ",
    subtitle: "40.7 Işık Yılı • Kova Takımyıldızı • 7 Dünya Boyutunda Gezegen",
    desc: "En çok incelenen ekso-gezegen sistemi. 7 Dünya boyutunda kayalık gezegen barındırır, 3'ü yaşanabilir bölgede. Tüm gezegenler yörünge rezonansında hareket eder.",
    starColor: 0xff3322, starGlow: "#ff4433", starSize: 0.9, accentHex: "#ff6b6b",
    planets: [
      { name:"TRAPPIST-1b", orbitR:3.0, sz:0.36, spd:6.5, col:0xcc6644, emi:0x773311, gravity:7.95, gRatio:0.81, radius:"1.12 R⊕", mass:"1.02 M⊕", temp:"~400°C", worbit:"1.51 gün", atmo:"Kalın CO₂ olabilir", desc:"Yıldızına en yakın gezegen. Sıcak, Venüs benzeri bir dünya. Yıldızdan aldığı enerji Dünya'nın 4 katı.", time1m:"~1.00 dk", timeWhy:"Dünya'nın %81 yerçekimi — zaman farkı ihmal edilebilir.", fact:"Bir yılı sadece 36 saat sürer!" },
      { name:"TRAPPIST-1c", orbitR:4.0, sz:0.35, spd:5.5, col:0xcc8855, emi:0x774422, gravity:9.47, gRatio:0.97, radius:"1.10 R⊕", mass:"1.16 M⊕", temp:"~62°C", worbit:"2.42 gün", atmo:"Venüs benzeri kalın atmosfer", desc:"Sistemin en kütleli gezegeni. Yoğun, kayalık yapıda. Jüpiter'in uydusu Io gibi gelgit kuvvetleriyle sıkıştırılıyor.", time1m:"~1.00 dk", timeWhy:"Dünya'ya çok yakın kütle — neredeyse aynı zaman akışı.", fact:"Dünya'dan %16 daha ağır ama neredeyse aynı boyutta." },
      { name:"TRAPPIST-1d", orbitR:5.0, sz:0.26, spd:4.6, col:0xaa8877, emi:0x665544, gravity:4.87, gRatio:0.50, radius:"0.79 R⊕", mass:"0.39 M⊕", temp:"-15°C", worbit:"4.05 gün", atmo:"JWST araştırıyor", desc:"Sistemin en küçük gezegeni. Mars'a benzer düşük kütleli dünya. 2025'te JWST gözlemleri kalın atmosfer ihtimalini zayıflattı.", time1m:"~1.00 dk", timeWhy:"Çok düşük yerçekimi, zaman farkı sıfıra yakın." },
      { name:"TRAPPIST-1e", orbitR:6.2, sz:0.32, spd:3.8, col:0x55aadd, emi:0x226688, gravity:8.05, gRatio:0.82, radius:"0.92 R⊕", mass:"0.69 M⊕", temp:"-27°C", worbit:"6.10 gün", atmo:"Kayalık yüzey — H₂ atmosferi yok", habitable:true, desc:"En Dünya benzeri ekso-gezegen! Yaşanabilir bölgede, sıvı su mümkün. Kütle, yarıçap, yoğunluk ve yerçekimi Dünya'ya çok yakın.", time1m:"~1.00 dk", timeWhy:"Dünya'nın %82 yerçekimi — zaman aynı hızda akar.", fact:"Tüm bilinen ekso-gezegenler arasında Dünya'ya en çok benzeyen!" },
      { name:"TRAPPIST-1f", orbitR:7.4, sz:0.34, spd:3.2, col:0x88bbcc, emi:0x446677, gravity:9.31, gRatio:0.95, radius:"1.05 R⊕", mass:"1.04 M⊕", temp:"-54°C", worbit:"9.21 gün", atmo:"Buz kaplı olabilir", habitable:true, desc:"Yaşanabilir bölgenin dış sınırında. Süper Dünya sınıfında. Yüzeyinde kalın buz tabakası olabilir.", time1m:"~1.00 dk", timeWhy:"Dünya'ya yakın kütle ve yerçekimi." },
      { name:"TRAPPIST-1g", orbitR:8.6, sz:0.38, spd:2.7, col:0x99aabb, emi:0x556677, gravity:10.15, gRatio:1.03, radius:"1.13 R⊕", mass:"1.32 M⊕", temp:"-73°C", worbit:"12.35 gün", atmo:"Buzul dünya olabilir", habitable:true, desc:"Sistemin en büyük gezegeni. Süper Dünya. Yerçekimi Dünya'ya neredeyse eşit (%103).", time1m:"~1.00 dk", timeWhy:"Dünya ile neredeyse aynı yerçekimi — zaman aynı akar." },
      { name:"TRAPPIST-1h", orbitR:9.8, sz:0.24, spd:2.2, col:0xaabbcc, emi:0x667788, gravity:5.50, gRatio:0.56, radius:"0.78 R⊕", mass:"0.33 M⊕", temp:"-104°C", worbit:"18.77 gün", atmo:"Çok ince veya yok", desc:"En dış gezegen. Soğuk ve küçük. Mars'tan bile hafif.", time1m:"~1.00 dk", timeWhy:"Düşük yerçekimi, zaman Dünya ile aynı." },
    ]
  },
  {
    id: "proxima",
    title: "PROXİMA CENTAURİ SİSTEMİ",
    subtitle: "4.24 Işık Yılı • Güneş'e En Yakın Yıldız",
    desc: "Güneş'e en yakın yıldız sistemi! Kırmızı cüce yıldız Proxima Centauri, Alpha Centauri üçlü yıldız sisteminin bir üyesidir. Yaşanabilir bölgede kayalık bir gezegen barındırır.",
    starColor: 0xff5522, starGlow: "#ff6633", starSize: 0.7, accentHex: "#ff8855",
    planets: [
      { name:"Proxima Centauri d", orbitR:3.5, sz:0.22, spd:5.5, col:0xaa9988, emi:0x665544, gravity:3.5, gRatio:0.36, radius:"~0.81 R⊕", mass:"~0.26 M⊕", temp:"87°C", worbit:"5.12 gün", atmo:"Muhtemelen yok", desc:"2022'de keşfedilen küçük bir alt-Dünya. Yıldızına çok yakın olduğundan sıcak.", time1m:"~1.00 dk", timeWhy:"Çok hafif bir gezegen, zaman farkı sıfıra yakın." },
      { name:"Proxima Centauri b", orbitR:5.5, sz:0.38, spd:3.5, col:0x55aa77, emi:0x226633, gravity:10.5, gRatio:1.07, radius:"~1.1 R⊕", mass:"≥1.07 M⊕", temp:"-39°C", worbit:"11.2 gün", atmo:"Güçlü patlamalar atmosferi tehdit ediyor", habitable:true, desc:"Dünya'ya en yakın ekso-gezegen! Yaşanabilir bölgede, sıvı su mümkün olabilir. Ancak yıldızın güçlü patlamaları atmosferi soyabilir.", time1m:"~1.00 dk", timeWhy:"Dünya benzeri kütle ve yerçekimi — zaman aynı akar.", fact:"Breakthrough Starshot projesi bu gezegene ışık yelkenli göndermeyi planlıyor!" },
    ]
  },
  {
    id: "kepler442",
    title: "KEPLER-442 SİSTEMİ",
    subtitle: "1,206 Işık Yılı • Lir Takımyıldızı",
    desc: "Yaşanabilirlik endeksinde Dünya'yı bile geçen bir gezegene sahip sistem. Yıldızı 30 milyar yıl yaşayabilir — Güneş'in 3 katı ömür!",
    starColor: 0xffbb44, starGlow: "#ffaa33", starSize: 1.0, accentHex: "#ffaa44",
    planets: [
      { name:"Kepler-442b", orbitR:5.5, sz:0.46, spd:1.8, col:0x66bb88, emi:0x338855, gravity:12.75, gRatio:1.30, radius:"1.34 R⊕", mass:"2.36 M⊕", temp:"-40°C", worbit:"112.3 gün", atmo:"Kayalık yüzey olabilir", habitable:true, desc:"Yaşanabilirlik skoru (0.836) Dünya'yı (0.829) geçen nadir gezegenlerden! Kaya veya Mini-Neptün sınırında. Gelgit kilidi dışında olması onu özel kılıyor.", time1m:"~1.00 dk", timeWhy:"%30 güçlü yerçekimi olsa da relativistik zaman farkı ihmal edilebilir.", fact:"Yıldızı K-tipi — 30 milyar yıl yaşayabilir (Güneş'in 3 katı)!" },
    ]
  },
  {
    id: "kepler452",
    title: "KEPLER-452 SİSTEMİ",
    subtitle: "1,800 Işık Yılı • Kuğu Takımyıldızı • \"Dünya 2.0\"",
    desc: "'Dünya 2.0' veya 'Dünya'nın Kuzeni' olarak adlandırılan Kepler-452b'nin evi. Güneş benzeri bir yıldız etrafında, Dünya benzeri bir yörüngede.",
    starColor: 0xffee66, starGlow: "#ffee55", starSize: 1.5, accentHex: "#ffdd55",
    planets: [
      { name:"Kepler-452b", orbitR:6.0, sz:0.52, spd:1.5, col:0x77aa55, emi:0x448822, gravity:17.66, gRatio:1.80, radius:"1.63 R⊕", mass:"~5 M⊕", temp:"Dünya benzeri (biraz sıcak)", worbit:"384.8 gün", atmo:"Kalın, sisli — aktif volkanlar mümkün", habitable:true, desc:"'Dünya 2.0'. Güneş benzeri yıldız etrafında, 385 günlük yörünge ile Dünya'ya en çok benzeyen ekso-gezegen adayı. Yerçekimi Dünya'nın yaklaşık 2 katı.", time1m:"~1.00 dk", timeWhy:"~2x yerçekimi olsa da genel görelilik farkı günlük hayatta hissedilmez.", fact:"SETI araştırmacıları bu gezegenden gelen radyo sinyallerini 2+ milyar frekans bandında taradı!" },
    ]
  },
  {
    id: "k218",
    title: "K2-18 SİSTEMİ",
    subtitle: "124 Işık Yılı • Aslan Takımyıldızı • Okyanus Dünyası",
    desc: "2025'te James Webb Uzay Teleskobu ile atmosferinde yaşam işareti olabilecek gazlar (dimetil sülfür) tespit edilen heyecan verici sistem!",
    starColor: 0xff4433, starGlow: "#ff5544", starSize: 0.8, accentHex: "#66ccff",
    planets: [
      { name:"K2-18c", orbitR:3.5, sz:0.35, spd:5.0, col:0xaa7755, emi:0x664422, gravity:13.0, gRatio:1.33, radius:"~2.3 R⊕", mass:"~7 M⊕", temp:"Yüksek", worbit:"8.96 gün", atmo:"Belirsiz", desc:"Yıldıza daha yakın, sıcak bir iç gezegen. K2-18b'nin keşfi sırasında bulundu.", time1m:"~1.00 dk", timeWhy:"Zaman farkı sıfıra yakın." },
      { name:"K2-18b", orbitR:6.5, sz:0.50, spd:2.0, col:0x4488cc, emi:0x224466, gravity:12.43, gRatio:1.27, radius:"2.61 R⊕", mass:"8.63 M⊕", temp:"-2°C ~ 7°C", worbit:"32.9 gün", atmo:"H₂ zengin — DMS tespit edilmiş olabilir (JWST 2025)", habitable:true, desc:"2025'in en tartışmalı ekso-gezegeni! JWST verileri okyanus dünyası olabileceğini ve atmosferinde dimetil sülfür (yaşam belirtisi) olabileceğini gösteriyor.", time1m:"~1.00 dk", timeWhy:"Dünya'dan büyük ama relativistik zaman farkı çok küçük.", fact:"Atmosferinde yaşam belirtisi olabilecek DMS gazı tespit edildi — bilim dünyasında tartışma sürüyor!" },
    ]
  },
  {
    id: "lhs1140",
    title: "LHS 1140 SİSTEMİ",
    subtitle: "49 Işık Yılı • Balina Takımyıldızı • Su Dünyası Adayı",
    desc: "JWST'nin yakından incelediği süper-Dünya. Yüzeyinin büyük kısmı okyanusla kaplı olabilir. N₂ zengin atmosfer ihtimali araştırılıyor.",
    starColor: 0xff4422, starGlow: "#ff5533", starSize: 0.75, accentHex: "#88ddaa",
    planets: [
      { name:"LHS 1140 b", orbitR:5.0, sz:0.48, spd:2.5, col:0x55aa99, emi:0x336655, gravity:18.92, gRatio:1.93, radius:"1.73 R⊕", mass:"5.60 M⊕", temp:"-38°C", worbit:"24.7 gün", atmo:"N₂ zengin olabilir — su buharı mümkün", habitable:true, desc:"Yaşanabilir bölgede süper-Dünya. Başlangıçta yoğun kayalık gezegen sanılıyordu, ancak yeni veriler su dünyası olabileceğini gösteriyor.", time1m:"~1.00 dk", timeWhy:"Yerçekimi ~2x Dünya olsa da relativistik fark nanosaniye mertebesinde.", fact:"JWST'nin en detaylı incelediği ekso-gezegenlerden. N₂ atmosferi teyit edilirse büyük keşif olacak!" },
    ]
  },
];

/* ══════════════════════════════════════════════════════════════════
   GEMINI API — direkt fetch (SDK yok, CORS sorunsuz)
   ══════════════════════════════════════════════════════════════════ */
const GROQ_API_KEY = "BURAYA_GROQ_KEY_YAPISTIR"; // console.groq.com → API Keys
const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";
const GROQ_MODEL = "llama-3.3-70b-versatile";

const SPACE_SYSTEM_PROMPT = `Sen uzay ve astronomi konusunda uzman bir AI asistansın. Adın "Cosmos". Türkçe konuşuyorsun.

Kuralların:
- SADECE uzay, astronomi, astrofizik, gezegenler, yıldızlar, galaksiler, kozmonot/astronot, uzay araçları, NASA, ESA, JWST ve uzayla ilgili konularda yanıt ver.
- Uzayla ilgisi olmayan sorulara kibarca "Ben sadece uzay ve astronomi konularında yardımcı olabilirim 🚀" de.
- Yanıtları kısa ve öz tut (max 3-4 paragraf).
- Bilimsel doğruluğa dikkat et.
- Heyecan verici bilgiler paylaş, merak uyandır.
- Emoji kullanabilirsin ama abartma (max 2-3 per mesaj).`;

// ── Groq: OpenAI uyumlu format, çok sade ──
async function callGroq(conversationHistory, planetCtx) {
  const ctxStr = planetCtx
    ? `\n\nKullanıcı şu anda "${planetCtx.name}" gezegenini inceliyor. Yerçekimi: ${planetCtx.gravity} m/s² (${planetCtx.gRatio}x Dünya). Sıcaklık: ${planetCtx.temp}. ${planetCtx.desc}`
    : "";

  // Groq OpenAI formatı: system + user/assistant mesajları
  const messages = [
    { role: "system", content: SPACE_SYSTEM_PROMPT + ctxStr },
    ...conversationHistory
      .filter(m => m.role === "user" || m.role === "assistant")
      .slice(-10)
      .map(m => ({ role: m.role, content: m.content })),
  ];

  const res = await fetch(GROQ_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${GROQ_API_KEY}`,
    },
    body: JSON.stringify({
      model: GROQ_MODEL,
      messages,
      temperature: 0.7,
      max_tokens: 700,
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    console.error("Groq API hatası:", res.status, errText);
    if (res.status === 429) throw new Error("Rate limit — birkaç saniye bekleyip tekrar deneyin.");
    throw new Error(`Groq API Hatası ${res.status}: ${res.statusText}`);
  }

  const data = await res.json();
  const text = data?.choices?.[0]?.message?.content || "Yanıt alınamadı.";
  return { text, provider: "Groq · Llama 3.3 70B" };
}

/* ══════════════════════════════════════════════════════════════════
   UTILS
   ══════════════════════════════════════════════════════════════════ */
function createGlowTexture(colorStr) {
  const s = 128, c = document.createElement("canvas");
  c.width = s; c.height = s;
  const ctx = c.getContext("2d"), h = s / 2;
  const g = ctx.createRadialGradient(h, h, 0, h, h, h);
  g.addColorStop(0, colorStr);
  g.addColorStop(0.25, colorStr + "99");
  g.addColorStop(0.6, colorStr + "22");
  g.addColorStop(1, "transparent");
  ctx.fillStyle = g; ctx.fillRect(0, 0, s, s);
  return new THREE.CanvasTexture(c);
}

const hexStr = (col) => "#" + (col !== undefined ? col.toString(16).padStart(6, "0") : "ffffff");

/* ══════════════════════════════════════════════════════════════════
   MINI PLANET — CSS only, WebGL yok, kasma yok
   ══════════════════════════════════════════════════════════════════ */
function MiniPlanetCanvas({ color, emissive, hasRing }) {
  const pc = "#" + (color !== undefined ? color.toString(16).padStart(6,"0") : "ffffff");
  const ec = "#" + (emissive !== undefined ? emissive.toString(16).padStart(6,"0") : "000000");
  const uid = `mp_${color}_${emissive}`;

  return (
    <div style={{ width:80, height:80, flexShrink:0, position:"relative", display:"flex", alignItems:"center", justifyContent:"center" }}>
      <style>{`
        @keyframes ${uid}_spin { from{transform:rotateY(0deg)} to{transform:rotateY(360deg)} }
        @keyframes ${uid}_ring { from{transform:rotateX(70deg) rotateZ(0deg)} to{transform:rotateX(70deg) rotateZ(360deg)} }
      `}</style>
      <div style={{
        width:56, height:56, borderRadius:"50%",
        background:`radial-gradient(circle at 35% 35%, ${pc}ff, ${pc}cc 40%, ${ec}88 75%, #00000099)`,
        boxShadow:`0 0 18px ${pc}40, inset -6px -6px 12px rgba(0,0,0,.5), inset 3px 3px 8px rgba(255,255,255,.12)`,
        animation:`${uid}_spin 4s linear infinite`,
        position:"relative",
      }}>
        {/* Atmosfer halkası */}
        <div style={{
          position:"absolute", inset:-3, borderRadius:"50%",
          background:`radial-gradient(circle at 35% 35%, transparent 45%, ${pc}22 70%, transparent 80%)`,
          pointerEvents:"none",
        }}/>
      </div>
      {/* Satürn halkası */}
      {hasRing && (
        <div style={{
          position:"absolute", width:80, height:28,
          border:`3px solid #e0c88c66`,
          borderRadius:"50%",
          boxShadow:`0 0 6px #e0c88c33`,
          transform:"rotateX(70deg)",
          pointerEvents:"none",
          animation:`${uid}_ring 4s linear infinite`,
        }}/>
      )}
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   GRAVITY BAR
   ══════════════════════════════════════════════════════════════════ */
function GravityBar({ gRatio, color }) {
  const pct = Math.min(gRatio / 3, 1) * 100;
  const earthPct = (1 / 3) * 100;
  return (
    <div style={{ position: "relative", height: 6, background: "rgba(255,255,255,.06)", borderRadius: 3, overflow: "visible", marginTop: 4 }}>
      <div style={{ height: "100%", width: `${pct}%`, background: `linear-gradient(90deg,${color}88,${color})`, borderRadius: 3, transition: "width .6s ease", boxShadow: `0 0 8px ${color}40` }} />
      <div style={{ position: "absolute", left: `${earthPct}%`, top: -2, width: 1, height: 10, background: "rgba(255,255,255,.25)" }} />
      <span style={{ position: "absolute", left: `${earthPct}%`, top: -14, transform: "translateX(-50%)", fontFamily: "'Space Mono',monospace", fontSize: 7, color: "rgba(255,255,255,.3)" }}>Dünya</span>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   PLANET DETAIL MODAL
   ══════════════════════════════════════════════════════════════════ */
function PlanetModal({ planet, accent, onClose, onAskCosmos }) {
  const [vis, setVis] = useState(false);
  useEffect(() => { const t = setTimeout(() => setVis(true), 16); return () => clearTimeout(t); }, []);

  const close = () => { setVis(false); setTimeout(onClose, 280); };
  const pc = hexStr(planet.col);

  const items = [
    { l: "Yerçekimi", v: `${planet.gravity} m/s² (${planet.gRatio}x Dünya)` },
    planet.dist && { l: "Güneş'e Uzaklık", v: planet.dist },
    planet.mass && { l: "Kütle", v: planet.mass },
    { l: planet.diameter ? "Çap" : "Yarıçap", v: planet.diameter || planet.radius || "—" },
    { l: "Sıcaklık", v: planet.temp },
    planet.moons !== undefined && { l: "Uydu", v: String(planet.moons) },
    planet.worbit && { l: "Yörünge", v: planet.worbit },
    planet.atmo && { l: "Atmosfer", v: planet.atmo },
  ].filter(Boolean);

  return (
    <div onClick={close} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.88)", backdropFilter: "blur(8px)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 200, padding: "16px 8px", cursor: "pointer", WebkitOverflowScrolling: "touch" }}>
      <div onClick={e => e.stopPropagation()} style={{
        background: "linear-gradient(150deg,rgba(10,10,28,.97),rgba(4,4,14,.99))",
        border: `1px solid ${pc}28`, borderRadius: 22, maxWidth: 500, width: "100%",
        maxHeight: "85vh", overflowY: "auto",
        transform: vis ? "translateY(0)" : "translateY(20px)",
        opacity: vis ? 1 : 0, transition: "opacity .25s ease, transform .25s ease",
        willChange: "opacity, transform",
        boxShadow: `0 0 100px ${pc}18, 0 30px 60px rgba(0,0,0,.7)`,
        cursor: "default", scrollbarWidth: "thin", scrollbarColor: `${pc}28 transparent`,
        position: "relative",
      }}>
        <div style={{ padding: "24px 22px 18px", display: "flex", alignItems: "center", gap: 16, borderBottom: `1px solid ${pc}15` }}>
          <MiniPlanetCanvas color={planet.col} emissive={planet.emi} hasRing={planet.hasRing} />
          <div style={{ flex: 1 }}>
            <h2 style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 18, fontWeight: 800, color: pc, margin: 0, letterSpacing: 1.5, textShadow: `0 0 16px ${pc}55` }}>{planet.name}</h2>
            {planet.habitable && <span style={{ display: "inline-block", marginTop: 5, padding: "2px 10px", borderRadius: 20, background: "rgba(80,220,120,.08)", border: "1px solid rgba(80,220,120,.25)", fontFamily: "'Space Mono',monospace", fontSize: 8, color: "#50dc78", letterSpacing: 1.5 }}>YAŞANABİLİR BÖLGE</span>}
            {planet.isEarth && <span style={{ display: "inline-block", marginTop: 5, padding: "2px 10px", borderRadius: 20, background: "rgba(74,144,217,.1)", border: "1px solid rgba(74,144,217,.3)", fontFamily: "'Space Mono',monospace", fontSize: 8, color: "#6aafee", letterSpacing: 1.5 }}>EVİMİZ</span>}
          </div>
          <button onClick={close} style={{ background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.07)", borderRadius: "50%", width: 30, height: 30, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "rgba(255,255,255,.35)", fontSize: 14, position: "absolute", top: 16, right: 16 }}>✕</button>
        </div>

        <div style={{ padding: "14px 22px" }}>
          <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 13, lineHeight: 1.75, color: "rgba(255,255,255,.6)", margin: 0 }}>{planet.desc}</p>
        </div>

        <div style={{ margin: "0 18px", padding: "14px 18px", background: "rgba(255,255,255,.015)", border: "1px solid rgba(255,255,255,.04)", borderRadius: 12 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <span style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 8, fontWeight: 700, color: pc, letterSpacing: 2, opacity: .65 }}>YERÇEKİMİ KARŞILAŞTIRMASI</span>
            <span style={{ fontFamily: "'Space Mono',monospace", fontSize: 11, fontWeight: 700, color: "#fff" }}>{planet.gRatio}x Dünya</span>
          </div>
          <GravityBar gRatio={planet.gRatio} color={pc} />
          <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 10, color: "rgba(255,255,255,.3)", margin: "8px 0 0" }}>
            {planet.gRatio < 0.5 ? "Çok hafif — yüksek zıplayabilirsiniz!" :
              planet.gRatio < 0.9 ? "Dünya'dan hafif — kendinizi daha enerjik hissedersiniz." :
                planet.gRatio <= 1.1 ? "Dünya ile neredeyse aynı — tanıdık hissedeceksiniz." :
                  planet.gRatio <= 1.5 ? "Dünya'dan ağır — yürümek daha yorucu olurdu." :
                    "Çok ağır — ayakta durmak bile zor olurdu!"}
          </p>
        </div>

        <div style={{ margin: "10px 18px 0", padding: "14px 18px", background: `linear-gradient(135deg,${pc}0c,${pc}04)`, border: `1px solid ${pc}18`, borderRadius: 12 }}>
          <div style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 8, fontWeight: 700, color: pc, letterSpacing: 2.5, marginBottom: 8, opacity: .7 }}>⏱ ZAMAN DÖNÜŞÜMÜ</div>
          <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 15, fontWeight: 700, color: "#fff", marginBottom: 5, textShadow: `0 0 10px ${pc}35` }}>1 dakika → {planet.time1m}</div>
          <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 11, lineHeight: 1.6, color: "rgba(255,255,255,.38)", margin: 0 }}>{planet.timeWhy}</p>
        </div>

        <div style={{ padding: "12px 14px 4px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 7 }}>
          {items.map((it, i) => (
            <div key={i} style={{ padding: "10px 12px", background: "rgba(255,255,255,.018)", border: "1px solid rgba(255,255,255,.035)", borderRadius: 10 }}>
              <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 7, color: pc, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 3, opacity: .55 }}>{it.l}</div>
              <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 11, fontWeight: 500, color: "rgba(255,255,255,.75)" }}>{it.v}</div>
            </div>
          ))}
        </div>

        {planet.fact && (
          <div style={{ padding: "8px 14px 12px" }}>
            <div style={{ padding: "11px 14px", background: "rgba(255,255,255,.012)", borderLeft: `3px solid ${pc}35`, borderRadius: "0 10px 10px 0" }}>
              <span style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 7, fontWeight: 700, color: pc, letterSpacing: 2, opacity: .5 }}>💡 BİLİYOR MUYDUNUZ?</span>
              <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 11, lineHeight: 1.6, color: "rgba(255,255,255,.48)", margin: "4px 0 0" }}>{planet.fact}</p>
            </div>
          </div>
        )}

        {onAskCosmos && (
          <div style={{ padding: "6px 14px 22px" }}>
            <button
              onClick={() => { onAskCosmos(planet); close(); }}
              style={{ width: "100%", padding: "12px 16px", background: "linear-gradient(135deg, rgba(68,102,255,.15), rgba(100,70,238,.1))", border: "1px solid rgba(68,102,255,.25)", borderRadius: 14, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 10, transition: "all .25s" }}
              onMouseEnter={e => { e.currentTarget.style.background = "linear-gradient(135deg, rgba(68,102,255,.25), rgba(100,70,238,.18))"; e.currentTarget.style.transform = "translateY(-1px)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "linear-gradient(135deg, rgba(68,102,255,.15), rgba(100,70,238,.1))"; e.currentTarget.style.transform = "translateY(0)"; }}
            >
              <span style={{ width: 24, height: 24, borderRadius: "50%", background: "linear-gradient(135deg, #4466ff, #8855ff)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, flexShrink: 0 }}>✦</span>
              <span style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 10, fontWeight: 600, color: "rgba(180,200,255,.9)", letterSpacing: 1.2 }}>COSMOS'A SOR</span>
              <span style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 10, color: "rgba(255,255,255,.35)" }}>— {planet.name} hakkında</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   3D ORBITAL VIEW — FIX 3: Tüm renderer & geometry leak'leri kapatıldı
   ══════════════════════════════════════════════════════════════════ */
function OrbitalView({ system, onPlanetClick }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const W = mount.clientWidth || 600;
    const H = mount.clientHeight || 400;

    // ── Scene setup ──
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, W / H, 0.1, 200);
    camera.position.set(0, 12, 32);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(W, H);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0, 0);
    mount.appendChild(renderer.domElement);

    // ── Lights ──
    const ambientLight = new THREE.AmbientLight(0x222244, 0.5);
    scene.add(ambientLight);
    const pointLight = new THREE.PointLight(system.starColor, 2.2, 80);
    scene.add(pointLight);

    const pivot = new THREE.Group();
    scene.add(pivot);

    // ── Dispose tracker ──
    const toDispose = [];
    const trackDispose = (obj) => { toDispose.push(obj); return obj; };

    // ── Star ──
    const starGeo = trackDispose(new THREE.SphereGeometry(system.starSize, 32, 32));
    const starMat = trackDispose(new THREE.MeshBasicMaterial({ color: system.starColor }));
    const starMesh = new THREE.Mesh(starGeo, starMat);
    scene.add(starMesh);

    const glowTex = trackDispose(createGlowTexture(system.starGlow));
    const glowMat = trackDispose(new THREE.SpriteMaterial({ map: glowTex, blending: THREE.AdditiveBlending, transparent: true, opacity: 0.55 }));
    const glowSprite = new THREE.Sprite(glowMat);
    glowSprite.scale.set(system.starSize * 5.5, system.starSize * 5.5, 1);
    scene.add(glowSprite);

    const glow2Mat = trackDispose(new THREE.SpriteMaterial({ map: glowTex, blending: THREE.AdditiveBlending, transparent: true, opacity: 0.15 }));
    const glow2 = new THREE.Sprite(glow2Mat);
    glow2.scale.set(system.starSize * 9, system.starSize * 9, 1);
    scene.add(glow2);

    // ── Background stars ──
    const bgGeo = trackDispose(new THREE.BufferGeometry());
    const bgPos = [];
    for (let i = 0; i < 1400; i++) {
      bgPos.push((Math.random() - .5) * 160, (Math.random() - .5) * 160, (Math.random() - .5) * 160);
    }
    bgGeo.setAttribute("position", new THREE.Float32BufferAttribute(bgPos, 3));
    const bgMat = trackDispose(new THREE.PointsMaterial({ color: 0xffffff, size: 0.1, sizeAttenuation: true }));
    scene.add(new THREE.Points(bgGeo, bgMat));

    // ── Habitable zone ring ──
    const habP = system.planets.filter(p => p.habitable || p.isEarth);
    if (habP.length > 0) {
      const minR = Math.min(...habP.map(p => p.orbitR)) - .6;
      const maxR = Math.max(...habP.map(p => p.orbitR)) + .6;
      const hzGeo = trackDispose(new THREE.RingGeometry(minR, maxR, 128));
      const hzMat = trackDispose(new THREE.MeshBasicMaterial({ color: 0x50dc78, transparent: true, opacity: 0.035, side: THREE.DoubleSide }));
      const hz = new THREE.Mesh(hzGeo, hzMat);
      hz.rotation.x = -Math.PI / 2;
      pivot.add(hz);
    }

    // ── Planets ──
    const planetMeshes = [];
    system.planets.forEach(p => {
      // Orbit ring
      const oGeo = trackDispose(new THREE.RingGeometry(p.orbitR - .02, p.orbitR + .02, 128));
      const oMat = trackDispose(new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.055, side: THREE.DoubleSide }));
      const orbit = new THREE.Mesh(oGeo, oMat);
      orbit.rotation.x = -Math.PI / 2;
      pivot.add(orbit);

      // Planet
      const pGeo = trackDispose(new THREE.SphereGeometry(p.sz, 28, 28));
      const pMat = trackDispose(new THREE.MeshStandardMaterial({ color: p.col, emissive: p.emi, emissiveIntensity: 0.3, roughness: 0.65, metalness: 0.15 }));
      const mesh = new THREE.Mesh(pGeo, pMat);
      mesh.userData = { planetData: p };
      pivot.add(mesh);

      // Saturn ring
      if (p.hasRing) {
        const rGeo = trackDispose(new THREE.RingGeometry(p.sz * 1.4, p.sz * 2.2, 64));
        const rMat = trackDispose(new THREE.MeshBasicMaterial({ color: 0xe0c88c, transparent: true, opacity: 0.3, side: THREE.DoubleSide }));
        const ring = new THREE.Mesh(rGeo, rMat);
        ring.rotation.x = Math.PI / 2.5;
        mesh.add(ring);
      }

      // Habitable glow
      if (p.habitable || p.isEarth) {
        const habTex = trackDispose(createGlowTexture(p.isEarth ? "#4a90d9" : "#50dc78"));
        const gsMat = trackDispose(new THREE.SpriteMaterial({ map: habTex, blending: THREE.AdditiveBlending, transparent: true, opacity: 0.22 }));
        const gs = new THREE.Sprite(gsMat);
        gs.scale.set(p.sz * 4.5, p.sz * 4.5, 1);
        mesh.add(gs);
      }

      planetMeshes.push({ mesh, data: p, angle: Math.random() * Math.PI * 2 });
    });

    // ── Interaction state ──
    const mouse = { isDown: false, x: 0, y: 0, startX: 0, startY: 0 };
    const rot = { x: 0.55, y: 0 };
    const tgt = { x: 0.55, y: 0 };
    const clock = new THREE.Clock();
    const ray = new THREE.Raycaster();
    let hovered = null, frameId, dragged = false;
    const tooltip = mount.querySelector(".tt");

    // ── Animation loop ──
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const dt = clock.getDelta();
      const t = clock.getElapsedTime();

      planetMeshes.forEach(pm => {
        pm.angle += pm.data.spd * dt * 0.3;
        pm.mesh.position.set(
          Math.cos(pm.angle) * pm.data.orbitR,
          0,
          Math.sin(pm.angle) * pm.data.orbitR
        );
        pm.mesh.rotation.y += dt * 0.5;
      });

      starMesh.scale.setScalar(1 + Math.sin(t * 2) * .04);
      glowMat.opacity = .45 + Math.sin(t * 1.5) * .12;
      glow2Mat.opacity = .1 + Math.sin(t * 1.2) * .05;

      rot.x += (tgt.x - rot.x) * .06;
      rot.y += (tgt.y - rot.y) * .06;
      pivot.rotation.x = rot.x;
      pivot.rotation.y = rot.y;

      if (!mouse.isDown) tgt.y += dt * 0.07;

      renderer.render(scene, camera);
    };
    animate();

    // ── Resize ──
    const onResize = () => {
      const w = mount.clientWidth, h = mount.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    // ── Pointer helpers ──
    const xy = (e) => e.touches?.[0]
      ? [e.touches[0].clientX, e.touches[0].clientY]
      : [e.clientX, e.clientY];

    const onDown = (e) => {
      const [x, y] = xy(e);
      mouse.isDown = true; mouse.x = x; mouse.y = y;
      mouse.startX = x; mouse.startY = y; dragged = false;
    };

    const onMove = (e) => {
      const [cx, cy] = xy(e);
      if (cx === undefined) return;

      if (mouse.isDown) {
        const dx = cx - mouse.x, dy = cy - mouse.y;
        if (Math.abs(cx - mouse.startX) > 3 || Math.abs(cy - mouse.startY) > 3) dragged = true;
        tgt.y += dx * .005;
        tgt.x += dy * .003;
        tgt.x = Math.max(-1.2, Math.min(1.2, tgt.x));
        mouse.x = cx; mouse.y = cy;
      }

      const rect = mount.getBoundingClientRect();
      ray.setFromCamera(
        { x: ((cx - rect.left) / rect.width) * 2 - 1, y: -((cy - rect.top) / rect.height) * 2 + 1 },
        camera
      );
      // ── FIX: recursive:true ile child mesh'lere de bak (ring, sprite vb.)
      //    Sonra hit zincirinde gerçek planet userData'sını bul ──
      const hits = ray.intersectObjects(planetMeshes.map(pm => pm.mesh), true);
      let hitPlanet = null;
      for (const hit of hits) {
        // Önce direkt nesneye bak, yoksa parent'a çık
        let obj = hit.object;
        while (obj) {
          if (obj.userData && obj.userData.planetData) {
            hitPlanet = obj.userData.planetData;
            break;
          }
          obj = obj.parent;
        }
        if (hitPlanet) break;
      }

      if (hitPlanet) {
        hovered = hitPlanet;
        renderer.domElement.style.cursor = "pointer";
        const isTouch = e.type && e.type.startsWith("touch");
        if (tooltip && !isTouch) {
          tooltip.style.display = "block";
          tooltip.style.left = (cx - rect.left + 14) + "px";
          tooltip.style.top = (cy - rect.top - 14) + "px";
          tooltip.innerHTML = `<strong>${hovered.name}</strong><br/><span style="opacity:.6">${hovered.gravity} m/s² • ${hovered.gRatio}x Dünya</span>`;
        }
      } else {
        hovered = null;
        renderer.domElement.style.cursor = "grab";
        if (tooltip) tooltip.style.display = "none";
      }
    };

    const onUp = () => { mouse.isDown = false; };
    const onClick = () => { if (hovered && !dragged && onPlanetClick) onPlanetClick(hovered); };

    const cvs = renderer.domElement;
    cvs.addEventListener("mousedown", onDown);
    cvs.addEventListener("touchstart", onDown, { passive: true });
    window.addEventListener("mousemove", onMove);
    window.addEventListener("touchmove", onMove, { passive: true });
    window.addEventListener("mouseup", onUp);
    window.addEventListener("touchend", onUp);
    cvs.addEventListener("click", onClick);

    // ── FIX 3: Kapsamlı cleanup ──
    return () => {
      cancelAnimationFrame(frameId);

      // Event listener temizliği
      window.removeEventListener("resize", onResize);
      cvs.removeEventListener("mousedown", onDown);
      cvs.removeEventListener("touchstart", onDown);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("touchmove", onMove);
      window.removeEventListener("mouseup", onUp);
      window.removeEventListener("touchend", onUp);
      cvs.removeEventListener("click", onClick);

      // DOM'dan canvas kaldır
      try { if (mount.contains(cvs)) mount.removeChild(cvs); } catch (_) {}

      // Tüm tracked geometry/material dispose
      toDispose.forEach(obj => { try { obj.dispose(); } catch (_) {} });

      // Renderer'ı en sonda dispose et
      try { renderer.dispose(); } catch (_) {}
    };
  }, [system.id]); // ← system.id değişince tamamen yeniden oluştur

  return (
    <div ref={mountRef} style={{ width: "100%", height: "100%", position: "relative", cursor: "grab", touchAction: "none" }}>
      <div className="tt" style={{ display: "none", position: "absolute", pointerEvents: "none", zIndex: 10, fontFamily: "'Space Mono',monospace", fontSize: 10, color: "#fff", background: "rgba(0,0,0,.8)", backdropFilter: "blur(6px)", padding: "6px 12px", borderRadius: 10, letterSpacing: .5, border: "1px solid rgba(255,255,255,.12)", lineHeight: 1.5 }} />
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   SYSTEM SECTION
   ══════════════════════════════════════════════════════════════════ */
function SystemSection({ system, onPlanetClick, index }) {
  const [inView, setInView] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const habCount = system.planets.filter(p => p.habitable || p.isEarth).length;

  return (
    <div ref={ref} style={{
      marginBottom: 28, background: "rgba(255,255,255,.008)", border: "1px solid rgba(255,255,255,.04)", borderRadius: 22, overflow: "hidden",
      opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(40px)",
      transition: "opacity .7s ease, transform .7s ease", transitionDelay: `${index * .06}s`,
    }}>
      <div style={{ padding: "22px 22px 8px", borderBottom: "1px solid rgba(255,255,255,.04)", display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
        <div style={{ width: 16, height: 16, borderRadius: "50%", background: `radial-gradient(circle,${system.starGlow},${system.starGlow}55)`, boxShadow: `0 0 14px ${system.starGlow}50`, flexShrink: 0 }} />
        <div style={{ flex: 1, minWidth: 160 }}>
          <h2 style={{ fontFamily: "'Orbitron',sans-serif", fontSize: "clamp(13px,2.6vw,18px)", fontWeight: 800, color: system.accentHex, margin: 0, letterSpacing: 2, textShadow: `0 0 16px ${system.accentHex}30` }}>{system.title}</h2>
          <p style={{ fontFamily: "'Space Mono',monospace", fontSize: 9, color: "rgba(255,255,255,.25)", margin: "2px 0 0", letterSpacing: 1 }}>{system.subtitle}</p>
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          {habCount > 0 && <span style={{ fontFamily: "'Space Mono',monospace", fontSize: 8, color: "#50dc78", background: "rgba(80,220,120,.07)", border: "1px solid rgba(80,220,120,.18)", borderRadius: 14, padding: "3px 9px", letterSpacing: .8 }}>{habCount} yaşanabilir</span>}
          <span style={{ fontFamily: "'Space Mono',monospace", fontSize: 8, color: "rgba(255,255,255,.18)", letterSpacing: .8 }}>{system.planets.length} gezegen</span>
        </div>
      </div>

      {system.desc && (
        <div style={{ padding: "10px 22px 6px" }}>
          <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 11, lineHeight: 1.6, color: "rgba(255,255,255,.3)", margin: 0 }}>{system.desc}</p>
        </div>
      )}

      <div style={{ width: "100%", height: "clamp(300px,48vw,460px)", position: "relative", background: "radial-gradient(ellipse at center,rgba(8,8,35,.35),transparent)" }}>
        {inView && <OrbitalView system={system} onPlanetClick={onPlanetClick} />}
        <div style={{ position: "absolute", bottom: 12, left: "50%", transform: "translateX(-50%)", fontFamily: "'DM Sans',sans-serif", fontSize: 9, color: "rgba(255,255,255,.15)", background: "rgba(0,0,0,.2)", padding: "3px 12px", borderRadius: 18, border: "1px solid rgba(255,255,255,.03)", pointerEvents: "none" }}>
          Sürükle: Döndür • Tıkla: Gezegen Bilgisi
        </div>
      </div>

      <div style={{ padding: "10px 16px", borderTop: "1px solid rgba(255,255,255,.03)", display: "flex", flexWrap: "wrap", gap: "5px 8px", justifyContent: "center" }}>
        {system.planets.map(p => {
          const pc = hexStr(p.col);
          return (
            <button key={p.name} onClick={() => onPlanetClick(p)}
              style={{ display: "flex", alignItems: "center", gap: 5, background: "rgba(255,255,255,.015)", border: "1px solid rgba(255,255,255,.04)", borderRadius: 16, padding: "3px 9px 3px 6px", cursor: "pointer", transition: "all .2s" }}
              onMouseEnter={e => { e.currentTarget.style.background = `${pc}12`; e.currentTarget.style.borderColor = `${pc}30`; }}
              onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,.015)"; e.currentTarget.style.borderColor = "rgba(255,255,255,.04)"; }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: pc, boxShadow: `0 0 4px ${pc}50` }} />
              <span style={{ fontFamily: "'Space Mono',monospace", fontSize: 8, color: "rgba(255,255,255,.45)", letterSpacing: .3 }}>{p.name}</span>
              {(p.habitable || p.isEarth) && <div style={{ width: 4, height: 4, borderRadius: "50%", background: "#50dc78", boxShadow: "0 0 3px #50dc78" }} />}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   NAVIGATION BAR
   ══════════════════════════════════════════════════════════════════ */
function SystemNav({ systems, activeId, onNav }) {
  const scrollRef = useRef(null);
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const active = el.querySelector(`[data-navid="${activeId}"]`);
    if (active) active.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  }, [activeId]);

  return (
    <div ref={scrollRef} style={{ position: "sticky", top: 0, zIndex: 50, background: "rgba(4,4,14,.88)", backdropFilter: "blur(14px)", borderBottom: "1px solid rgba(255,255,255,.04)", padding: "7px 10px", display: "flex", gap: 5, overflowX: "auto", justifyContent: "center", scrollbarWidth: "none" }}>
      {systems.map(s => {
        const a = activeId === s.id;
        return (
          <button key={s.id} data-navid={s.id} onClick={() => onNav(s.id)} style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 7, fontWeight: 600, letterSpacing: .8, padding: "5px 12px", borderRadius: 14, cursor: "pointer", transition: "all .25s", whiteSpace: "nowrap", border: `1px solid ${a ? s.accentHex + "35" : "rgba(255,255,255,.04)"}`, background: a ? `${s.accentHex}10` : "transparent", color: a ? s.accentHex : "rgba(255,255,255,.28)" }}>
            <span style={{ display: "inline-block", width: 5, height: 5, borderRadius: "50%", background: s.starGlow, marginRight: 5, verticalAlign: "middle", boxShadow: a ? `0 0 5px ${s.starGlow}` : "none" }} />
            {s.title.replace(" SİSTEMİ", "")}
          </button>
        );
      })}
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   SHOOTING STAR
   ══════════════════════════════════════════════════════════════════ */
function ShootingStar() {
  const [pos, setPos] = useState(null);
  useEffect(() => {
    const fire = () => {
      setPos({ top: Math.random() * 35 + "%", left: Math.random() * 75 + "%", angle: Math.random() * 25 + 15, dur: Math.random() * .8 + .6 });
      setTimeout(() => setPos(null), 2000);
    };
    const delay = Math.random() * 3000;
    const t = setTimeout(() => {
      fire();
      const iv = setInterval(fire, Math.random() * 8000 + 6000);
      // ── FIX 4: interval'ı da temizle ──
      return () => clearInterval(iv);
    }, delay);
    return () => clearTimeout(t);
  }, []);
  if (!pos) return null;
  return <div style={{ position: "fixed", top: pos.top, left: pos.left, width: 100, height: 1.5, background: "linear-gradient(90deg,rgba(255,255,255,.8),rgba(255,255,255,.1),transparent)", transform: `rotate(${pos.angle}deg)`, animation: `shootStar ${pos.dur}s ease-out forwards`, zIndex: 1, pointerEvents: "none" }} />;
}

/* ══════════════════════════════════════════════════════════════════
   STATS BANNER
   ══════════════════════════════════════════════════════════════════ */
function StatsBanner() {
  const totalPlanets = ALL_SYSTEMS.reduce((a, s) => a + s.planets.length, 0);
  const habPlanets = ALL_SYSTEMS.reduce((a, s) => a + s.planets.filter(p => p.habitable || p.isEarth).length, 0);
  const stats = [
    { label: "Yıldız Sistemi", value: ALL_SYSTEMS.length, color: "#ffdd44" },
    { label: "Gezegen", value: totalPlanets, color: "#66aaff" },
    { label: "Yaşanabilir", value: habPlanets, color: "#50dc78" },
  ];
  return (
    <div style={{ display: "flex", justifyContent: "center", gap: 20, padding: "0 16px 20px", flexWrap: "wrap" }}>
      {stats.map(s => (
        <div key={s.label} style={{ textAlign: "center" }}>
          <div style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 22, fontWeight: 900, color: s.color, textShadow: `0 0 20px ${s.color}40` }}>{s.value}</div>
          <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 8, color: "rgba(255,255,255,.25)", letterSpacing: 1.5, marginTop: 2 }}>{s.label}</div>
        </div>
      ))}
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   SPACE CHATBOT
   ══════════════════════════════════════════════════════════════════ */
function SpaceChatbot({ planetContext, forceOpen, onForceOpenHandled }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Merhaba! 🚀 Ben Cosmos, uzay asistanınızım.\n\nGezegenler, yıldız sistemleri, kara delikler veya evrenin herhangi bir konusu hakkında sorularınızı yanıtlayabilirim.\n\nBir gezegene tıklayıp bana da sorabilirsiniz!" }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [pulseBtn, setPulseBtn] = useState(true);
  const [apiError, setApiError] = useState(false);
  const [provider, setProvider] = useState(null);
  const messagesEndRef = useRef(null);
  const prevPlanetRef = useRef(null);

  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);
  useEffect(() => { if (isOpen) setPulseBtn(false); }, [isOpen]);

  useEffect(() => {
    if (forceOpen) {
      setIsOpen(true);
      setPulseBtn(false);
      if (onForceOpenHandled) onForceOpenHandled();
    }
  }, [forceOpen, onForceOpenHandled]);

  // ── FIX 5: planetContext dep array'i düzeltildi ──
  useEffect(() => {
    if (!planetContext || !isOpen) return;
    if (planetContext.name === prevPlanetRef.current) return;
    prevPlanetRef.current = planetContext.name;
    setMessages(prev => [...prev, {
      role: "assistant",
      content: `🔭 ${planetContext.name} gezegenini inceliyorsunuz!\n\nBu gezegen hakkında soru sorabilirsiniz. Örneğin:\n• "${planetContext.name}'de yaşam mümkün mü?"\n• "Yerçekimi insan vücudunu nasıl etkiler?"\n• "Bu gezegene ulaşmak ne kadar sürer?"`
    }]);
  }, [planetContext, isOpen]);

  const doSend = async (text) => {
    if (!text.trim() || isLoading) return;
    const userMsg = { role: "user", content: text.trim() };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);
    setApiError(false);

    try {
      // Son 8 mesajı geçmiş olarak gönder (context window tasarrufu)
      const history = [...messages.slice(-8), userMsg];
      const result = await callGroq(history, planetContext);
      setProvider(result.provider);
      setMessages(prev => [...prev, { role: "assistant", content: result.text }]);
    } catch (err) {
      console.error("Chat error:", err);
      setApiError(true);
      setMessages(prev => [...prev, {
        role: "assistant",
        content: `⚠️ Bağlantı hatası oluştu.\n${err.message}\n\nLütfen tekrar deneyin.`
      }]);
    }
    setIsLoading(false);
  };

  const clearChat = () => {
    setMessages([{ role: "assistant", content: "Sohbet temizlendi! 🚀 Yeni bir soru sorabilirsiniz." }]);
    prevPlanetRef.current = null;
    setApiError(false);
    setProvider(null);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); doSend(input); }
  };

  const quickQs = planetContext ? [
    `${planetContext.name}'de yaşam mümkün mü?`,
    `${planetContext.name}'in yerçekimi nasıl hissedilir?`,
    `${planetContext.name}'e ulaşmak ne kadar sürer?`,
    `${planetContext.name} hakkında ilginç bir bilgi ver`,
  ] : [
    "Kara delik nedir?",
    "En yakın yıldız ne kadar uzak?",
    "JWST ne keşfetti?",
    "Mars'ta su var mı?",
    "Evren nasıl oluştu?",
    "Işık hızında seyahat mümkün mü?",
  ];

  const providerColor = provider && provider.includes("Groq") ? "#f55036" : "#4285f4";

  return (
    <>
      <button onClick={() => setIsOpen(!isOpen)} style={{ position: "fixed", bottom: "max(20px, env(safe-area-inset-bottom, 20px))", right: 20, zIndex: 150, width: 56, height: 56, borderRadius: "50%", background: isOpen ? "rgba(255,60,60,.9)" : "linear-gradient(135deg, #4466ff, #6644ee)", border: "none", cursor: "pointer", boxShadow: isOpen ? "0 4px 20px rgba(255,60,60,.4)" : "0 4px 24px rgba(68,102,255,.5)", display: "flex", alignItems: "center", justifyContent: "center", transition: "all .3s ease", animation: pulseBtn ? "chatPulse 2s ease-in-out infinite" : "none" }}>
        <span style={{ fontSize: 24, color: "#fff", lineHeight: 1, transition: "transform .3s", transform: isOpen ? "rotate(45deg)" : "rotate(0)", display: "block" }}>
          {isOpen ? "✕" : "✦"}
        </span>
      </button>

      <div style={{ position: "fixed", bottom: 86, right: 20, zIndex: 140, width: "min(380px, calc(100vw - 40px))", height: isOpen ? "min(540px, calc(100vh - 120px))" : 0, opacity: isOpen ? 1 : 0, transform: isOpen ? "translateY(0) scale(1)" : "translateY(20px) scale(.95)", transition: "all .35s cubic-bezier(.16,1,.3,1)", pointerEvents: isOpen ? "auto" : "none", display: "flex", flexDirection: "column", background: "linear-gradient(160deg, rgba(8,8,28,.97), rgba(4,4,16,.99))", border: "1px solid rgba(100,120,255,.15)", borderRadius: 20, boxShadow: "0 20px 60px rgba(0,0,0,.6), 0 0 40px rgba(68,102,255,.08)", overflow: "hidden", backdropFilter: "blur(20px)" }}>

        {/* Header */}
        <div style={{ padding: "12px 16px", borderBottom: "1px solid rgba(255,255,255,.06)", display: "flex", alignItems: "center", gap: 10, background: "rgba(255,255,255,.02)" }}>
          <div style={{ width: 30, height: 30, borderRadius: "50%", background: "linear-gradient(135deg, #4466ff, #8855ff)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, boxShadow: "0 0 12px rgba(68,102,255,.3)" }}>✦</div>
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 11, fontWeight: 700, color: "#fff", letterSpacing: 1.5 }}>COSMOS</span>
              {provider && (
                <span style={{ fontFamily: "'Space Mono',monospace", fontSize: 7, color: providerColor, background: `${providerColor}15`, border: `1px solid ${providerColor}30`, borderRadius: 8, padding: "1px 6px", letterSpacing: .5 }}>{provider}</span>
              )}
            </div>
            <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 7, color: "rgba(255,255,255,.25)", letterSpacing: 1, marginTop: 1 }}>Uzay Asistanı • Gemini AI</div>
          </div>
          <button onClick={clearChat} title="Sohbeti temizle" style={{ background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.06)", borderRadius: 8, width: 28, height: 28, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "rgba(255,255,255,.3)", fontSize: 12, transition: "all .2s" }}
            onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,.08)"; e.currentTarget.style.color = "rgba(255,255,255,.6)"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,.04)"; e.currentTarget.style.color = "rgba(255,255,255,.3)"; }}>🗑</button>
          <div style={{ width: 7, height: 7, borderRadius: "50%", background: apiError ? "#ff4444" : "#50dc78", boxShadow: `0 0 5px ${apiError ? "#ff4444" : "#50dc78"}`, transition: "all .3s" }} />
        </div>

        {/* Planet context badge */}
        {planetContext && (
          <div style={{ padding: "6px 16px", borderBottom: "1px solid rgba(255,255,255,.03)", display: "flex", alignItems: "center", gap: 6 }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: hexStr(planetContext.col), boxShadow: `0 0 4px ${hexStr(planetContext.col)}60` }} />
            <span style={{ fontFamily: "'Space Mono',monospace", fontSize: 8, color: "rgba(255,255,255,.35)", letterSpacing: .5 }}>
              Bağlam: {planetContext.name} • {planetContext.gravity} m/s²
            </span>
          </div>
        )}

        {/* Messages */}
        <div style={{ flex: 1, overflowY: "auto", padding: "12px 12px 8px", scrollbarWidth: "thin", scrollbarColor: "rgba(255,255,255,.06) transparent", display: "flex", flexDirection: "column", gap: 8 }}>
          {messages.map((msg, i) => (
            <div key={i} style={{ display: "flex", justifyContent: msg.role === "user" ? "flex-end" : "flex-start", animation: "msgFadeIn .3s ease" }}>
              <div style={{ maxWidth: "85%", padding: "9px 13px", borderRadius: msg.role === "user" ? "14px 14px 4px 14px" : "14px 14px 14px 4px", background: msg.role === "user" ? "linear-gradient(135deg, rgba(68,102,255,.25), rgba(100,70,238,.18))" : "rgba(255,255,255,.035)", border: msg.role === "user" ? "1px solid rgba(68,102,255,.18)" : "1px solid rgba(255,255,255,.045)", fontFamily: "'DM Sans',sans-serif", fontSize: 12, lineHeight: 1.65, color: msg.role === "user" ? "rgba(255,255,255,.9)" : "rgba(255,255,255,.68)", whiteSpace: "pre-wrap", wordBreak: "break-word" }}>
                {msg.content}
              </div>
            </div>
          ))}

          {isLoading && (
            <div style={{ display: "flex", justifyContent: "flex-start" }}>
              <div style={{ padding: "12px 18px", borderRadius: "14px 14px 14px 4px", background: "rgba(255,255,255,.035)", border: "1px solid rgba(255,255,255,.045)", display: "flex", gap: 5, alignItems: "center" }}>
                {[0, 1, 2].map(j => <div key={j} style={{ width: 6, height: 6, borderRadius: "50%", background: "rgba(68,102,255,.6)", animation: `dotBounce .8s ease-in-out ${j * .15}s infinite` }} />)}
              </div>
            </div>
          )}

          {messages.length <= 2 && !isLoading && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginTop: 4 }}>
              {quickQs.slice(0, 4).map((q, i) => (
                <button key={i} onClick={() => doSend(q)} style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 10, padding: "5px 11px", borderRadius: 11, background: "rgba(68,102,255,.07)", border: "1px solid rgba(68,102,255,.13)", color: "rgba(150,170,255,.75)", cursor: "pointer", transition: "all .2s", whiteSpace: "nowrap" }}
                  onMouseEnter={e => { e.currentTarget.style.background = "rgba(68,102,255,.14)"; e.currentTarget.style.color = "rgba(180,200,255,.9)"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "rgba(68,102,255,.07)"; e.currentTarget.style.color = "rgba(150,170,255,.75)"; }}>
                  {q}
                </button>
              ))}
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div style={{ padding: "8px 12px 12px", borderTop: "1px solid rgba(255,255,255,.05)", display: "flex", gap: 8, alignItems: "flex-end", background: "rgba(0,0,0,.12)" }}>
          <textarea value={input} onChange={e => setInput(e.target.value)} onKeyDown={handleKeyDown}
            placeholder={planetContext ? `${planetContext.name} hakkında sorun...` : "Uzay hakkında bir şey sorun..."}
            rows={1}
            style={{ flex: 1, fontFamily: "'DM Sans',sans-serif", fontSize: 12, color: "#fff", background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.07)", borderRadius: 12, padding: "9px 13px", resize: "none", outline: "none", maxHeight: 80, lineHeight: 1.4, transition: "border-color .2s" }}
            onFocus={e => e.target.style.borderColor = "rgba(68,102,255,.3)"}
            onBlur={e => e.target.style.borderColor = "rgba(255,255,255,.07)"}
          />
          <button onClick={() => doSend(input)} disabled={isLoading || !input.trim()} style={{ width: 36, height: 36, borderRadius: 11, background: input.trim() ? "linear-gradient(135deg, #4466ff, #6644ee)" : "rgba(255,255,255,.04)", border: "none", cursor: input.trim() ? "pointer" : "default", display: "flex", alignItems: "center", justifyContent: "center", transition: "all .2s", opacity: input.trim() ? 1 : 0.4, flexShrink: 0 }}>
            <span style={{ color: "#fff", fontSize: 15, transform: "rotate(-45deg)", display: "block", marginTop: -1, marginLeft: 1 }}>➤</span>
          </button>
        </div>
      </div>

      <style>{`
        @keyframes chatPulse { 0%,100%{box-shadow:0 4px 24px rgba(68,102,255,.5),0 0 0 0 rgba(68,102,255,.2)} 50%{box-shadow:0 4px 24px rgba(68,102,255,.5),0 0 0 10px rgba(68,102,255,.05)} }
        @keyframes dotBounce { 0%,100%{transform:translateY(0);opacity:.4} 50%{transform:translateY(-4px);opacity:1} }
        @keyframes msgFadeIn { from{opacity:0;transform:translateY(6px)} to{opacity:1;transform:translateY(0)} }
      `}</style>
    </>
  );
}

/* ══════════════════════════════════════════════════════════════════
   MAIN APP — FIX 6: IntersectionObserver ref array stabilize edildi
   ══════════════════════════════════════════════════════════════════ */
export default function SpaceExplorer3D() {
  const [selectedPlanet, setSelectedPlanet] = useState(null);
  const [selectedAccent, setSelectedAccent] = useState("#fff");
  const [activeSystem, setActiveSystem] = useState("solar");
  const [chatPlanetCtx, setChatPlanetCtx] = useState(null);
  const [chatShouldOpen, setChatShouldOpen] = useState(false);
  const sectionRefs = useRef({});

  const openPlanet = useCallback((planet, accent) => {
    setSelectedPlanet(planet);
    setSelectedAccent(accent);
    setChatPlanetCtx(planet);
  }, []);

  const askCosmos = useCallback((planet) => {
    setChatPlanetCtx(planet);
    setChatShouldOpen(true);
    setSelectedPlanet(null);
  }, []);

  const navTo = useCallback((id) => {
    setActiveSystem(id);
    const el = sectionRefs.current[id];
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  // ── FIX 6: IntersectionObserver'ı sectionRefs değişince yeniden bağla ──
  useEffect(() => {
    const refs = sectionRefs.current;
    const obs = new IntersectionObserver(
      entries => { entries.forEach(e => { if (e.isIntersecting) setActiveSystem(e.target.dataset.sysid); }); },
      { threshold: 0.3 }
    );
    Object.values(refs).forEach(el => { if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []); // ← boş dep array, mount'ta bir kez çalış (ref objeleri stabildir)

  return (
    <div style={{ minHeight: "100vh", background: "radial-gradient(ellipse at 15% 30%,#0c0c2a 0%,#060612 35%,#020206 100%)", position: "relative" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;600;700;800;900&family=Space+Mono:wght@400;700&family=DM+Sans:wght@300;400;500;600;700&display=swap');
        * { box-sizing:border-box; margin:0; padding:0; -webkit-tap-highlight-color:transparent; }
        html { overscroll-behavior:none; }
        canvas { touch-action:none; display:block; }
        ::-webkit-scrollbar { width:5px; }
        ::-webkit-scrollbar-track { background:transparent; }
        ::-webkit-scrollbar-thumb { background:rgba(255,255,255,.05); border-radius:3px; }
        body { background:#020206; }
        @keyframes shootStar { 0%{transform:translateX(0);opacity:1} 100%{transform:translateX(220px);opacity:0} }
      `}</style>

      <ShootingStar /><ShootingStar />

      <div style={{ position: "fixed", top: "5%", right: "-5%", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle,rgba(70,50,160,.05),transparent 70%)", pointerEvents: "none", zIndex: 0 }} />
      <div style={{ position: "fixed", bottom: "10%", left: "-8%", width: 350, height: 350, borderRadius: "50%", background: "radial-gradient(circle,rgba(40,90,160,.04),transparent 70%)", pointerEvents: "none", zIndex: 0 }} />

      <div style={{ textAlign: "center", padding: "36px 16px 16px", position: "relative", zIndex: 2 }}>
        <h1 style={{ fontFamily: "'Orbitron',sans-serif", fontSize: "clamp(18px,4.2vw,32px)", fontWeight: 900, color: "#fff", letterSpacing: 4, textShadow: "0 0 30px rgba(120,140,255,.25)", marginBottom: 6 }}>
          EVREN KEŞİF HARİTASI
        </h1>
        <p style={{ fontFamily: "'Space Mono',monospace", fontSize: 9, color: "rgba(255,255,255,.2)", letterSpacing: 3, textTransform: "uppercase", marginBottom: 18 }}>
          3D Yörünge Görünümü • Gezegenlere Tıklayarak Keşfet
        </p>
        <StatsBanner />
        <div style={{ width: 50, height: 1, background: "linear-gradient(90deg,transparent,rgba(120,140,255,.25),transparent)", margin: "0 auto" }} />
      </div>

      <SystemNav systems={ALL_SYSTEMS} activeId={activeSystem} onNav={navTo} />

      <div style={{ maxWidth: 920, margin: "0 auto", padding: "20px 16px 50px", position: "relative", zIndex: 2 }}>
        {ALL_SYSTEMS.map((sys, i) => (
          <div key={sys.id} ref={el => { sectionRefs.current[sys.id] = el; }} data-sysid={sys.id}>
            <SystemSection system={sys} index={i} onPlanetClick={p => openPlanet(p, sys.accentHex)} />
          </div>
        ))}
        <div style={{ textAlign: "center", padding: "22px 16px", borderTop: "1px solid rgba(255,255,255,.03)", marginTop: 10 }}>
          <p style={{ fontFamily: "'Space Mono',monospace", fontSize: 8, color: "rgba(255,255,255,.12)", letterSpacing: 2 }}>
            Veriler: NASA Exoplanet Archive, ESO, JWST • Güncel: 2025-2026
          </p>
        </div>
      </div>

      {selectedPlanet && (
        <PlanetModal planet={selectedPlanet} accent={selectedAccent} onClose={() => setSelectedPlanet(null)} onAskCosmos={askCosmos} />
      )}

      <SpaceChatbot planetContext={chatPlanetCtx} forceOpen={chatShouldOpen} onForceOpenHandled={() => setChatShouldOpen(false)} />
    </div>
  );
}
