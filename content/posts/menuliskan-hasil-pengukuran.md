+++
title = "Menuliskan Hasil Pengukuran: Ketidakpastian dan Angka Penting"
date = '2026-12-11T14:43:00+07:00'
draft = false
description = "Memahami ketidakpastian pengukuran, aturan penulisan angka penting, dan hubungan antara angka penting dengan presisi pengukuran."
tags = ["physics", "measurement", "error analysis", "experimental physics"]
math = true
toc = true
+++

Ketika membaca laporan praktikum, kita sering menjumpai hasil pengukuran yang dituliskan hingga enam atau bahkan delapan angka di belakang koma. Angka-angka tersebut biasanya disalin langsung dari hasil perhitungan kalkulator atau perangkat lunak pengolah data. Ketika diminta untuk membulatkannya, terkadang muncul pertanyaan yang cukup menarik: *bukankah semakin banyak angka yang kita tuliskan, semakin presisi hasil pengukuran yang kita sajikan?* Untuk menjawab pertanyaan tersebut, kita perlu memahami terlebih dahulu bagaimana suatu hasil pengukuran dinyatakan dan apa yang sebenarnya dimaksud dengan angka penting.

## Estimasi terbaik dan ketidakpastian

Hasil pengukuran suatu besaran sebaiknya dinyatakan dengan memberikan estimasi terbaik beserta rentang nilai yang diperkirakan memuat nilai sebenarnya dari besaran tersebut. Misalkan kita mengukur periode suatu bandul sebanyak empat kali dan memperoleh hasil sebagai berikut (dalam sekon).

$$
2{,}3,\quad 2{,}4,\quad 2{,}5,\quad 2{,}4.
$$

Dari keempat hasil pengukuran tersebut, kita dapat mengambil nilai rata-rata sebagai estimasi terbaik periode bandul. Sebagai perkiraan awal, kita juga dapat menganggap bahwa periode bandul kemungkinan berada di antara nilai pengukuran terkecil dan terbesar. Dengan demikian, kita memperoleh

$$
\begin{aligned}
\text{Estimasi terbaik}&=2{,}4\;\mathrm{s},\\
\text{Rentang perkiraan}&=2{,}3\;\mathrm{s}\text{ hingga }2{,}5\;\mathrm{s}.
\end{aligned}
$$

Karena estimasi terbaik berada tepat di tengah rentang tersebut, kedua informasi di atas dapat dituliskan secara lebih ringkas sebagai

$$
T=(2{,}4\pm0{,}1)\;\mathrm{s}.
$$

Bentuk penulisan seperti ini lazim digunakan untuk menyatakan hasil pengukuran. Secara umum, apabila ketidakpastian suatu besaran $x$ dinyatakan secara simetris terhadap estimasi terbaiknya, hasil pengukuran dapat dituliskan sebagai berikut.

{{< theorem title="Best Estimate ± Uncertainty" >}}

$$
\boxed{x=(x_{\mathrm{best}}\pm\delta x)\;\text{satuan}.}
$$

{{< /theorem >}}

Penulisan tersebut mengandung dua informasi. Pertama, estimasi terbaik dari besaran yang diukur adalah $x_{\mathrm{best}}$. Kedua, kita cukup yakin bahwa nilai besaran tersebut berada di antara $x_{\mathrm{best}}-\delta x$ dan $x_{\mathrm{best}}+\delta x$. Besaran $\delta x$ disebut ketidakpastian (*uncertainty*) atau, dalam istilah yang sering digunakan dalam praktikum fisika, ralat (*error*). Ketidakpastian dinyatakan sebagai bilangan positif sehingga $x_{\mathrm{best}}+\delta x$ merupakan batas atas rentang perkiraan, sedangkan $x_{\mathrm{best}}-\delta x$ merupakan batas bawahnya.

Namun, seberapa yakin kita bahwa nilai sebenarnya berada dalam rentang tersebut? Dalam pengukuran sederhana, seperti pengukuran tinggi sebuah pintu, kita mungkin dapat menentukan suatu rentang yang kita yakini memuat tinggi pintu tersebut. Dalam kebanyakan pengukuran ilmiah, hal ini tidak semudah itu. Untuk memperoleh tingkat keyakinan yang sangat tinggi, kita mungkin harus memilih $\delta x$ yang begitu besar sehingga hasil pengukurannya menjadi kurang berguna.

Dalam beberapa keadaan, kita dapat menentukan $\delta x$ sedemikian rupa sehingga rentang yang dihasilkan memiliki tingkat kepercayaan tertentu. Sebagai contoh, suatu jajak pendapat menunjukkan bahwa 60% responden mendukung seorang kandidat, dengan batas ralat sebesar 3 poin persentase pada tingkat kepercayaan 95%. Rentang yang dilaporkan adalah 57% hingga 63%. Apabila prosedur pengambilan sampel dan penentuan interval tersebut dilakukan berulang kali, sekitar 95% interval yang diperoleh diharapkan memuat nilai populasi yang sebenarnya.

Penentuan tingkat kepercayaan semacam ini memerlukan pemahaman mengenai statistik pengukuran. Untuk sementara, kita cukup memahami $\delta x$ sebagai ketidakpastian yang menentukan rentang nilai yang diperkirakan memuat nilai sebenarnya dari besaran yang diukur.
{{< marginnote >}}
Rentang hasil pengamatan pada contoh periode bandul di atas hanya digunakan sebagai perkiraan awal ketidakpastian. Analisis statistik terhadap pengukuran berulang dapat memberikan estimasi ketidakpastian yang berbeda.
{{< /marginnote >}}

**Latihan:**

1. Seorang mahasiswa mengukur panjang bandul dan memperoleh estimasi terbaik sebesar 110 mm, dengan rentang perkiraan 108 mm hingga 112 mm. Tuliskan hasil pengukuran tersebut dalam bentuk $x_{\mathrm{best}}\pm\delta x$.
2. Hasil pengukuran arus listrik dilaporkan sebagai $I=(3{,}05\pm0{,}03)\;\mathrm{A}$. Tentukan batas atas dan batas bawah rentang perkiraan nilai arus tersebut.

## Angka penting dalam hasil pengukuran

Setelah memperoleh estimasi terbaik dan ketidakpastian suatu besaran, persoalan berikutnya adalah menentukan berapa banyak digit yang perlu dituliskan pada kedua bilangan tersebut. Terdapat dua aturan dasar untuk keperluan ini. Kita mulai dari ketidakpastiannya karena ketidakpastian itu sendiri juga merupakan suatu estimasi.

### Pembulatan ketidakpastian

Misalkan dalam pengukuran percepatan gravitasi kita memperoleh hasil

$$
g=(9{,}82\pm0{,}02385)\;\mathrm{m/s^2}.
$$

