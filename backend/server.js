require('dotenv').config();
const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
const rateLimit = require('express-rate-limit');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware Ayarları
// CORS: Farklı bir adresten (Örn: Github Pages'teki siten) gelen isteklere izin verir
app.use(cors()); 

// Frontend'den gelen JSON verilerini okumak için
app.use(express.json()); 

// Spam Koruması (Rate Limiting)
// Aynı IP adresinin arka arkaya spam atmasını engeller.
// 15 dakikada en fazla 3 mail gönderme izni verir.
const contactLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, 
    max: 3, 
    message: { error: 'Çok fazla istek gönderdiniz. Lütfen 15 dakika sonra tekrar deneyin.' }
});

// Nodemailer E-posta Gönderim Motoru Ayarları (Örn: Gmail)
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER, // Sizin mail adresiniz
        pass: process.env.EMAIL_PASS  // Sizin "Uygulama" şifreniz (App Password)
    }
});

// İletişim Formundan Gelen POST İsteklerini Karşılama Endpoint'i
app.post('/api/contact', contactLimiter, async (req, res) => {
    const { name, email, subject, message } = req.body;

    // Basit Girdi Doğrulama (Validation)
    if (!name || !email || !subject || !message) {
        return res.status(400).json({ error: 'Lütfen zorunlu tüm alanları eksiksiz doldurun.' });
    }

    try {
        // Alıcıya Gönderilecek Mailin Ayarları (Bana gelecek mail)
        const mailOptions = {
            from: `"${name}" <${process.env.EMAIL_USER}>`, 
            replyTo: email, // Size mail geldiğinde "Yanıtla" yaparsanız direkt bu e-postaya gider
            to: process.env.RECEIVER_EMAIL, // Gönderilecek Adres (Yine kendi adresiniz olabilir)
            subject: `Portfolyo İletişim (Web Sİtesi): ${subject}`,
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px;">
                    <h2 style="color: #3B82F6; margin-bottom: 20px;">Portfolyo Üzerinden Yeni Mesaj!</h2>
                    <p><strong>Gönderen Adı:</strong> ${name}</p>
                    <p><strong>Gönderen E-posta:</strong> <a href="mailto:${email}">${email}</a></p>
                    <p><strong>Konu:</strong> ${subject}</p>
                    <p><strong>Gönderim Tarihi:</strong> ${new Date().toLocaleString('tr-TR')}</p>
                    <hr style="border: none; border-top: 1px solid #e0e0e0; margin: 20px 0;">
                    <h3 style="color: #4B5563;">Mesaj İçeriği:</h3>
                    <p style="white-space: pre-wrap; background-color: #f9f9f9; padding: 15px; border-radius: 5px; color: #333;">${message}</p>
                </div>
            `
        };

        // E-postayı Gönder
        await transporter.sendMail(mailOptions);
        
        console.log(`[BAŞARILI] Yeni mesaj geldi ve iletildi: ${email}`);
        
        // Frontend'e başarı cevabı (Response) dön
        res.status(200).json({ success: true, message: 'Mesajınız başarıyla iletildi.' });

    } catch (error) {
        console.error('[HATA] Mail Gönderme İşlemi Başarısız Oldu:', error);
        res.status(500).json({ error: 'Mail sunucuya aktarılamadı. Hata oluştu.' });
    }
});

// Sunucuyu Aktif Etme
app.listen(PORT, () => {
    console.log(`Bağlantı Kuruldu: Sunucu http://localhost:${PORT} portunda başarıyla çalışıyor.`);
});
