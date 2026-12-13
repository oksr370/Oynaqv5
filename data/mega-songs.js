// Sanatçı|tür|şarkılar. Yalnızca metaveri; ses önizlemeden alınır.
module.exports = `Tarkan|pop|Şımarık,Kuzu Kuzu,Hüp,Yolla,Dilli Düdük,Kedi Gibi
Sezen Aksu|pop|Gülümse,Firuze,Hadi Bakalım,Kaçak,Geri Dön,Belalım
Barış Manço|rock|Dönence,Domates Biber Patlıcan,Alla Beni Pulla Beni,Arkadaşım Eşek,Unutamadım,Hal Hal
MFÖ|rock|Ali Desidero,Peki Peki Anladık,Mazeretim Var Asabiyim Ben,Bu Sabah Yağmur Var İstanbul'da
maNga|rock|Dünyanın Sonuna Doğmuşum,Bir Kadın Çizeceksin,Cevapsız Sorular,We Could Be The Same
Teoman|rock|Paramparça,İstanbul'da Sonbahar,Rüzgar Gülü,Papatya,Gönülçelen
Athena|rock|Skalonga,Arsız Gönül,Holigan,Ben Böyleyim
Ceza|rap|Suspus,Holocaust,Fark Var,Neyim Var Ki
Sagopa Kajmer|rap|Galiba,Baytar,366. Gün,Ateşten Gömlek
Ezhel|rap|Geceler,Şehrimin Tadı,İmkansızım,AYA,Felaket
Edis|pop|Benim Ol,Dudak,Çok Çok,Martılar,Yalancı
Simge|pop|Miş Miş,Yankı,Öpücem,Aşkın Olayım,Üzülmedin mi
Sertab Erener|pop|Everyway That I Can,Rengarenk,Olsun,Zor Kadın
Mustafa Sandal|pop|Araba,Jest Oldu,Onun Arabası Var,İsyankar,Aya Benzer
Kenan Doğulu|pop|Tutamıyorum Zamanı,Çakkıdı,Shake It Up Şekerim,Yaparım Bilirsin
Yalın|pop|Zalim,Küçücüğüm,Ellerine Sağlık,Her Şey Sensin
Ajda Pekkan|pop|Bambaşka Biri,Petrol,Palavra Palavra,Yakar Geçerim
Müslüm Gürses|arabesk|Affet,Nilüfer,İtirazım Var,Sensiz Olmaz
Orhan Gencebay|arabesk|Batsın Bu Dünya,Bir Teselli Ver,Hatasız Kul Olmaz,Dil Yarası
İbrahim Tatlıses|arabesk|Mavi Mavi,Haydi Söyle,Tombul Tombul,Yalnızım
Queen|rock|Bohemian Rhapsody,Don't Stop Me Now,We Will Rock You,Another One Bites the Dust,Somebody to Love
The Beatles|rock|Hey Jude,Let It Be,Yesterday,Come Together,Help!
Linkin Park|rock|Numb,In the End,Faint,Crawling
ABBA|pop|Dancing Queen,Mamma Mia,Waterloo,Super Trouper,Gimme! Gimme! Gimme!
Michael Jackson|pop|Beat It,Thriller,Smooth Criminal,Bad
Adele|pop|Hello,Someone Like You,Rolling in the Deep,Skyfall
The Weeknd|pop|Blinding Lights,Starboy,Save Your Tears,The Hills`.split('\n').flatMap(line => {
  const [artist, genre, songs] = line.split('|');
  return songs.split(',').map(title => [title, artist, genre]);
});
