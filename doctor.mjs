#!/usr/bin/env node
// Kurulum kontrolü — node doctor.mjs --json

import { existsSync } from "fs";

const zorunlu = ["cv.md", "config/profile.yml", "portals.yml"];
const eksik = zorunlu.filter(f => !existsSync(f));

const uyarilar = [];
if (!existsSync("data/basvurular.md")) {
  uyarilar.push("data/basvurular.md bulunamadı — tracker oluşturulacak");
}

const sonuc = {
  kurulumGerekli: eksik.length > 0,
  eksik,
  uyarilar,
};

if (process.argv.includes("--json")) {
  console.log(JSON.stringify(sonuc));
} else {
  if (sonuc.kurulumGerekli) {
    console.log("❌ Eksik dosyalar:", eksik.join(", "));
    console.log("→ CLAUDE.md talimatlarını takip et.");
  } else {
    console.log("✅ Sistem hazır.");
  }
  if (uyarilar.length) uyarilar.forEach(u => console.log("⚠️ ", u));
}
