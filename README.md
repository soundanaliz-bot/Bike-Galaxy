# Bike Galaxy

Mobil bisiklet yarışı oyunu: 28 parkur, 21 bisiklet, garajda özelleştirme, rakipler ve ağır çekim taklalar. Oyun şu an demo sürümündedir.

- Diller: Türkçe, Almanca, İngilizce, Fransızca, İspanyolca, İtalyanca
- Platformlar: tarayıcı, Android ve iOS (Capacitor)
- 3B: Three.js. Sesler ve müzik kodla üretilir.

## Oyna

**[Oyunu hemen oyna](https://soundanaliz-bot.github.io/Bike-Galaxy/)**: telefonda ve bilgisayarda tarayıcıdan açılır.

İnternetsiz oynamak için `bike-galaxy-oyun.html` dosyasını indirip tarayıcıda aç.

## Kontroller

| Tuş | Hareket |
|---|---|
| A / D | Sola / sağa |
| W | Zıpla, havada öne takla |
| S | Fren, havada geri takla |
| Boşluk | Turbo |
| E | Havada özel hareket |

Telefonda ekrandaki düğmeler kullanılır.

## Geliştirme

```
npm install
node build.mjs        # dist/index.html (web)
node build.mjs app    # www/index.html (uygulama)
npx cap sync          # android ve ios projelerine aktar
```

## Klasörler

- `src/`: oyun kodu
- `docs/`: yayındaki oyun sayfası (`npm run pages` ile yenilenir)
- `assets/`: görseller
- `android/`, `ios/`: mağaza projeleri
- `magaza/`: mağaza görselleri
- `MAGAZA.md`: mağazaya yükleme adımları