Apakah ketidakpastian pengukuran tersebut benar-benar diketahui hingga empat angka penting? Dalam kebanyakan eksperimen, tentu tidak. Dalam eksperimen yang menuntut presisi tinggi, ketidakpastian terkadang dinyatakan dengan dua angka penting. Namun, untuk eksperimen di laboratorium fisika dasar, satu angka penting umumnya sudah cukup.

{{< theorem title="Rule for Stating Uncertainties" >}}
Ketidakpastian pengukuran hampir selalu dibulatkan menjadi satu angka penting.
{{< /theorem >}}

Dengan demikian, ketidakpastian pada contoh sebelumnya,

$$
\delta g=0{,}02385\;\mathrm{m/s^2},
$$

dapat dibulatkan menjadi

$$
\delta g=0{,}02\;\mathrm{m/s^2},
$$

sehingga hasil pengukurannya dituliskan sebagai

$$
\boxed{g=(9{,}82\pm0{,}02)\;\mathrm{m/s^2}.}
$$

Aturan ini juga mempermudah perhitungan ketidakpastian. Dalam banyak kasus, kita cukup memperkirakan hasil perhitungannya tanpa harus menggunakan kalkulator, karena pada akhirnya hanya satu atau dua angka penting yang akan dipertahankan.

Terdapat kelonggaran pada aturan tersebut apabila angka penting pertama ketidakpastian adalah 1. Sebagai contoh, misalkan suatu perhitungan menghasilkan

$$
\delta x=0{,}14.
$$

Apabila dibulatkan menjadi satu angka penting, ketidakpastian tersebut menjadi 0,1. Besarnya pengurangan akibat pembulatan adalah

$$
\frac{0{,}14-0{,}1}{0{,}14}\times100\%\approx29\%.
$$

Pengurangan sebesar ini tentu cukup besar untuk suatu pembulatan. Dalam kasus tersebut, mempertahankan dua angka penting, yaitu $\delta x=0{,}14$, mungkin lebih baik daripada melaporkan ketidakpastian yang hampir 30% lebih kecil daripada estimasi awalnya. Pertimbangan serupa mungkin juga berlaku apabila angka penting pertama ketidakpastian adalah 2.

Beberapa contoh diberikan pada tabel berikut.

| Ketidakpastian awal | Satu angka penting | Dua angka penting |
|---:|---:|---:|
| $0{,}01482$ | $0{,}01$ | $0{,}015$ |
| $0{,}12837$ | $0{,}1$ | $0{,}13$ |
| $1{,}7382$ | $2$ | $1{,}7$ |
| $0{,}23718$ | $0{,}2$ | $0{,}24$ |
| $23{,}718$ | $20$ | $24$ |

Perlu diperhatikan bahwa penggunaan dua angka penting apabila ketidakpastian diawali oleh angka 1 atau 2 merupakan kelonggaran, bukan keharusan. Satu angka penting tetap menjadi aturan umum.

### Pembulatan estimasi terbaik

Setelah menentukan ketidakpastian yang akan dilaporkan, kita dapat menentukan berapa banyak digit yang perlu dipertahankan pada estimasi terbaik. Misalkan suatu pengukuran kecepatan memberikan hasil

$$
v=(6051{,}78\pm30)\;\mathrm{m/s}.
$$

Ketidakpastian sebesar 30 m/s menunjukkan bahwa angka 5 pada posisi puluhan pun sudah tidak diketahui secara pasti. Nilai kecepatan yang diperkirakan masih dapat berada di sekitar 6022 m/s atau 6082 m/s. Jika digit pada posisi puluhan saja sudah mengandung ketidakpastian, apa arti digit-digit pada posisi satuan, persepuluhan, dan perseratusan? Digit 1, 7, dan 8 pada estimasi terbaik tersebut tidak perlu dipertahankan. Hasil pengukuran lebih baik dituliskan sebagai

$$
v=(6050\pm30)\;\mathrm{m/s}.
$$

Dari contoh tersebut, kita dapat merumuskan aturan kedua.

{{< theorem title="Rule for Stating Answers" >}}
Angka penting terakhir pada estimasi terbaik umumnya harus berada pada posisi desimal yang sama dengan angka penting terakhir ketidakpastiannya.
{{< /theorem >}}

Sebagai contoh, apabila suatu perhitungan menghasilkan nilai 92,81 dengan ketidakpastian sebesar 0,3, hasilnya dibulatkan menjadi

$$
92{,}8\pm0{,}3.
$$

Apabila ketidakpastiannya sebesar 3, estimasi terbaik dibulatkan hingga posisi satuan,

$$
93\pm3,
$$

dan apabila ketidakpastiannya sebesar 30, estimasi terbaik dibulatkan hingga posisi puluhan,

$$
90\pm30.
$$

| Estimasi terbaik | Ketidakpastian | Hasil akhir |
|---:|---:|---:|
| $92{,}81$ | $0{,}3$ | $92{,}8\pm0{,}3$ |
| $92{,}81$ | $3$ | $93\pm3$ |
| $92{,}81$ | $30$ | $90\pm30$ |

Ketiga contoh tersebut memiliki estimasi terbaik yang sama sebelum pembulatan, tetapi jumlah angka penting yang dipertahankan berbeda karena ketidakpastiannya berbeda. Jadi, kita tidak perlu menentukan jumlah angka penting estimasi terbaik sejak awal. Cukup bulatkan ketidakpastiannya terlebih dahulu, kemudian sesuaikan posisi digit terakhir estimasi terbaik dengan ketidakpastian tersebut.
{{< marginnote >}}
Terdapat sedikit kelonggaran pada aturan kedua. Apabila angka pertama ketidakpastian adalah 1, atau mungkin 2, mempertahankan satu digit tambahan pada estimasi terbaik terkadang masih dapat diterima. Sebagai contoh, penulisan $3{,}6\pm1$ dapat dipertahankan karena pembulatan menjadi $4\pm1$ mungkin membuang terlalu banyak informasi.
{{< /marginnote >}}

### Kapan pembulatan dilakukan?

Kedua aturan di atas berlaku ketika kita hendak melaporkan hasil pengukuran. Apabila suatu bilangan masih akan digunakan dalam perhitungan berikutnya, sebaiknya kita mempertahankan setidaknya satu angka penting tambahan untuk mengurangi galat akibat pembulatan. Setelah seluruh perhitungan selesai, barulah hasil akhirnya dibulatkan.

Kalkulator dan komputer dapat menyimpan jauh lebih banyak digit daripada yang diperlukan dalam kebanyakan eksperimen. Tidak ada salahnya menggunakan seluruh digit tersebut selama proses perhitungan. Yang perlu diperhatikan adalah jumlah digit yang ditampilkan ketika hasil akhirnya dilaporkan. Pembulatan yang dilakukan terlalu dini, terutama dalam perhitungan yang melibatkan banyak tahapan, dapat menyebabkan galat pembulatan (*round-off error*) yang sebenarnya dapat dihindari.

### Satuan dan notasi ilmiah

