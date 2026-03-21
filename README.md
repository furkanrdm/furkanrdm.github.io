# Furkan ERDEM - Kişisel Portfolyo Web Sitesi 👨‍💻

Bu proje, tamamıyla modern ve profesyonel "Muted Dark Theme" yapısı ile kodlanmış Vanilla HTML, CSS ve JavaScript ön yüzünü ve bağımsız çalışan, gerçek iletişim formlarını ayağa kaldıran Node.js tabanlı güvenli bir arka yüz (Backend) içermektedir.

---

## 📂 Proje Yapısı
- **`index.html`, `style.css`, `script.js`**: Web sitesinin **Frontend** (Arayüz) dosyalarıdır. Modern CSS Flexbox/Grid yapılarını, `Intersection Observer` animasyonlarını ve arkayüze data yollayan `Fetch API` içerir. Hiçbir harici framework'e bağımlı değildir.
- **`backend/` Klasörü**: Node.js, Express ve Nodemailer ile yazılmış bağımsız sunucu dosyalarını barındırır. Bu sunucu formdan gelen mailleri senin e-postana ulaştırmaktan sorumludur. Spam ve bot saldırılarına karşı oran kısıtlaması (Rate Limiting) koruması mevcuttur.

---

## 🚀 Projeyi Bilgisayarda Çalıştırma (Lokal)

### 1️⃣ Frontend (Önyüz) Kurulumu
Frontend sadece `.html`, `.css` ve `.js` dosyalarından oluşur.
1. `index.html` dosyasını üzerine çift tıklayıp herhangi bir tarayıcıyla açarak kullanmaya başlayabilirsin.
2. Veya VS Code kullanıyorsan `Live Server` eklentisiyle çok daha rahat yönetebilirsin.

### 2️⃣ Backend (İletişim Formu) Kurulumu
İletişim formundan "Gönder" dediğinde gerçekten bir Gmail adresine iletilmesi için Node.js sunucusunun bilgisayarında arka planda çalıştırılması gerekir.

> **Gerekli Araçlar:** Bilgisayarında [Node.js](https://nodejs.org/tr) programının yüklü olması şarttır.

**Adım Adım Kurulum:**
1. Terminal/CMD üzerinden `backend` klasörüne girin:
   ```bash
   cd backend
   ```
2. Eksik kütüphaneleri "NPM" ile yükle:
   ```bash
   npm install
   ```
3. `backend` klasörünün içerisine `.env` adında yeni boş bir dosya oluştur.
4. `.env.example` dosyasının içindeki yapıyı kopyalayıp `.env` içerisine yapıştır. Kendi Gmail bilgilerini ve `Uygulama Şifresi (App Passwords)`'ni oraya gir. (Gerçek şifrenizi KESİNLİKLE GİRMEYİNİZ!).
5. Sunucuyu yayına hazır et:
   ```bash
   npm start
   ```

*(Sunucu başarıyla aktif olduğunda `Sunucu http://localhost:5000 portunda başarıyla çalışıyor.` çıktısını verecektir.)*

Artık tarayıcında açık olan portfolyondan kendini deneyip mailin iletildiğini görebilirsin. E-postalar `.env` içerisindeki `RECEIVER_EMAIL` adresine gelecektir.

---

## 🌍 Siteni Tüm Dünyaya Yayına Alma (Deploy) Nasıl Yapılır?

Eğer bu projeyi tam anlamıyla ve 7/24 çalışacak bir online adrese taşımak istersen, süreci ikiye ayırman daha verimlidir:

### 1) Backend'in Yayına Alınması (*Önerilen: Render.com*)
Node.js dosyalarını Github'da barındıracağın ayrı bir repoya koy (Sadece backend klasörünü). Ardından Render'a giriş yap:
1. `New Web Service` diyerek github reponu bağla.
2. **Build Command:** `npm install`
3. **Start Command:** `npm start`
4. En önemlisi; sitenin Admin panelindeki **"Environment Variables"** sekmesinden `.env` dosyasındaki Gmail ayarlarını ve şifrelerini oraya da ekle.
5. Deploy bittiğinde Render sana bir backend linki (URL) verecektir. *(Örn: https://furkan-portfolio-api.onrender.com)*

### 2) Frontend'in Yayına Alınması (Bağlama İşlemi)
1. Aldığın `https://furkan-portfolio-api.onrender.com` linkini kopyala.
2. Önyüz projesi içerisindeki `script.js` dosyasını aç.
3. 96. Satırda bulunan `const API_URL = "http://localhost:5000/api/contact";` kısmındaki localhost linkini **RENDER linki ile değiştir**. Örn: `const API_URL = "https://furkan-portfolio-api.onrender.com/api/contact";`
4. Daha sonra Tüm frontend klasörünü Github Pages, Vercel ya da Netlify ile canlıya al! Vercel ve Netlify sana ücretsiz SSL garantisi de sunacaktır.
