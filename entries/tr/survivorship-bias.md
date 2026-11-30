---
slug: survivorship-bias
lang: tr
title: "Hayatta Kalma Yanılgısı"
synonyms: ["hayatta kalma yanlılığı"]
summary: "Örneklemden kaybolan tüm durumları unutarak, başarılı olan veya hayatta kalanlardan sonuçlar çıkarılır."
status: in-review
translated_from:
  lang: fr
  hash: "ac3d85f03f0da3a2"
  by: qwen3.8:27b
---
## Nasıl işler

Sadece bir seçilme sürecinden sağ çıkanlardan oluşan bir örneklem, başlangıçtaki bütünün temsili değildir. Eleme sürecinde elenen vakalar artık görünmez hale geldiğinden, analizde ağırlık taşımazlar.

Klasik örnek, İkinci Dünya Savaşı sırasında istatistikçi Abraham Wald'ın çalışmasıdır (Wald, 1943; Mangel ve Samaniego, 1984). Görevden dönen uçaklarda hasarlar belirli bölgelerde yoğunlaşmıştı. Wald, bu uçaklarda hasar almayan bölgelerin güçlendirilmesi gerektiğini belirtmiştir; çünkü bu bölgelerden hasar alan uçaklar geri dönmemişti.

## Neden sorunludur

Başarı hikâyeleri, “başarılı insanların sırları” veya “kanıtlanmış” yöntemler, aynı şeyleri yapmış ama başarılı olamamış kişileri görmezden gelir. Gözlemlenen korelasyon, yalnızca seçime (seleksiyona) dayanıyor olabilir.

## Nasıl fark edilir

- Verilen örneklerin tümü başarılar (şirketler, kişiler, yöntemler) olup hiçbir başarısızlık anılmamaktadır.
- Bir uygulama, bu uygulamayı başarıyla gerçekleştiremeyen kişi sayısının bilinmemesine rağmen bir başarının nedeni olarak sunulmaktadır.
- Veriler, zaten filtrelenmiş bir popülasyondan (mevcut müşteriler, sonuna kadar katılanlar) gelmektedir.

## Nasıl korunulur

- Şunu sormak: “Aynı şeyi yapan ama başarılı olamayanlar ne oldu?”
- Ortak paydayı aramak: Başlangıçta kaç vaka vardı, bitişte kaç vaka kaldı?
- Zaten bir seçkiden geçmiş bir örneklem üzerinden çıkarılan sonuçlara karşı temkinli olmak.
