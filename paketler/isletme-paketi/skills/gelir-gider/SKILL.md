---
name: gelir-gider
description: "Fiş, liste ya da banka dökümünden aylık gelir gider tablosu ve sade özet çıkarır. 'gelir gider', 'bu ay ne kazandım', 'giderleri topla', 'kasa' denince kullan."
---

# Gelir gider

1. Kullanıcının verdiği listeyi, fişleri ya da dökümü oku. Okuyamadığın satırları ayrı listele, tahmin etme.
2. Excel hazırla:
   - **Hareketler:** Tarih, Açıklama, Kategori, Gelir, Gider.
   - **Özet:** kategori toplamları, ay sonu farkı, formülle.
3. Kategoriler: Kira, Fatura, Malzeme, Personel, Reklam, Vergi, Diğer. "Diğer" toplamın yüzde 10'unu geçerse kullanıcıya sor ve böl.
4. Sonucu 4 cümlede anlat: gelen, giden, kalan, en çok nereye gitti.

## Kurallar
- Kişisel harcama gibi görünenleri işaretle ve sor.
- Transferleri iki kez sayma.
- Kâr ile kasadaki para aynı şey değil. Ödenmemiş fatura varsa ayrı satırda göster.
- Vergi ve beyan için tavsiye verme, tabloyu muhasebeciye gönderilecek hâle getir.
- Kart ve IBAN numaralarını dosyaya yazma.
