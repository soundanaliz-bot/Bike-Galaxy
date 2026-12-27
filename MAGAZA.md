# Bike Galaxy'yi mağazalara çıkarma

Uygulama kimliği: `com.bikegalaxy.game`. İlk yüklemeden sonra bir daha değiştirilemez. Kendi alan adına göre istiyorsan yüklemeden önce değiştirilmeli.

## 1. Hesaplar (sen açmalısın)

- **Google Play Console** ve **Apple Developer Program**. Ücretleri ve kimlik doğrulaması var.
- İki mağazada da satıcı/ödeme profili ve vergi bilgileri. Bunlar tamamlanmadan elmas satılamaz.
- Google'da 13 Kasım 2023'ten sonra açılan **kişisel** hesaplar, yayından önce en az 12 kişiyle 14 gün kesintisiz kapalı test yapmak zorunda. Şirket hesapları genelde bundan muaf ama D-U-N-S numarası ister.

## 2. Satılacak ürünler

Kimlikler iki mağazada da harfi harfine aynı olmalı. Fiyatlar oyuna mağazadan gelir; değiştirmek için yeni sürüm gerekmez.

| Ürün kimliği | İçerik | App Store türü | Örnek fiyat |
|---|---|---|---|
| `bikegalaxy.gems100` | 100 elmas | Consumable | ₺49,99 |
| `bikegalaxy.gems550` | 550 elmas | Consumable | ₺199,99 |
| `bikegalaxy.gems1200` | 1.200 elmas | Consumable | ₺399,99 |
| `bikegalaxy.gems3000` | 3.000 elmas | Consumable | ₺849,99 |
| `bikegalaxy.starter` | LED Serien 14", 200 elmas, 2.000 altın | Non-Consumable | ₺149,99 |

Google Play'de hepsi tek seferlik ürün olarak açılır.

## 3. Derleme

| | Gerekenler | Komut |
|---|---|---|
| Android | Node 24, Java 21, Android SDK 37 | `npm ci`, `npm run android`, sonra `android` klasöründe `gradlew bundleRelease` |
| iOS | Mac ve Xcode 27 | `npm ci`, `npm run ios`, sonra Xcode'da `ios/App/App.xcodeproj` |

Mac yoksa `codemagic.yaml` iki sürümü de bulutta derler.

Android imza dosyasını (keystore) ve şifresini iki ayrı yerde yedekle. Bilgisayarda imzalamak için `android/key.properties` dosyasına `storeFile`, `storePassword`, `keyAlias`, `keyPassword` satırlarını kendin yaz.

## 4. Mağaza sayfaları

- Metinler ve form cevapları: `magaza/google-play.md`, `magaza/app-store.md`
- Görseller: `magaza/gorseller`
- Gizlilik sayfası: `magaza/gizlilik-politikasi.html`. Köşeli parantezleri doldurup herkese açık bir adrese koy; iki mağaza da bu adresi ister.

## 5. Yayından önce

- [ ] Gerçek bir Android telefonda ve iPhone'da oyna: akıcılık, ses, titreşim, çentik boşlukları
- [ ] Test hesabıyla her ürünü bir kez satın al, birini iptal et
- [ ] Uygulamayı silip kur, "Satın alımları geri yükle" düğmesini dene
- [ ] Bisikletlerde görünen Shimano, Schwalbe, SR Suntour ve Mitas adları için izin al ya da kaldırt
- [ ] "Bike Galaxy" adının iki mağazada da boş olduğunu kontrol et
