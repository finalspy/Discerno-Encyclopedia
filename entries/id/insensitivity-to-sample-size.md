---
slug: insensitivity-to-sample-size
lang: id
title: "Kurang peka terhadap ukuran sampel"
summary: "Hasil dinilai tanpa memperhitungkan jumlah kasus yang diamati, padahal sampel kecil cenderung memiliki variasi yang jauh lebih besar."
status: in-review
translated_from:
  lang: fr
  hash: "032678b5350c6f62"
  by: qwen3.8:27b
---
## Cara kerjanya

Dalam sebuah masalah yang dikemukakan oleh Tversky dan Kahneman (1974), ditanyakan rumah sakit mana, yang kecil atau yang besar, yang mencatat lebih banyak hari dengan proporsi kelahiran bayi laki-laki melebihi 60%. Banyak orang menjawab bahwa keduanya sama, padahal rumah sakit kecil justru menyimpang lebih jauh dari rata-rata.

## Mengapa ini bermasalah

Hasil yang mencolok sering kali berasal dari sampel kecil, justru karena sampel kecil cenderung menghasilkan lebih banyak nilai ekstrem.

## Cara mengenalinya

- Persentase diberikan tanpa jumlah kasus.
- Nilai ekstrem dalam peringkat berasal dari entitas-entitas kecil.

## Cara melindungi diri

- Selalu minta jumlah kasus dan margin of error.
- Waspada terhadap persentase yang mengesankan yang dihitung dari sampel kecil.