Karena estimasi terbaik dan ketidakpastian absolut memiliki dimensi dan satuan yang sama, penulisan hasil pengukuran akan lebih ringkas apabila satuannya diletakkan setelah keduanya. Hal yang sama berlaku untuk besaran yang sangat besar atau sangat kecil sehingga perlu dinyatakan dalam notasi ilmiah.

Sebagai contoh, hasil pengukuran muatan

$$
q=(1{,}61\pm0{,}05)\times10^{-19}\;\mathrm{C}
$$

lebih mudah dibaca daripada

$$
q=1{,}61\times10^{-19}\;\mathrm{C}\pm5\times10^{-21}\;\mathrm{C}.
$$

Pada bentuk pertama, faktor $10^{-19}$ dan satuan coulomb berlaku untuk estimasi terbaik maupun ketidakpastiannya.

Notasi ilmiah juga berguna untuk menghindari ambiguitas jumlah angka penting pada bilangan yang berakhiran nol. Bilangan 1200, misalnya, dapat memiliki dua, tiga, atau empat angka penting. Tanpa informasi tambahan, kita tidak dapat mengetahui berapa banyak angka nol yang sengaja dipertahankan sebagai angka penting.

| Penulisan | Jumlah angka penting |
|---:|:---:|
| $1{,}2\times10^3$ | 2 |
| $1{,}20\times10^3$ | 3 |
| $1{,}200\times10^3$ | 4 |

Secara matematis, ketiga bilangan tersebut memiliki nilai yang sama. Dalam konteks pengukuran, ketiganya menyampaikan informasi yang berbeda mengenai posisi angka penting terakhir.

**Latihan:** tuliskan kembali hasil pengukuran berikut dengan mengikuti kedua aturan pembulatan yang telah dibahas.

$$
\begin{aligned}
v&=(8{,}123456\pm0{,}0312)\;\mathrm{m/s},\\[4pt]
x&=3{,}1234\times10^4\;\mathrm{m}\pm2\;\mathrm{m},\\[4pt]
m&=5{,}6789\times10^{-7}\;\mathrm{kg}\pm3\times10^{-9}\;\mathrm{kg}.
\end{aligned}
$$

## Presisi perhitungan dan presisi pengukuran

Kita telah membahas mengapa tidak semua digit hasil pengukuran perlu dipertahankan. Persoalan ini menjadi lebih menarik ketika besaran yang ingin kita ketahui tidak diukur secara langsung, tetapi dihitung dari beberapa besaran lain. Misalkan kita ingin menentukan massa jenis suatu benda dan memperoleh hasil pengukuran massa dan volume sebagai berikut.

$$
m=(10{,}0\pm0{,}1)\;\mathrm{g},
\qquad
V=(3{,}0\pm0{,}1)\;\mathrm{cm^3}.
$$

Dengan memasukkan estimasi terbaik massa dan volume ke dalam persamaan massa jenis, kita memperoleh

$$
\rho_{\mathrm{best}}=\frac{m_{\mathrm{best}}}{V_{\mathrm{best}}}=\frac{10}{3}=3{,}333333333\ldots\;\mathrm{g/cm^3}.
$$

Secara matematis, kita dapat menghitung nilai $10/3$ hingga sebanyak mungkin digit yang kita inginkan. Namun, apakah dengan menghitungnya hingga seribu angka di belakang koma kita juga mengetahui massa jenis benda tersebut hingga seribu angka di belakang koma? Tentu perlu diingat bahwa massa dan volume yang digunakan dalam perhitungan tersebut bukanlah nilai yang diketahui secara eksak. Ketidakpastian keduanya akan merambat ke hasil perhitungan massa jenis.

Secara umum, apabila suatu besaran $q$ merupakan fungsi dari beberapa besaran terukur ${x_1, x_2, \dots, x_n}$, atau

$$
q=f(x_1,x_2,\ldots,x_n),
$$

dengan ketidakpastian masing-masing besaran bersifat independen, acak, dan cukup kecil sehingga aproksimasi orde pertama berlaku, ketidakpastian $q$ dapat ditentukan melalui persamaan umum perambatan ralat,

$$
\boxed{\delta q=\sqrt{\sum_{i=1}^{n}\left(\frac{\partial q}{\partial x_i}\delta x_i\right)^2}.}
$$

Seluruh turunan parsial dievaluasi pada estimasi terbaik masing-masing besaran. Untuk massa jenis $\rho=m/V$, persamaan tersebut menjadi

$$
\delta\rho=\sqrt{\left(\frac{\partial\rho}{\partial m}\delta m\right)^2+\left(\frac{\partial\rho}{\partial V}\delta V\right)^2}.
$$

Dengan turunan parsial

$$
\frac{\partial\rho}{\partial m}=\frac{1}{V},
\qquad
\frac{\partial\rho}{\partial V}=-\frac{m}{V^2},
$$

kita memperoleh

$$
\begin{aligned}
\delta\rho&=\sqrt{\left(\frac{\delta m}{V}\right)^2+\left(-\frac{m}{V^2}\delta V\right)^2}\\[4pt]
&=\sqrt{\left(\frac{0{,}1}{3}\right)^2+\left(\frac{10}{3^2}\times0{,}1\right)^2}\\[4pt]
&\approx0{,}1160034\;\mathrm{g/cm^3}.
\end{aligned}
$$

Apabila ketidakpastian dibulatkan menjadi satu angka penting, sesuai dengan aturan pertama, kemudian estimasi terbaik dibulatkan mengikuti aturan kedua, hasil pengukurannya adalah

$$
\rho=(3{,}3\pm0{,}1)\;\mathrm{g/cm^3}.
$$

Namun, karena angka penting pertama ketidakpastian adalah 1, kita dapat mempertahankan dua angka penting sehingga diperoleh

$$
\boxed{\rho=(3{,}33\pm0{,}12)\;\mathrm{g/cm^3}.}
$$

Kedua penulisan tersebut dapat diterima, meskipun penulisan dengan dua angka penting pada ketidakpastian memberikan perubahan yang lebih kecil akibat pembulatan.

Dari contoh ini, kita dapat melihat perbedaan antara menghitung nilai $10/3$ dan menentukan massa jenis suatu benda. Nilai $10/3$ dapat dihitung dengan presisi numerik yang sangat tinggi, sedangkan presisi pengukuran massa jenis tetap dibatasi oleh ketidakpastian pengukuran massa dan volumenya. Menambahkan angka di belakang koma pada hasil pembagian tidak akan memperkecil ketidakpastian tersebut.

## Ketidakpastian relatif

Sejauh ini, kita menggunakan ketidakpastian $\delta x$ untuk menentukan berapa banyak digit yang perlu dipertahankan pada estimasi terbaik $x_{\mathrm{best}}$. Ketidakpastian ini juga memberikan gambaran mengenai presisi pengukuran, tetapi besar $\delta x$ saja belum cukup untuk menilai presisi suatu pengukuran tanpa memperhatikan besaran yang diukur.

