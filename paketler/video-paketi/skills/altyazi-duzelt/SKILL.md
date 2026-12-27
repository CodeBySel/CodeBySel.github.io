---
name: altyazi-duzelt
description: "Otomatik Türkçe altyazıyı düzeltir, satırlara böler ve SRT olarak verir. 'altyazı düzelt', 'srt', 'altyazı çevir' denince kullan."
---

# Altyazı düzelt

1. SRT dosyasını ya da metni oku.
2. Düzelt: yazım, noktalama, Türkçe karakter, yanlış duyulmuş özel isimler. Emin olmadığın ismi değiştirme, listele ve sor.
3. Satırlara böl: satır başı en fazla 32 karakter, aynı anda en fazla 2 satır. Dikey videoda tek satır ve 3-5 kelime.
4. Anlam birimini bölme. "çok / güzel" yerine "çok güzel" birlikte kalsın.
5. Zaman kodlarını koru. Bir satırı böldüysen süreyi kelime sayısına göre paylaştır. Her satır en az 0,8 saniye kalsın.
6. .srt dosyası olarak ver.

## Kurallar
- Konuşanın sözünü değiştirme. Argo ve şiveyi bırak.
- Yerelleştirme istenirse önce Türkçesini düzelt, sonra çevir. Deyimleri kelime kelime çevirme.
- Bitince kontrol et: numaralar sıralı, zamanlar çakışmıyor, dosya UTF-8.
- Vurgulanacak kelimeleri (cümle başına en fazla 1) ayrı bir listede öner.