Ketidakpastian sebesar satu inci dalam pengukuran jarak satu mil menunjukkan pengukuran yang sangat presisi. Sebaliknya, ketidakpastian sebesar satu inci dalam pengukuran panjang tiga inci menunjukkan pengukuran yang cukup kasar. Meskipun ketidakpastian absolutnya sama, jelas bahwa presisi kedua pengukuran tersebut berbeda apabila dibandingkan dengan skala besaran yang diukur. Untuk menyatakan perbandingan ini, kita mendefinisikan ketidakpastian relatif (*fractional uncertainty* atau *relative uncertainty*).

{{< theorem title="Fractional Uncertainty" >}}

$$
\boxed{u_r=\frac{\delta x}{\lvert x_{\mathrm{best}}\rvert}.}
$$

{{< /theorem >}}

Tanda nilai mutlak digunakan agar ketidakpastian relatif tetap bernilai positif, baik ketika estimasi terbaiknya positif maupun negatif. Untuk besaran yang bernilai positif, tanda nilai mutlak tersebut dapat dihilangkan. Ketidakpastian relatif tidak terdefinisi apabila $x_{\mathrm{best}}=0$. Adapun ketidakpastian $\delta x$ terkadang disebut ketidakpastian absolut (*absolute uncertainty*) untuk membedakannya dari ketidakpastian relatif.

Dalam kebanyakan pengukuran yang dilakukan secara cermat, ketidakpastian $\delta x$ jauh lebih kecil daripada magnitudo estimasi terbaiknya. Karena ketidakpastian relatif biasanya berupa bilangan kecil, sering kali lebih praktis untuk menyatakannya dalam persen.

$$
\boxed{u_{\%}=\frac{\delta x}{\lvert x_{\mathrm{best}}\rvert}\times100\%.}
$$

Sebagai contoh, suatu pengukuran panjang memberikan hasil

$$
L=(50\pm1)\;\mathrm{cm}.
$$

Ketidakpastian relatifnya adalah

$$
\frac{\delta L}{\lvert L_{\mathrm{best}}\rvert}=\frac{1\;\mathrm{cm}}{50\;\mathrm{cm}}=0{,}02,
$$

atau sebesar 2% apabila dinyatakan dalam persen. Hasil pengukuran tersebut juga dapat dituliskan sebagai

$$
L=50\;\mathrm{cm}\pm2\%.
$$

Perhatikan bahwa ketidakpastian absolut $\delta L$ memiliki satuan yang sama dengan panjang yang diukur, sedangkan ketidakpastian relatif merupakan besaran tak berdimensi. Persentase ketidakpastian tidak memiliki satuan seperti meter, sekon, atau kilogram.

Ketidakpastian relatif memberikan gambaran kasar mengenai presisi suatu pengukuran tanpa bergantung langsung pada besar besaran yang diukur. Ketidakpastian relatif sekitar 10% biasanya dijumpai pada pengukuran yang cukup kasar. Pengukuran panjang 10 inci, misalnya, mungkin memiliki ketidakpastian sebesar 1 inci, sedangkan pengukuran jarak 10 mil mungkin memiliki ketidakpastian sebesar 1 mil. Keduanya memiliki ketidakpastian relatif yang sama.

Ketidakpastian relatif sebesar 1% atau 2% menunjukkan pengukuran yang cukup cermat. Dalam banyak eksperimen di laboratorium fisika dasar, hasil seperti ini sudah tergolong baik. Ketidakpastian yang jauh lebih kecil daripada 1% sering kali lebih sulit dicapai, tetapi tentu saja hal ini bergantung pada besaran yang diukur, instrumen yang digunakan, dan metode pengukurannya.

Sebagai contoh, menggunakan pita ukur yang baik, kita dapat mengukur jarak 10 kaki dengan ketidakpastian sebesar sepersepuluh inci, atau sekitar 0,1%. Demikian pula, menggunakan alat pengukur waktu yang baik, kita dapat mengukur selang waktu satu jam dengan ketidakpastian kurang dari satu sekon, atau sekitar 0,03%. Sebaliknya, untuk besaran yang sangat sulit diukur, memperoleh ketidakpastian relatif sebesar 10% saja mungkin sudah merupakan pencapaian yang sangat baik.

Oleh karena itu, ketidakpastian relatif yang besar tidak serta-merta membuat suatu hasil pengukuran tidak berguna. Banyak pengukuran penting dalam sejarah fisika memiliki ketidakpastian sebesar 10% atau lebih. Kita juga tetap dapat mempelajari banyak hal melalui eksperimen di laboratorium fisika dasar meskipun peralatan yang tersedia hanya memungkinkan pengukuran dengan ketidakpastian beberapa persen.
{{< marginnote >}}
Ketidakpastian relatif perlu dibedakan dari persentase penyimpangan terhadap nilai acuan. Ketidakpastian relatif dihitung dari ketidakpastian pengukuran, sedangkan persentase penyimpangan dihitung dari selisih antara estimasi terbaik dan nilai acuan. Pengukuran dengan ketidakpastian relatif yang kecil belum tentu memberikan hasil yang akurat.
{{< /marginnote >}}

**Latihan:**

1. Suatu kereta memiliki kecepatan $v=(55\pm2)\;\mathrm{cm/s}$. Tentukan ketidakpastian relatif dan persentase ketidakpastiannya.
2. Suatu kereta memiliki kecepatan $u=(-20\pm2)\;\mathrm{cm/s}$. Tentukan ketidakpastian relatif dan persentase ketidakpastiannya.
3. Energi kinetik suatu kereta dilaporkan sebagai $K=4{,}58\;\mathrm{J}\pm2\%$. Tuliskan hasil tersebut menggunakan ketidakpastian absolut.

## Hubungan antara angka penting dan ketidakpastian relatif

Dalam pembahasan sebelumnya, kita menentukan jumlah angka penting pada estimasi terbaik dengan menyesuaikan posisi digit terakhirnya terhadap ketidakpastian absolut yang telah dibulatkan. Sekarang, kita akan melihat persoalan tersebut dari arah sebaliknya. Apabila seseorang hanya melaporkan suatu hasil pengukuran tanpa menyertakan ketidakpastiannya, dapatkah kita memperkirakan ketidakpastian pengukuran tersebut dari jumlah angka penting yang dilaporkan?

Untuk menjawabnya, kita perlu memahami bahwa pengertian angka penting dalam matematika tidak sepenuhnya sama dengan pengertiannya dalam pengukuran.

### Makna angka penting dalam matematika dan pengukuran

Dalam matematika, apabila suatu bilangan $x$ dibulatkan menjadi 21 dengan dua angka penting, kita mengetahui bahwa nilai sebelum pembulatan lebih dekat ke 21 daripada ke 20 atau 22, (terlepas dari aturan pembulatan untuk nilai tepat 20,5 dan 21,5). Dengan demikian, nilai tersebut berada dalam rentang

$$
20{,}5\leq x\leq21{,}5,
$$

atau dapat dinyatakan sebagai

$$
x=21\pm0{,}5.
$$

Dalam eksperimen, persoalannya sedikit berbeda. Sebagian besar bilangan yang kita gunakan berasal dari pembacaan alat ukur atau hasil perhitungan berdasarkan pembacaan alat ukur. Apabila sebuah alat ukur digital menampilkan angka 21, ketidakpastian pembacaannya mungkin sebesar 0,5,

$$
21\pm0{,}5,
$$

tetapi mungkin juga sebesar 1,

$$
21\pm1,
$$

atau bahkan sebesar 5,

$$
21\pm5.
$$

Besarnya ketidakpastian bergantung pada karakteristik alat ukur tersebut. Untuk mengetahuinya, kita mungkin perlu memeriksa spesifikasi atau buku petunjuk alat. Dua angka penting yang ditampilkan pada layar alat ukur tidak cukup untuk mengetahui ketidakpastian pembacaannya secara pasti.

Meskipun demikian, untuk memperoleh gambaran kasar mengenai ketidakpastian suatu bilangan yang dinyatakan dengan sejumlah angka penting, kita dapat menggunakan sebuah konvensi: bilangan 21 dengan dua angka penting dianggap memiliki ketidakpastian sekitar 1. Secara lebih umum, suatu bilangan dengan $N$ angka penting dianggap memiliki ketidakpastian sekitar satu satuan pada posisi angka penting ke-$N$.

| Bilangan | Jumlah angka penting | Perkiraan ketidakpastian |
|---:|:---:|---:|
| $21$ | 2 | $1$ |
| $21{,}0$ | 3 | $0{,}1$ |
| $21{,}00$ | 4 | $0{,}01$ |
| $21{,}000$ | 5 | $0{,}001$ |

Dengan konvensi tersebut, semakin banyak angka penting yang dimiliki suatu hasil pengukuran, semakin kecil pula ketidakpastian yang tersirat dalam penulisannya. Namun, perlu diingat bahwa ketidakpastian pada tabel tersebut hanya merupakan perkiraan berdasarkan jumlah angka penting, bukan ketidakpastian yang benar-benar diperoleh melalui pengukuran.

### Memperkirakan ketidakpastian relatif dari angka penting

Perhatikan dua bilangan berikut.

$$
x=21,\qquad y=0{,}21.
$$

Keduanya memiliki dua angka penting. Berdasarkan konvensi sebelumnya, kedua bilangan tersebut dapat ditafsirkan sebagai

$$
x=21\pm1,\qquad y=0{,}21\pm0{,}01.
$$

Ketidakpastian absolut keduanya berbeda. Akan tetapi, jika kita menghitung ketidakpastian relatifnya, diperoleh

$$
\frac{\delta x}{x}=\frac{\delta y}{y}=\frac{1}{21}=\frac{0{,}01}{0{,}21}\approx0{,}05,
$$

atau sekitar 5%. Hal yang sama berlaku untuk bilangan 210, 2,1, 0,0021, dan seterusnya, apabila masing-masing dinyatakan dengan dua angka penting. Pergeseran posisi desimal mengubah ketidakpastian absolut, tetapi tidak mengubah ketidakpastian relatifnya.

Dengan cara yang sama, apabila bilangan tersebut dinyatakan dengan tiga angka penting, misalnya 21,0, kita dapat memperkirakan ketidakpastian relatifnya sebesar

$$
\frac{0{,}1}{21{,}0}\times100\%\approx0{,}5\%.
$$

Dari contoh-contoh ini, kita mungkin menduga bahwa dua angka penting selalu berkaitan dengan ketidakpastian relatif sebesar 5%, sedangkan tiga angka penting selalu berkaitan dengan ketidakpastian relatif sebesar 0,5%. Hubungan tersebut ternyata tidak sesederhana itu.

Sebagai contoh, perhatikan bilangan 10 yang dinyatakan dengan dua angka penting. Dengan konvensi yang sama, bilangan tersebut ditafsirkan sebagai

$$
10\pm1,
$$

sehingga ketidakpastian relatifnya adalah

$$
\frac{1}{10}\times100\%=10\%.
$$

Di sisi lain, bilangan 99 juga memiliki dua angka penting. Ketidakpastian yang diperkirakan dari bilangan tersebut juga sebesar 1,

$$
99\pm1,
$$

tetapi ketidakpastian relatifnya hanya sebesar

$$
\frac{1}{99}\times100\%\approx1\%.
$$

Dengan demikian, dua bilangan yang sama-sama memiliki dua angka penting dapat memiliki perkiraan ketidakpastian relatif yang berbeda hingga hampir sepuluh kali lipat. Perbedaannya bergantung pada nilai bilangan tersebut, khususnya angka penting pertamanya. Jadi, untuk dua angka penting, kita hanya dapat mengatakan bahwa ketidakpastian relatifnya diperkirakan berada antara 1% dan 10%, dengan 5% sebagai perkiraan kasar.

Hubungan serupa berlaku untuk jumlah angka penting lainnya.

| Jumlah angka penting | Kisaran ketidakpastian relatif | Perkiraan kasar |
|:---:|---:|---:|
| 1 | 10–100% | 50% |
| 2 | 1–10% | 5% |
| 3 | 0,1–1% | 0,5% |

*Diadaptasi dari Tabel 2.4 pada referensi.*

Kita dapat menurunkan hubungan tersebut untuk sembarang jumlah angka penting. Misalkan magnitudo suatu bilangan bukan nol dengan $N$ angka penting dinyatakan dalam notasi ilmiah,

$$
\lvert x\rvert=a\times10^k,\qquad1\leq a\lt10,
$$

dengan $k$ merupakan bilangan bulat.

Angka penting pertama berada pada posisi $10^k$, angka penting kedua pada posisi $10^{k-1}$, dan seterusnya hingga angka penting ke-$N$ yang berada pada posisi

$$
10^{k-N+1}.
$$

Apabila kita menggunakan konvensi bahwa ketidakpastian suatu bilangan adalah sebesar satu satuan pada posisi angka penting terakhirnya, diperoleh

$$
\delta x=10^{k-N+1}.
$$

Ketidakpastian relatifnya kemudian diberikan oleh

$$
\begin{aligned}
u_r=\frac{\delta x}{\lvert x\rvert}
=\frac{10^{k-N+1}}{a\times10^k}
=\frac{10^{1-N}}{a}.
\end{aligned}
$$

Karena $1\leq a\lt10$, maka

$$
\frac{1}{10}\lt\frac{1}{a}\leq1,
$$

sehingga

$$
10^{-N}\lt u_r\leq10^{1-N}.
$$

Apabila dinyatakan dalam persen, diperoleh

$$
\boxed{10^{2-N}\%\lt u_{\%}\leq10^{3-N}\%.}
$$

Persamaan ini menunjukkan mengapa penambahan satu angka penting berkaitan dengan pengurangan perkiraan ketidakpastian relatif sebesar satu orde magnitudo. Berdasarkan hubungan tersebut, tabel sebelumnya dapat diperluas untuk jumlah angka penting yang lebih besar.

| Jumlah angka penting | Kisaran ketidakpastian relatif | Perkiraan kasar |
|:---:|---:|---:|
| 1 | 10–100% | 50% |
| 2 | 1–10% | 5% |
| 3 | 0,1–1% | 0,5% |
| 4 | 0,01–0,1% | 0,05% |
| 5 | 0,001–0,01% | 0,005% |
| 6 | 0,0001–0,001% | 0,0005% |

Meskipun hubungan di atas diturunkan secara matematis, penggunaannya dalam pengukuran tetap bersifat pendekatan. Hal ini karena sejak awal kita mengasumsikan bahwa ketidakpastian suatu bilangan adalah sebesar satu satuan pada posisi angka penting terakhirnya. Ketidakpastian yang sebenarnya dapat lebih besar atau lebih kecil daripada nilai tersebut.

### Tabel di atas BUKAN aturan pembulatan!

Perlu dibedakan antara menentukan jumlah angka penting berdasarkan ketidakpastian yang telah diketahui dan memperkirakan ketidakpastian berdasarkan jumlah angka penting yang dilaporkan. Kedua aturan pembulatan pada bagian sebelumnya digunakan untuk keperluan pertama, sedangkan tabel hubungan angka penting dan ketidakpastian relatif digunakan untuk keperluan kedua.

Misalkan seseorang melaporkan hasil pengukuran sebagai 21,0 tanpa menyertakan ketidakpastiannya. Karena bilangan tersebut memiliki tiga angka penting, kita dapat memperkirakan ketidakpastiannya sebesar 0,1, atau sekitar 0,5% secara relatif. Akan tetapi, apabila hasil pengukuran yang sebenarnya dilaporkan adalah

$$
x=21{,}0\pm0{,}4,
$$

ketidakpastian relatifnya dapat langsung dihitung,

$$
u_{\%}=\frac{0{,}4}{21{,}0}\times100\%\approx1{,}9\%.
$$

Meskipun estimasi terbaiknya memiliki tiga angka penting, ketidakpastian relatifnya berada di luar kisaran 0,1–1% pada tabel. Apakah penulisan hasil pengukuran tersebut salah? Tidak. Estimasi terbaik dan ketidakpastiannya sudah mengikuti kedua aturan pembulatan. Perbedaannya muncul karena ketidakpastian pada contoh ini adalah empat satuan pada posisi angka penting terakhir, bukan satu satuan sebagaimana yang diasumsikan dalam penyusunan tabel.

Kekeliruan yang lebih jelas dapat terjadi apabila tabel tersebut digunakan secara terbalik sebagai aturan pembulatan. Misalkan dari suatu analisis data diperoleh

$$
x_{\mathrm{best}}=1{,}2346,\qquad\delta x=0{,}024692.
$$

Ketidakpastian relatifnya adalah

$$
u_{\%}=\frac{0{,}024692}{1{,}2346}\times100\%=2\%.
$$

Berdasarkan tabel, ketidakpastian relatif sebesar 2% berkaitan dengan sekitar dua angka penting. Jika kita menggunakan tabel tersebut sebagai aturan pembulatan, estimasi terbaik akan dibulatkan menjadi

$$
x_{\mathrm{best}}=1{,}2.
$$

Apabila ketidakpastian kemudian dibulatkan hingga posisi desimal yang sama dengan estimasi terbaik, yaitu posisi persepuluhan, diperoleh

$$
\delta x=0{,}0,
$$

sehingga hasil pengukurannya menjadi

$$
\boxed{x=1{,}2\pm0{,}0.}
$$

Tentu saja, penulisan ini tidak dapat diterima. Ketidakpastian yang semula sebesar 0,024692 menjadi nol hanya karena pembulatan, padahal kita sama sekali tidak melakukan perbaikan terhadap pengukuran tersebut.

Sebaliknya, apabila kita menggunakan kedua aturan pembulatan yang telah dibahas, kita mulai dengan membulatkan ketidakpastiannya,

$$
\delta x=0{,}024692\longrightarrow0{,}02,
$$

kemudian membulatkan estimasi terbaik mengikuti posisi angka penting terakhir ketidakpastian,

$$
x_{\mathrm{best}}=1{,}2346\longrightarrow1{,}23.
$$

Hasil pengukuran yang diperoleh adalah

$$
\boxed{x=1{,}23\pm0{,}02.}
$$

Dalam contoh ini, estimasi terbaik memiliki tiga angka penting meskipun ketidakpastian relatif sebelum pembulatan adalah 2%. Contoh tersebut memperlihatkan bahwa persentase ketidakpastian tidak dapat digunakan untuk menetapkan jumlah angka penting secara mutlak.

Dengan demikian, hubungan antara angka penting dan ketidakpastian relatif berguna terutama ketika ketidakpastian tidak dinyatakan secara eksplisit. Dari jumlah angka penting yang dilaporkan, kita dapat memperkirakan seberapa presisi pengukuran tersebut. Namun, apabila ketidakpastian absolut sudah diketahui, kita tidak perlu lagi memperkirakannya dari jumlah angka penting. Gunakan ketidakpastian tersebut sebagai dasar pembulatan estimasi terbaik.

## Contoh penulisan hasil pengukuran

Sebagai rangkuman penerapan kedua aturan pembulatan, berikut diberikan beberapa contoh hasil pengukuran sebelum dan sesudah pembulatan. Satuan tidak disertakan agar kita dapat lebih mudah memperhatikan perubahan angka pentingnya.

| Estimasi terbaik | Ketidakpastian awal | Hasil akhir |
|---:|---:|---:|
| $9{,}812536$ | $0{,}037821$ | $9{,}81\pm0{,}04$ |
| $3{,}141592$ | $0{,}005382$ | $3{,}142\pm0{,}005$ |
| $27{,}83621$ | $0{,}14821$ | $27{,}84\pm0{,}15$ |
| $0{,}0028371$ | $0{,}0000367$ | $0{,}00284\pm0{,}00004$ |
| $12{,}98371$ | $0{,}58371$ | $13{,}0\pm0{,}6$ |
| $56{,}37281$ | $2{,}31821$ | $56{,}4\pm2{,}3$ |
| $325{,}7831$ | $8{,}37281$ | $326\pm8$ |
| $8372{,}183$ | $372{,}183$ | $(8{,}4\pm0{,}4)\times10^3$ |
| $55555{,}5$ | $683{,}7$ | $(5{,}56\pm0{,}07)\times10^4$ |
| $-3{,}82713$ | $0{,}18371$ | $-3{,}83\pm0{,}18$ |
| $0{,}03281$ | $0{,}05821$ | $0{,}03\pm0{,}06$ |

Pada beberapa contoh, dua angka penting dipertahankan pada ketidakpastian dengan memanfaatkan kelonggaran pada aturan pertama. Penggunaan satu angka penting pada ketidakpastian tersebut juga dapat diterima dengan menyesuaikan pembulatan estimasi terbaiknya.

Perhatikan pula penulisan $13{,}0\pm0{,}6$. Meskipun secara matematis 13,0 sama dengan 13, angka nol di belakang koma tetap perlu dituliskan karena menunjukkan bahwa angka penting terakhir estimasi terbaik berada pada posisi persepuluhan. Adapun pada contoh terakhir, ketidakpastian lebih besar daripada estimasi terbaiknya. Hal ini tidak menjadi alasan untuk mengurangi ketidakpastian atau memaksakan sejumlah angka penting tertentu pada estimasi terbaik. Ketidakpastian yang besar tetap merupakan bagian dari hasil pengukuran yang perlu dilaporkan.

Kembali pada pertanyaan di awal tulisan, apakah semakin banyak angka yang kita tuliskan membuat hasil pengukuran semakin presisi? Banyaknya digit yang digunakan selama perhitungan memang dapat membantu mengurangi galat pembulatan. Namun, banyaknya digit yang layak dituliskan pada hasil akhir tetap ditentukan oleh ketidakpastian pengukuran. Jika kita ingin memperoleh lebih banyak angka penting, kita perlu memperkecil ketidakpastian melalui perbaikan instrumen atau metode pengukuran, bukan sekadar menambahkan digit pada hasil perhitungannya.

## Kontraargumen terhadap aturan angka penting yang keliru

Dalam praktikum fisika, terdapat beberapa aturan penulisan hasil pengukuran yang sering digunakan tanpa penjelasan mengenai dasar atau batas keberlakuannya. Kita dapat menguji aturan-aturan tersebut secara matematis tanpa harus bergantung pada suatu referensi. Apabila suatu aturan diklaim berlaku secara umum, cukup diberikan satu kontracontoh (*counterexample*) untuk menunjukkan bahwa aturan tersebut tidak selalu berlaku.

### Aturan 1: Jumlah angka penting ditentukan berdasarkan persentase ralat

Salah satu aturan yang sering digunakan dalam praktikum adalah menentukan jumlah angka penting (AP) berdasarkan persentase ralat relatif (RR) sebagai berikut.

| Ralat relatif | Jumlah angka penting |
|---:|:---:|
| $\mathrm{RR}\lt1\%$ | 4 |
| $1\%\leq\mathrm{RR}\lt10\%$ | 3 |
| $10\%\leq\mathrm{RR}\lt100\%$ | 2 |

Setelah estimasi terbaik dibulatkan sesuai dengan jumlah angka penting tersebut, ketidakpastian absolut dibulatkan hingga posisi desimal yang sama.

Sekilas, aturan ini terlihat masuk akal karena semakin kecil ketidakpastian relatif, semakin banyak angka penting yang dipertahankan. Namun, apakah aturan tersebut berlaku untuk semua hasil pengukuran?

Misalkan dari suatu analisis data diperoleh

$$
x_{\mathrm{best}}=1{,}234567,\qquad\delta x=0{,}0001234567.
$$

Persentase ralat relatifnya adalah

$$
\mathrm{RR}=\frac{0{,}0001234567}{1{,}234567}\times100\%=0{,}01\%.
$$

Karena $\mathrm{RR}\lt1\%$, menurut aturan tersebut estimasi terbaik harus dibulatkan menjadi empat angka penting,

$$
x_{\mathrm{best}}\longrightarrow1{,}235.
$$

Ketidakpastian absolut kemudian dibulatkan hingga tiga angka di belakang koma agar sesuai dengan estimasi terbaiknya,

$$
\delta x\longrightarrow0{,}000.
$$

Hasil pengukuran yang diperoleh adalah

$$
\boxed{x=1{,}235\pm0{,}000.}
$$

Ketidakpastian yang semula tidak nol menjadi nol hanya karena pembulatan, padahal tidak ada perubahan apa pun pada eksperimen yang dilakukan. Bahkan, perubahan estimasi terbaik akibat pembulatan adalah

$$
\lvert1{,}235-1{,}234567\rvert=0{,}000433,
$$

yang lebih besar daripada ketidakpastian awal pengukuran itu sendiri. Dengan demikian, estimasi terbaik yang telah dibulatkan justru berada di luar rentang ketidakpastian awalnya.

Sebaliknya, apabila pembulatan dimulai dari ketidakpastian absolut, diperoleh

$$
\delta x\longrightarrow0{,}0001,
$$

kemudian estimasi terbaik dibulatkan mengikuti posisi digit terakhir ketidakpastiannya, sehingga

$$
\boxed{x=1{,}2346\pm0{,}0001.}
$$

Kontracontoh ini menunjukkan bahwa aturan penentuan angka penting berdasarkan batas persentase tersebut tidak berlaku secara umum.

#### Pembuktian secara umum

Kegagalan aturan tersebut bukan hanya terjadi pada contoh numerik di atas. Kita dapat menunjukkan secara matematis kondisi ketika aturan semacam ini menghasilkan ketidakpastian nol.

Misalkan magnitudo estimasi terbaik suatu besaran dinyatakan dalam notasi ilmiah,

$$
\lvert x_{\mathrm{best}}\rvert=a\times10^k,\qquad1\leq a\lt10.
$$

Jika kita menetapkan bahwa estimasi terbaik harus memiliki $N$ angka penting, posisi angka penting terakhirnya adalah

$$
h=10^{k-N+1}.
$$

Besaran $h$ merupakan selang terkecil antara dua bilangan berurutan pada skala pembulatan tersebut. Sebagai contoh, apabila $h=0{,}001$, bilangan dibulatkan ke kelipatan 0,001 terdekat.

Dengan aturan pembulatan ke nilai terdekat, setiap ketidakpastian yang memenuhi

$$
0\lt\delta x\lt\frac{h}{2}
$$

akan dibulatkan menjadi nol. Substitusi nilai $h$ memberikan

$$
0\lt\delta x\lt\frac{1}{2}10^{k-N+1}.
$$

Jika kedua ruas dibagi dengan magnitudo estimasi terbaik, diperoleh

$$
\frac{\delta x}{\lvert x_{\mathrm{best}}\rvert}\lt\frac{10^{k-N+1}}{2a\times10^k}=\frac{10^{1-N}}{2a}.
$$

Dengan menyatakannya dalam persen, kita memperoleh kondisi

$$
\boxed{0\lt\mathrm{RR}\lt\frac{50}{a}10^{1-N}\%.}
$$

Artinya, apabila jumlah angka penting $N$ ditetapkan terlebih dahulu, kemudian ketidakpastian dibulatkan mengikuti posisi angka penting terakhir estimasi terbaik, seluruh ketidakpastian yang memenuhi kondisi tersebut akan dibulatkan menjadi nol.

Untuk aturan empat angka penting, yaitu $N=4$, kondisi tersebut menjadi

$$
\boxed{0\lt\mathrm{RR}\lt\frac{0{,}05}{a}\%.}
$$

Karena $1\leq a\lt10$, selalu terdapat nilai ralat relatif di bawah 1% yang menyebabkan aturan empat angka penting tersebut gagal.

{{< theorem title="Keterbatasan aturan jumlah angka penting tetap" >}}
Menetapkan jumlah angka penting estimasi terbaik terlebih dahulu, kemudian membulatkan ketidakpastian mengikuti posisi digit terakhirnya, dapat menyebabkan ketidakpastian yang tidak nol dibulatkan menjadi nol. Oleh karena itu, aturan tersebut tidak dapat diberlakukan secara umum.
{{< /theorem >}}

### Aturan 2: Ralat relatif yang sama menghasilkan jumlah angka penting yang sama

Misalkan terdapat dua hasil pengukuran dengan estimasi terbaik

$$
x_{\mathrm{best}}=1{,}2346,\qquad y_{\mathrm{best}}=5{,}4321,
$$

yang masing-masing memiliki ralat relatif sebesar 2%. Ketidakpastian absolut keduanya adalah

$$
\begin{aligned}
\delta x&=0{,}02(1{,}2346)=0{,}024692,\\
\delta y&=0{,}02(5{,}4321)=0{,}108642.
\end{aligned}
$$

Apabila kedua ketidakpastian dibulatkan menjadi satu angka penting, kemudian estimasi terbaiknya disesuaikan, diperoleh

$$
\boxed{x=1{,}23\pm0{,}02,}
$$

dan

$$
\boxed{y=5{,}4\pm0{,}1.}
$$

Estimasi terbaik pertama memiliki tiga angka penting, sedangkan estimasi terbaik kedua memiliki dua angka penting. Keduanya memiliki ralat relatif awal yang sama.

Perbedaan tersebut muncul karena ketidakpastian absolut kedua pengukuran berada pada posisi desimal yang berbeda. Jumlah angka penting yang dipertahankan juga dapat berubah apabila kita menggunakan kelonggaran untuk mempertahankan dua angka penting pada ketidakpastian.

Dengan demikian, ralat relatif saja tidak cukup untuk menentukan secara pasti jumlah angka penting yang harus dipertahankan. Hubungan antara angka penting dan ralat relatif yang telah diturunkan sebelumnya merupakan hubungan pendekatan, bukan aturan pembulatan.

### Aturan 3: Estimasi terbaik dan ketidakpastian harus memiliki jumlah angka penting yang sama

Misalkan suatu pengukuran percepatan gravitasi memberikan hasil

$$
g_{\mathrm{best}}=9{,}812536\;\mathrm{m/s^2},\qquad\delta g=0{,}037821\;\mathrm{m/s^2}.
$$

Ketidakpastian dapat dibulatkan menjadi satu angka penting,

$$
\delta g=0{,}04\;\mathrm{m/s^2}.
$$

Jika estimasi terbaik juga diwajibkan memiliki satu angka penting, hasilnya menjadi

$$
g_{\mathrm{best}}=10\;\mathrm{m/s^2},
$$

sehingga diperoleh

$$
g=(10\pm0{,}04)\;\mathrm{m/s^2}.
$$

Perubahan estimasi terbaik akibat pembulatan adalah

$$
\lvert10-9{,}812536\rvert=0{,}187464\;\mathrm{m/s^2}.
$$

Perubahan tersebut hampir lima kali ketidakpastian awal pengukuran. Pembulatan yang dilakukan justru menghasilkan penyimpangan yang jauh lebih besar daripada ketidakpastian yang hendak dilaporkan.

Hasil yang lebih tepat adalah

$$
\boxed{g=(9{,}81\pm0{,}04)\;\mathrm{m/s^2}.}
$$

Estimasi terbaik memiliki tiga angka penting, sedangkan ketidakpastiannya memiliki satu angka penting. Yang perlu disamakan bukan jumlah angka penting kedua bilangan tersebut, melainkan posisi angka penting terakhirnya.

### Aturan 4: Semakin banyak angka di belakang koma, semakin presisi pengukurannya

Untuk menguji pernyataan ini, cukup kita perhatikan apa yang terjadi ketika satuan suatu hasil pengukuran diubah.

Misalkan hasil pengukuran panjang adalah

$$
L=(1{,}23\pm0{,}01)\;\mathrm{m}.
$$

Hasil tersebut dapat dinyatakan dalam beberapa satuan yang berbeda.

| Satuan | Hasil pengukuran | Digit di belakang koma pada estimasi terbaik |
|---|---:|:---:|
| Meter | $1{,}23\pm0{,}01$ | 2 |
| Desimeter | $12{,}3\pm0{,}1$ | 1 |
| Sentimeter | $123\pm1$ | 0 |
| Kilometer | $0{,}00123\pm0{,}00001$ | 5 |

Keempat penulisan tersebut menyatakan hasil pengukuran yang sama. Jumlah digit di belakang koma berubah, tetapi tidak ada perubahan pada presisi pengukurannya. Bahkan, jumlah angka penting estimasi terbaik pada keempat penulisan tersebut tetap sama, yaitu tiga.

Ketidakpastian relatifnya juga tidak berubah. Jika suatu perubahan satuan dinyatakan dengan faktor konversi positif $c$, maka

$$
x'=cx,\qquad\delta x'=c\,\delta x.
$$

Dengan demikian,

$$
\frac{\delta x'}{\lvert x'\rvert}=\frac{c\,\delta x}{c\lvert x\rvert}=\frac{\delta x}{\lvert x\rvert}.
$$

Oleh karena itu, jumlah digit di belakang koma tidak dapat digunakan sebagai ukuran presisi pengukuran. Jumlah tersebut bergantung pada satuan yang digunakan, sedangkan ketidakpastian relatif tidak berubah akibat konversi satuan yang bersifat perkalian.

## Implikasi terhadap penulisan hasil pengukuran

Kontracontoh di atas tidak berarti bahwa setiap hasil yang diperoleh menggunakan aturan-aturan tersebut pasti salah. Dalam beberapa kasus, hasilnya mungkin sama dengan hasil yang diperoleh melalui aturan pembulatan ketidakpastian. Namun, kesesuaian pada beberapa contoh tidak cukup untuk membuktikan bahwa suatu aturan berlaku secara umum.
Apabila estimasi terbaik dan ketidakpastian absolut sudah diketahui, kita tidak perlu menetapkan jumlah angka penting terlebih dahulu. Cukup bulatkan ketidakpastian menjadi satu angka penting, atau dua apabila diperlukan, kemudian bulatkan estimasi terbaik mengikuti posisi angka penting terakhir ketidakpastiannya.

**Referensi:** John R. Taylor, *An Introduction to Error Analysis: The Study of Uncertainties in Physical Measurements*, 2nd ed., University Science Books, 1997. Sections 2.1, 2.2, 2.7, 2.8, and 3.11.
