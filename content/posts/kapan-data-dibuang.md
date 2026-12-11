+++
title = "Kapan Data Pengukuran Boleh Dibuang?"
date = '2026-12-12T14:43:00+07:00'
draft = false
description = "Membahas penolakan data pengukuran, kriteria Chauvenet, dasar statistiknya, serta keterbatasannya dalam analisis data eksperimen fisika."
tags = ["physics", "measurement", "error analysis", "statistics", "experimental physics"]
math = true
toc = true
+++

Dalam suatu eksperimen, terkadang kita memperoleh satu atau beberapa data pengukuran yang nilainya jauh berbeda dari data lainnya. Jika data tersebut disertakan dalam analisis, rata-rata hasil pengukuran dapat berubah cukup besar dan ralat pengukurannya menjadi lebih besar. Sebaliknya, jika data tersebut dibuang, hasil analisis mungkin terlihat lebih baik, bahkan lebih mendekati nilai yang diprediksi oleh teori. Namun, apakah hal tersebut cukup menjadi alasan untuk membuang suatu data pengukuran?

## Permasalahan dalam penolakan data

Misalkan kita melakukan enam kali pengukuran periode suatu bandul dan memperoleh hasil berikut (dalam sekon).

$$
3{,}8,\quad3{,}5,\quad3{,}9,\quad3{,}9,\quad3{,}4,\quad1{,}8.
$$

Di antara keenam hasil pengukuran tersebut, nilai 1,8 s tampak mencurigakan karena jauh lebih kecil daripada lima nilai lainnya. Ada kemungkinan kita salah membaca stopwatch, keliru mencatat hasil pengukuran, atau melakukan kesalahan dalam menentukan jumlah ayunan bandul. Akan tetapi, ada pula kemungkinan bahwa nilai tersebut merupakan hasil pengukuran yang sah.

Apabila catatan eksperimen menunjukkan bahwa pengukuran terakhir dilakukan menggunakan stopwatch yang berbeda, dan pemeriksaan selanjutnya menunjukkan bahwa stopwatch tersebut bermasalah, kita memiliki alasan untuk tidak menyertakan hasil pengukuran terakhir dalam analisis. Persoalannya menjadi lebih sulit apabila kita tidak menemukan bukti adanya kesalahan dalam pengukuran tersebut.

Untuk melihat pengaruh data terakhir, kita dapat membandingkan rata-rata yang diperoleh dengan dan tanpa menyertakan nilai 1,8 s.

$$
\begin{aligned}
\bar{T}_{6}&=\frac{3{,}8+3{,}5+3{,}9+3{,}9+3{,}4+1{,}8}{6}\\[4pt]
&\approx3{,}4\;\mathrm{s},
\end{aligned}
$$

sedangkan apabila pengukuran terakhir tidak disertakan,

$$
\begin{aligned}
\bar{T}_{5}&=\frac{3{,}8+3{,}5+3{,}9+3{,}9+3{,}4}{5}\\[4pt]
&=3{,}7\;\mathrm{s}.
\end{aligned}
$$

Keputusan untuk membuang satu data pengukuran ternyata cukup berpengaruh terhadap estimasi terbaik periode bandul. Jika kita membuang data tersebut hanya karena hasil analisisnya lebih sesuai dengan harapan, keputusan yang kita ambil menjadi sulit dipertanggungjawabkan.

Selain itu, tidak semua data yang menyimpang merupakan akibat kesalahan pengukuran. Penyimpangan tersebut mungkin muncul karena adanya fenomena fisis yang belum kita perhitungkan. Dalam sejarah fisika, sejumlah penemuan penting justru berawal dari hasil eksperimen yang tidak sesuai dengan prediksi teori. Dengan membuang data yang tidak sesuai dengan dugaan, ada kemungkinan kita membuang bagian yang paling menarik dari eksperimen tersebut.

Cara terbaik untuk menyelidiki data yang mencurigakan adalah dengan mengulangi pengukurannya. Jika penyimpangan serupa kembali muncul, kita dapat mencoba mencari penyebabnya. Jika tidak, pengaruh satu data yang menyimpang terhadap rata-rata akan semakin kecil seiring bertambahnya jumlah pengukuran.

Sayangnya, mengulangi pengukuran dalam jumlah besar tidak selalu memungkinkan, terutama dalam praktikum dengan waktu dan peralatan yang terbatas. Dalam keadaan demikian, kita dapat menggunakan suatu kriteria statistik untuk menilai apakah data yang mencurigakan layak dipertimbangkan untuk ditolak. Salah satu metode tersebut adalah kriteria Chauvenet (*Chauvenet's criterion*).

## Dasar statistik kriteria Chauvenet

Sebelum menentukan apakah suatu data layak ditolak, kita perlu mengetahui seberapa jauh data tersebut menyimpang dari rata-rata dan seberapa besar kemungkinan penyimpangan semacam itu terjadi.

Misalkan kita melakukan $N$ kali pengukuran terhadap suatu besaran $x$ dan memperoleh data

$$
x_1,x_2,\ldots,x_N.
$$

Estimasi terbaik besaran tersebut dapat diperoleh dari rata-rata hasil pengukuran,

$$
\boxed{\bar{x}=\frac{1}{N}\sum_{i=1}^{N}x_i,}
$$

sedangkan sebaran hasil pengukurannya dapat dinyatakan menggunakan standar deviasi sampel,

$$
\boxed{s_x=\sqrt{\frac{1}{N-1}\sum_{i=1}^{N}(x_i-\bar{x})^2}.}
$$

Jika salah satu hasil pengukuran, yang kita nyatakan sebagai $x_{\mathrm{sus}}$, tampak mencurigakan, kita dapat mengukur besar penyimpangannya terhadap rata-rata dalam satuan standar deviasi.

$$
\boxed{t_{\mathrm{sus}}=\frac{\lvert x_{\mathrm{sus}}-\bar{x}\rvert}{s_x}.}
$$

Sebagai contoh, apabila suatu data memiliki $t_{\mathrm{sus}}=2$, data tersebut berada sejauh dua standar deviasi dari rata-rata. Penggunaan nilai mutlak memungkinkan kita memperlakukan data yang terlalu besar maupun terlalu kecil dengan cara yang sama.

Namun, penyimpangan sebesar dua standar deviasi tidak berarti bahwa data tersebut pasti salah. Untuk mengetahui seberapa lazim penyimpangan semacam itu, kita perlu mempertimbangkan distribusi probabilitas hasil pengukuran.

### Distribusi normal dan probabilitas penyimpangan

Misalkan hasil pengukuran mengikuti distribusi normal atau distribusi Gaussian dengan rata-rata populasi $\mu$ dan standar deviasi populasi $\sigma$.

Fungsi kerapatan probabilitasnya diberikan oleh

$$
f(x)=\frac{1}{\sigma\sqrt{2\pi}}\exp\left[-\frac{(x-\mu)^2}{2\sigma^2}\right].
$$

Untuk menyederhanakan perhitungan, kita memperkenalkan variabel tak berdimensi

$$
z=\frac{x-\mu}{\sigma}.
$$

Dengan substitusi tersebut, distribusi Gaussian berubah menjadi distribusi normal standar,

$$
\boxed{\phi(z)=\frac{1}{\sqrt{2\pi}}e^{-z^2/2}.}
$$

Probabilitas memperoleh suatu hasil pengukuran yang berada dalam rentang $t$ standar deviasi dari rata-rata adalah

$$
P(\lvert Z\rvert\leq t)=\frac{1}{\sqrt{2\pi}}\int_{-t}^{t}e^{-z^2/2}\,dz.
$$

Karena distribusi normal bersifat simetris terhadap $z=0$, persamaan tersebut dapat dituliskan sebagai

$$
P(\lvert Z\rvert\leq t)=\sqrt{\frac{2}{\pi}}\int_0^t e^{-z^2/2}\,dz.
$$

Dalam analisis data yang mencurigakan, yang ingin kita ketahui bukanlah probabilitas memperoleh data di dalam rentang tersebut, melainkan probabilitas memperoleh data yang menyimpang setidaknya sejauh $t$ standar deviasi. Probabilitas ini merupakan komplemen dari probabilitas sebelumnya.

$$
\boxed{P(\lvert Z\rvert\geq t)=1-P(\lvert Z\rvert\leq t).}
$$

Dengan demikian,

$$
P(\lvert Z\rvert\geq t)=\sqrt{\frac{2}{\pi}}\int_t^\infty e^{-z^2/2}\,dz.
$$

Integral tersebut dapat dihitung menggunakan tabel distribusi normal atau fungsi *complementary error function* ($\operatorname{erfc}$),

$$
\boxed{P(\lvert Z\rvert\geq t)=\operatorname{erfc}\left(\frac{t}{\sqrt{2}}\right).}
$$

Beberapa nilai probabilitas diberikan pada tabel berikut.

| Penyimpangan $t$ | Probabilitas di dalam $\pm t\sigma$ | Probabilitas di luar $\pm t\sigma$ |
|---:|---:|---:|
| 0,5 | 38,29% | 61,71% |
| 1,0 | 68,27% | 31,73% |
| 1,5 | 86,64% | 13,36% |
| 2,0 | 95,45% | 4,55% |
| 2,5 | 98,76% | 1,24% |
| 3,0 | 99,73% | 0,27% |
| 3,5 | 99,95% | 0,047% |
| 4,0 | 99,994% | 0,0063% |

Dari tabel tersebut, kita mengetahui bahwa sekitar 4,55% hasil pengukuran yang mengikuti distribusi normal akan menyimpang sejauh dua standar deviasi atau lebih dari rata-rata. Dengan kata lain, data yang berada sejauh dua standar deviasi dari rata-rata masih mungkin merupakan hasil pengukuran yang sah.

Dalam penerapan kriteria Chauvenet, parameter populasi $\mu$ dan $\sigma$ umumnya tidak diketahui. Keduanya diperkirakan menggunakan rata-rata sampel $\bar{x}$ dan standar deviasi sampel $s_x$. Pendekatan ini perlu diingat karena menjadi salah satu keterbatasan metode yang akan dibahas kemudian.

{{< marginnote >}}
Probabilitas yang digunakan merupakan probabilitas dua sisi (*two-tailed probability*), karena data dapat menyimpang ke arah yang lebih besar maupun lebih kecil daripada rata-rata.
{{< /marginnote >}}

### Jumlah pengukuran yang diperkirakan menyimpang

Misalkan probabilitas memperoleh suatu data yang menyimpang setidaknya sejauh $t$ standar deviasi adalah

$$
p=P(\lvert Z\rvert\geq t).
$$

Jika kita melakukan $N$ kali pengukuran, jumlah data yang diperkirakan memiliki penyimpangan sebesar itu adalah

$$
\boxed{n=Np.}
$$

Persamaan tersebut dapat dipahami melalui konsep nilai harapan (*expected value*). Sebagai contoh, apabila probabilitas munculnya suatu penyimpangan adalah 5%, dalam 100 kali pengukuran kita memperkirakan terdapat sekitar lima data yang memiliki penyimpangan tersebut.

$$
n=100(0{,}05)=5.
$$

Sebaliknya, jika kita hanya melakukan enam kali pengukuran, jumlah data yang diperkirakan menyimpang adalah

$$
n=6(0{,}05)=0{,}3.
$$

Nilai 0,3 tentu tidak berarti bahwa kita akan memperoleh sebagian dari satu data pengukuran. Nilai tersebut merupakan rata-rata jumlah data yang diperkirakan menyimpang apabila eksperimen dengan enam kali pengukuran dilakukan berulang kali.

Contoh ini menunjukkan bahwa penilaian terhadap suatu data yang menyimpang perlu mempertimbangkan jumlah pengukuran yang dilakukan. Data yang tampak sangat mencurigakan dalam enam kali pengukuran belum tentu mencurigakan apabila diperoleh dalam seratus kali pengukuran.

## Kriteria Chauvenet

Kriteria Chauvenet menetapkan batas penolakan berdasarkan jumlah data yang diperkirakan memiliki penyimpangan setidaknya sebesar penyimpangan data yang sedang kita periksa.

{{< theorem title="Chauvenet's Criterion" >}}

Misalkan $x_{\mathrm{sus}}$ merupakan data yang mencurigakan di antara $N$ hasil pengukuran. Hitung besar penyimpangannya terhadap rata-rata,

$$
t_{\mathrm{sus}}=\frac{\lvert x_{\mathrm{sus}}-\bar{x}\rvert}{s_x}.
$$

Kemudian tentukan jumlah data yang diperkirakan memiliki penyimpangan setidaknya sebesar itu,

$$
n_{\mathrm{sus}}=N\,P(\lvert Z\rvert\geq t_{\mathrm{sus}}).
$$

Data $x_{\mathrm{sus}}$ dapat dipertimbangkan untuk ditolak apabila

$$
\boxed{n_{\mathrm{sus}}\lt\frac{1}{2}.}
$$

{{< /theorem >}}

Dengan menggunakan fungsi $\operatorname{erfc}$, kriteria tersebut dapat dituliskan secara langsung sebagai

$$
\boxed{N\operatorname{erfc}\left(\frac{\lvert x_{\mathrm{sus}}-\bar{x}\rvert}{\sqrt{2}s_x}\right)\lt\frac{1}{2}.}
$$

Pemilihan batas $1/2$ bukan merupakan konsekuensi dari suatu hukum fisika atau keharusan matematis. Batas tersebut merupakan konvensi yang digunakan untuk menentukan kapan suatu penyimpangan dianggap cukup jarang sehingga data yang bersangkutan layak dipertimbangkan untuk ditolak.

Perlu diperhatikan pula bahwa kriteria ini tidak memberikan probabilitas bahwa suatu data merupakan hasil pengukuran yang salah. Probabilitas yang dihitung adalah probabilitas memperoleh penyimpangan sebesar itu dengan asumsi bahwa pengukuran mengikuti distribusi normal.

### Pengaruh jumlah pengukuran

Kriteria Chauvenet juga dapat dinyatakan dalam bentuk batas probabilitas.

$$
P(\lvert Z\rvert\geq t_{\mathrm{sus}})\lt\frac{1}{2N}.
$$

Semakin banyak pengukuran yang dilakukan, semakin kecil probabilitas yang diperlukan agar suatu data memenuhi kriteria penolakan. Dengan demikian, tidak terdapat satu batas penyimpangan dalam satuan standar deviasi yang berlaku untuk semua jumlah pengukuran.

Jika kita mendefinisikan $t_c$ sebagai batas penyimpangan menurut kriteria Chauvenet, maka

$$
P(\lvert Z\rvert\geq t_c)=\frac{1}{2N}.
$$

Menggunakan fungsi distribusi kumulatif normal standar $\Phi$, kita memperoleh

$$
2[1-\Phi(t_c)]=\frac{1}{2N}.
$$

Dengan menyusun kembali persamaan tersebut,

$$
\Phi(t_c)=1-\frac{1}{4N},
$$

sehingga

$$
\boxed{t_c=\Phi^{-1}\left(1-\frac{1}{4N}\right).}
$$

Suatu data memenuhi kriteria penolakan apabila

$$
t_{\mathrm{sus}}>t_c.
$$

Beberapa nilai batas penyimpangan diberikan pada tabel berikut.

| Jumlah pengukuran $N$ | Batas probabilitas $1/(2N)$ | Batas penyimpangan $t_c$ |
|---:|---:|---:|
| 5 | 10% | 1,645 |
| 6 | 8,33% | 1,732 |
| 10 | 5% | 1,960 |
| 20 | 2,5% | 2,241 |
| 50 | 1% | 2,576 |
| 100 | 0,5% | 2,807 |
| 200 | 0,25% | 3,023 |
| 1000 | 0,05% | 3,481 |

Sebagai contoh, penyimpangan sebesar tiga standar deviasi memenuhi kriteria Chauvenet dalam 100 kali pengukuran, tetapi tidak dalam 1000 kali pengukuran. Dalam sejumlah besar pengukuran, kemunculan beberapa data yang jauh dari rata-rata bukan merupakan sesuatu yang luar biasa.

Hal ini juga memperlihatkan keterbatasan penggunaan aturan tetap, seperti membuang semua data yang berada di luar tiga standar deviasi, tanpa mempertimbangkan jumlah pengukuran yang dilakukan.

## Contoh penerapan kriteria Chauvenet

### Pengukuran periode bandul

Kita kembali pada enam hasil pengukuran periode bandul sebelumnya.

$$
3{,}8,\quad3{,}5,\quad3{,}9,\quad3{,}9,\quad3{,}4,\quad1{,}8.
$$

Karena belum terdapat alasan yang cukup untuk membuang data terakhir, seluruh data terlebih dahulu disertakan dalam perhitungan rata-rata dan standar deviasi.

$$
\begin{aligned}
\bar{T}&=\frac{1}{6}\sum_{i=1}^{6}T_i\\[4pt]
&\approx3{,}38333\;\mathrm{s},
\end{aligned}
$$

dan

$$
\begin{aligned}
s_T&=\sqrt{\frac{1}{5}\sum_{i=1}^{6}(T_i-\bar{T})^2}\\[4pt]
&\approx0{,}80353\;\mathrm{s}.
\end{aligned}
$$

Besar penyimpangan data yang mencurigakan terhadap rata-rata adalah

$$
\begin{aligned}
t_{\mathrm{sus}}&=\frac{\lvert1{,}8-3{,}38333\rvert}{0{,}80353}\\[4pt]
&\approx1{,}97046.
\end{aligned}
$$

Dengan asumsi distribusi normal, probabilitas memperoleh hasil pengukuran yang menyimpang setidaknya sejauh itu adalah

$$
\begin{aligned}
p&=P(\lvert Z\rvert\geq1{,}97046)\\[4pt]
&\approx0{,}04879.
\end{aligned}
$$

Dalam enam kali pengukuran, jumlah data yang diperkirakan memiliki penyimpangan sebesar itu adalah

$$
\begin{aligned}
n_{\mathrm{sus}}&=6(0{,}04879)\\[4pt]
&\approx0{,}293.
\end{aligned}
$$

Karena

$$
0{,}293\lt0{,}5,
$$

data 1,8 s memenuhi kriteria Chauvenet dan dapat dipertimbangkan untuk ditolak.

Jika kita memutuskan untuk tidak menyertakan data tersebut, rata-rata dan standar deviasi perlu dihitung kembali menggunakan lima data yang tersisa.

$$
3{,}8,\quad3{,}5,\quad3{,}9,\quad3{,}9,\quad3{,}4.
$$

Hasil perhitungannya adalah

$$
\bar{T}=3{,}7\;\mathrm{s},
\qquad
s_T\approx0{,}23452\;\mathrm{s}.
$$

Untuk melaporkan estimasi terbaik periode bandul, kita menggunakan standar deviasi rata-rata (*standard deviation of the mean*), dengan asumsi bahwa ketidakpastian yang diperhitungkan berasal dari variasi acak hasil pengukuran yang independen.

$$
s_{\bar{T}}=\frac{s_T}{\sqrt{N}}.
$$

Perbandingan hasil analisis sebelum dan sesudah penolakan data diberikan pada tabel berikut.

| Parameter | Seluruh data | Tanpa data 1,8 s |
|---|---:|---:|
| Jumlah pengukuran | 6 | 5 |
| Rata-rata (s) | 3,38333 | 3,70000 |
| Standar deviasi (s) | 0,80353 | 0,23452 |
| Standar deviasi rata-rata (s) | 0,32804 | 0,10488 |

Mengikuti aturan pembulatan yang telah dibahas pada tulisan sebelumnya, kedua hasil tersebut dapat dilaporkan sebagai

$$
T_{\mathrm{all}}=(3{,}4\pm0{,}3)\;\mathrm{s},
$$

dan

$$
T_{\mathrm{filtered}}=(3{,}7\pm0{,}1)\;\mathrm{s}.
$$

Penghapusan satu data ternyata mengubah estimasi terbaik sekaligus memperkecil ketidakpastian yang diperoleh dari analisis statistik. Namun, ketidakpastian yang lebih kecil bukan merupakan bukti bahwa hasil setelah penolakan data lebih mendekati nilai sebenarnya. Jika data 1,8 s sebenarnya merupakan hasil pengukuran yang sah, penolakannya justru dapat menyebabkan estimasi yang bias.

### Sepuluh kali pengukuran panjang

Sebagai contoh lain, misalkan seorang mahasiswa melakukan sepuluh kali pengukuran panjang suatu benda dan memperoleh hasil berikut (dalam milimeter).

$$
46,\quad48,\quad44,\quad38,\quad45,\quad47,\quad58,\quad44,\quad45,\quad43.
$$

Data 58 mm tampak lebih besar daripada hasil pengukuran lainnya. Setelah memeriksa catatan eksperimen, mahasiswa tersebut tidak menemukan bukti bahwa nilai 58 mm disebabkan oleh suatu kesalahan pengukuran. Ia kemudian menggunakan kriteria Chauvenet untuk menilai data tersebut.

Rata-rata dan standar deviasi seluruh hasil pengukuran adalah

$$
\bar{x}=45{,}8\;\mathrm{mm},
\qquad
s_x\approx5{,}07280\;\mathrm{mm}.
$$

Besar penyimpangan data 58 mm terhadap rata-rata diberikan oleh

$$
t_{\mathrm{sus}}=\frac{\lvert58-45{,}8\rvert}{5{,}07280}\approx2{,}405.
$$

Probabilitas memperoleh hasil pengukuran yang menyimpang setidaknya sebesar itu adalah

$$
P(\lvert Z\rvert\geq2{,}405)\approx0{,}01617,
$$

sehingga jumlah data yang diperkirakan memiliki penyimpangan sebesar itu adalah

$$
n_{\mathrm{sus}}=10(0{,}01617)\approx0{,}162.
$$

Karena $n_{\mathrm{sus}}\lt0{,}5$, data 58 mm dapat dipertimbangkan untuk ditolak. Apabila data tersebut tidak disertakan, rata-rata dan standar deviasi yang baru adalah

$$
\bar{x}\approx44{,}44444\;\mathrm{mm},
\qquad
s_x\approx2{,}87711\;\mathrm{mm}.
$$

Perbandingan hasil analisisnya diberikan pada tabel berikut.

| Parameter | Seluruh data | Tanpa data 58 mm |
|---|---:|---:|
| Jumlah pengukuran | 10 | 9 |
| Rata-rata (mm) | 45,80000 | 44,44444 |
| Standar deviasi (mm) | 5,07280 | 2,87711 |
| Standar deviasi rata-rata (mm) | 1,60416 | 0,95904 |

Dengan menggunakan kelonggaran dua angka penting pada ketidakpastian pertama, hasil pengukuran sebelum penolakan data dapat dilaporkan sebagai

$$
x_{\mathrm{all}}=(45{,}8\pm1{,}6)\;\mathrm{mm},
$$

sedangkan hasil setelah penolakan data adalah

$$
x_{\mathrm{filtered}}=(44\pm1)\;\mathrm{mm}.
$$

Kedua contoh tersebut menunjukkan bagaimana kriteria Chauvenet dapat digunakan untuk menilai suatu data yang mencurigakan. Namun, keduanya juga memperlihatkan bahwa keputusan untuk menolak data dapat mengubah hasil akhir eksperimen secara cukup signifikan.

## Bagaimana jika terdapat lebih dari satu data yang mencurigakan?

Sejauh ini, kita hanya mempertimbangkan satu data yang mencurigakan. Jika terdapat beberapa data yang tampak menyimpang, persoalannya menjadi lebih sulit karena data-data tersebut secara bersama-sama memengaruhi rata-rata dan standar deviasi yang digunakan dalam perhitungan.

Misalkan terdapat dua data yang mencurigakan, yaitu $x_1$ dan $x_2$, dengan besar penyimpangan masing-masing

$$
t_1=\frac{\lvert x_1-\bar{x}\rvert}{s_x},
\qquad
t_2=\frac{\lvert x_2-\bar{x}\rvert}{s_x},
$$

dan $t_2\geq t_1$. Dengan demikian, $x_2$ merupakan data yang memiliki penyimpangan lebih besar atau sama dengan $x_1$.

Untuk mempertimbangkan penolakan kedua data secara bersamaan, kita terlebih dahulu menghitung jumlah data yang diperkirakan memiliki penyimpangan setidaknya sebesar $t_1$.

$$
n_1=N\,P(\lvert Z\rvert\geq t_1).
$$

Karena terdapat dua data yang memiliki penyimpangan setidaknya sebesar $t_1$, batas penolakannya dapat diperluas menjadi dua kali batas pada kriteria Chauvenet semula.

$$
2\left(\frac{1}{2}\right)=1.
$$

Dengan demikian, kedua data dapat dipertimbangkan untuk ditolak apabila

$$
\boxed{n_1\lt1.}
$$

Apabila kondisi tersebut tidak terpenuhi, kedua data tidak ditolak secara bersamaan berdasarkan perluasan kriteria ini. Namun, kita masih dapat memeriksa apakah data dengan penyimpangan lebih besar memenuhi kriteria Chauvenet semula.

$$
n_2=N\,P(\lvert Z\rvert\geq t_2).
$$

Jika

$$
n_2\lt\frac{1}{2},
$$

hanya data $x_2$ yang dapat dipertimbangkan untuk ditolak. Jika kondisi tersebut juga tidak terpenuhi, tidak terdapat dasar untuk menolak kedua data berdasarkan kriteria ini.

| Kondisi | Keputusan berdasarkan kriteria |
|---|---|
| $n_1\lt1$ | Kedua data dapat dipertimbangkan untuk ditolak. |
| $n_1\geq1$ dan $n_2\lt0{,}5$ | Hanya data dengan penyimpangan terbesar yang dapat dipertimbangkan untuk ditolak. |
| $n_1\geq1$ dan $n_2\geq0{,}5$ | Tidak ada data yang memenuhi kriteria penolakan tersebut. |

Perluasan ini harus digunakan dengan lebih hati-hati daripada kriteria untuk satu data. Beberapa data yang menyimpang dapat memengaruhi estimasi rata-rata dan standar deviasi secara bersamaan, sehingga model distribusi yang digunakan untuk menilai penyimpangan tersebut menjadi semakin sulit dipertanggungjawabkan.

## Bolehkah kriteria Chauvenet diterapkan berulang kali?

Kembali pada contoh sepuluh kali pengukuran panjang. Setelah data 58 mm tidak disertakan, kita memperoleh

$$
\bar{x}=44{,}44444\;\mathrm{mm},
\qquad
s_x=2{,}87711\;\mathrm{mm}.
$$

Karena standar deviasinya menjadi lebih kecil, data lain yang sebelumnya tidak memenuhi kriteria penolakan mungkin sekarang tampak mencurigakan.

Sebagai contoh, perhatikan data 38 mm. Sebelum data 58 mm dibuang, penyimpangan data 38 mm adalah

$$
t_{38}=\frac{\lvert38-45{,}8\rvert}{5{,}07280}\approx1{,}538.
$$

Nilai tersebut menghasilkan jumlah data yang diperkirakan memiliki penyimpangan sebesar itu sekitar 1,24, sehingga tidak memenuhi kriteria Chauvenet.

Namun, apabila kita menghitung ulang penyimpangannya setelah data 58 mm dibuang, diperoleh

$$
t_{38}'=\frac{\lvert38-44{,}44444\rvert}{2{,}87711}\approx2{,}240.
$$

Dengan jumlah data yang tersisa sebanyak sembilan, hasilnya adalah

$$
n_{38}'=9\,P(\lvert Z\rvert\geq2{,}240)\approx0{,}226.
$$

Karena $n_{38}'\lt0{,}5$, data 38 mm sekarang memenuhi kriteria penolakan jika kriteria Chauvenet diterapkan kembali.

Apakah kita kemudian boleh membuang data 38 mm, menghitung ulang rata-rata dan standar deviasi, lalu mengulangi proses tersebut sampai tidak ada lagi data yang memenuhi kriteria?

{{< theorem title="Penerapan Kriteria Chauvenet" >}}
Kriteria Chauvenet tidak sebaiknya diterapkan kembali menggunakan rata-rata dan standar deviasi yang diperoleh setelah penolakan data sebelumnya.
{{< /theorem >}}

Penghapusan data yang jauh dari rata-rata cenderung memperkecil standar deviasi. Akibatnya, data lain dapat tampak semakin menyimpang meskipun tidak terdapat informasi baru mengenai keabsahan pengukuran tersebut.

Jika proses ini diterapkan berulang kali, kita berisiko membuang data-data yang sebenarnya sah dan menghasilkan estimasi ketidakpastian yang terlalu kecil. Rata-rata dan standar deviasi yang dihitung ulang setelah penolakan data digunakan untuk memperoleh hasil akhir analisis, bukan untuk memulai penolakan data berikutnya.

## Keterbatasan kriteria Chauvenet

Meskipun memberikan dasar kuantitatif untuk menilai data yang mencurigakan, kriteria Chauvenet tidak dapat dianggap sebagai bukti bahwa suatu pengukuran salah. Bahkan, terdapat ilmuwan yang berpendapat bahwa data tidak boleh ditolak apabila tidak terdapat bukti di luar data itu sendiri yang menunjukkan bahwa pengukuran tersebut keliru.

### Pemilihan batas penolakan

Keberatan pertama berkaitan dengan pemilihan batas

$$
n_{\mathrm{sus}}\lt\frac{1}{2}.
$$

Tidak terdapat alasan matematis yang mengharuskan batas tersebut bernilai tepat $1/2$. Kita dapat saja memilih batas lain dan memperoleh keputusan yang berbeda terhadap data yang sama. Oleh karena itu, keputusan yang dihasilkan tetap bergantung pada konvensi statistik yang digunakan.

Selain itu, nilai $n_{\mathrm{sus}}=0{,}5$ bukan berarti terdapat probabilitas 50% bahwa data tersebut salah. Nilai ini merupakan jumlah data yang diperkirakan memiliki penyimpangan setidaknya sebesar penyimpangan yang diperiksa.

Untuk memperjelas perbedaannya, apabila setiap pengukuran bersifat independen dan memiliki probabilitas penyimpangan sebesar $p$, probabilitas memperoleh setidaknya satu data yang menyimpang dalam $N$ kali pengukuran adalah

$$
P(K\geq1)=1-(1-p)^N.
$$

Pada batas Chauvenet, $p=1/(2N)$, sehingga

$$
P(K\geq1)=1-\left(1-\frac{1}{2N}\right)^N.
$$

Untuk $N$ yang besar,

$$
\lim_{N\to\infty}P(K\geq1)=1-e^{-1/2}\approx0{,}393.
$$

Dengan demikian, bahkan apabila jumlah data yang diperkirakan menyimpang hanya sebesar setengah, probabilitas memperoleh setidaknya satu data dengan penyimpangan tersebut masih sekitar 39% dalam model ini.

Penurunan tersebut menggunakan asumsi bahwa probabilitas penyimpangan diketahui dan batas penyimpangan ditentukan sebelumnya. Dalam penerapan kriteria Chauvenet, rata-rata, standar deviasi, dan penyimpangan justru diperkirakan dari data yang sedang diperiksa. Oleh karena itu, nilai 39% tersebut bukan probabilitas pasti terjadinya penolakan data yang salah.

### Ketidakpastian standar deviasi

Keberatan berikutnya berkaitan dengan ketidakpastian standar deviasi yang digunakan dalam kriteria Chauvenet. Dalam suatu eksperimen, kita biasanya tidak mengetahui standar deviasi populasi $\sigma$ dan hanya dapat memperkirakannya menggunakan standar deviasi sampel $s_x$.

Jika jumlah pengukuran sedikit, estimasi standar deviasi tersebut juga dapat memiliki ketidakpastian yang cukup besar. Hal ini berpengaruh langsung terhadap nilai

$$
t_{\mathrm{sus}}=\frac{\lvert x_{\mathrm{sus}}-\bar{x}\rvert}{s_x}.
$$

Jika standar deviasi yang diperoleh terlalu kecil, penyimpangan suatu data dalam satuan standar deviasi akan tampak terlalu besar. Sebaliknya, jika standar deviasi terlalu besar, data yang sebenarnya sangat menyimpang mungkin tidak teridentifikasi.

Pengaruhnya menjadi lebih besar ketika nilai tersebut digunakan untuk menghitung probabilitas distribusi normal.

| Penyimpangan $t$ | $P(\lvert Z\rvert\geq t)$ |
|---:|---:|
| 2,0 | 4,550% |
| 2,5 | 1,242% |
| 3,0 | 0,270% |
| 3,5 | 0,047% |
| 4,0 | 0,0063% |

Perubahan penyimpangan dari 2,5 menjadi 3,0 standar deviasi, misalnya, menyebabkan probabilitas yang dihitung berkurang sekitar 4,6 kali. Kesalahan dalam memperkirakan standar deviasi dapat menyebabkan perubahan yang jauh lebih besar pada probabilitas yang menjadi dasar keputusan penolakan data.

Oleh karena itu, hasil penerapan kriteria Chauvenet terhadap sejumlah kecil data perlu disikapi dengan hati-hati. Justru pada praktikum dengan jumlah pengukuran yang sedikit, ketika metode ini tampak paling diperlukan, estimasi parameter distribusinya sering kali belum cukup baik.

### Asumsi distribusi normal

Kriteria Chauvenet menggunakan probabilitas yang diperoleh dari distribusi normal. Jika hasil pengukuran tidak mengikuti distribusi tersebut, probabilitas yang dihitung belum tentu sesuai dengan probabilitas penyimpangan yang sebenarnya.

Sebagai contoh, suatu proses pengukuran mungkin menghasilkan distribusi yang tidak simetris, memiliki ekor distribusi yang lebih lebar daripada distribusi Gaussian, atau dipengaruhi oleh perubahan kondisi eksperimen selama pengambilan data. Dalam kasus-kasus tersebut, data yang tampak menyimpang menurut distribusi Gaussian mungkin sebenarnya merupakan bagian yang wajar dari distribusi pengukuran.

Sebelum menggunakan kriteria statistik untuk menolak data, kita perlu mempertimbangkan apakah asumsi yang mendasarinya sesuai dengan karakteristik eksperimen yang dilakukan.

## Apa yang sebaiknya dilakukan terhadap data yang mencurigakan?

Kriteria Chauvenet sebaiknya digunakan sebagai pilihan terakhir ketika pengukuran tidak dapat diperiksa atau diulang. Jika masih memungkinkan, memeriksa kembali instrumen, prosedur, catatan eksperimen, dan melakukan pengukuran tambahan merupakan cara yang lebih baik untuk menyelidiki penyebab penyimpangan.

Apabila penyebabnya dapat diketahui secara jelas, misalnya kesalahan pencatatan atau instrumen yang tidak berfungsi sebagaimana mestinya, kita memiliki dasar untuk tidak menyertakan data tersebut dalam analisis. Namun, data asli beserta alasan penolakannya tetap perlu didokumentasikan.

Jika penyebab penyimpangan tidak dapat diketahui, salah satu cara yang dapat dilakukan adalah menganalisis data sebanyak dua kali: pertama dengan menyertakan seluruh data, kemudian tanpa menyertakan data yang mencurigakan. Perbandingan kedua hasil tersebut memberikan gambaran mengenai seberapa besar kesimpulan eksperimen dipengaruhi oleh keputusan penolakan data.

Sebagai contoh, pada pengukuran periode bandul sebelumnya, kita memperoleh

$$
T_{\mathrm{all}}=(3{,}4\pm0{,}3)\;\mathrm{s},
$$

dan

$$
T_{\mathrm{filtered}}=(3{,}7\pm0{,}1)\;\mathrm{s}.
$$

Dengan melaporkan kedua hasil tersebut, pembaca dapat mengetahui pengaruh data yang mencurigakan terhadap estimasi periode bandul. Kita juga tidak menyembunyikan adanya ketidakpastian dalam keputusan untuk menolak data tersebut.

Dalam laporan praktikum, apabila suatu data tidak disertakan dalam analisis, setidaknya jelaskan data mana yang ditolak, alasan penolakannya, metode yang digunakan untuk mengambil keputusan, serta pengaruh penolakan tersebut terhadap hasil akhir.

Yang perlu dihindari adalah membuang data semata-mata untuk memperkecil persentase ralat, meningkatkan koefisien determinasi, atau membuat hasil pengukuran lebih mendekati nilai teoritis. Ketiga hal tersebut dapat terjadi setelah suatu data dibuang, tetapi tidak dengan sendirinya membenarkan keputusan untuk membuang data tersebut.

## Latihan

1. Seorang mahasiswa melakukan 20 kali pengukuran tegangan dan memperoleh rata-rata 51 $\mu\mathrm{V}$ serta standar deviasi 2 $\mu\mathrm{V}$. Salah satu hasil pengukurannya adalah 56 $\mu\mathrm{V}$. Berdasarkan kriteria Chauvenet, apakah data tersebut dapat dipertimbangkan untuk ditolak?

2. Dalam 50 kali pengukuran suatu besaran, diperoleh rata-rata 4,8 dan standar deviasi 0,4. Tentukan apakah data 4,0 dan 6,0 memenuhi kriteria Chauvenet jika masing-masing diperiksa sebagai satu data yang mencurigakan.

3. Suatu data pengukuran berada sejauh tiga standar deviasi dari rata-rata. Tentukan apakah data tersebut memenuhi kriteria Chauvenet apabila jumlah pengukuran adalah 10, 100, dan 1000.

4. Misalkan dua data yang mencurigakan memiliki penyimpangan masing-masing sebesar 2,2 dan 2,8 standar deviasi dari rata-rata, dalam 50 kali pengukuran. Dengan menggunakan perluasan kriteria Chauvenet untuk dua data, tentukan apakah salah satu atau kedua data tersebut dapat dipertimbangkan untuk ditolak.

5. Seorang mahasiswa memperoleh hasil eksperimen yang berbeda cukup jauh dari nilai teoritis. Setelah membuang dua data pengukuran, hasil akhirnya menjadi lebih dekat dengan nilai teoritis dan ketidakpastiannya menjadi lebih kecil. Apakah informasi tersebut cukup untuk membenarkan penolakan kedua data? Jelaskan.

**Referensi:** John R. Taylor, *An Introduction to Error Analysis: The Study of Uncertainties in Physical Measurements*, 2nd ed., University Science Books, 1997. Chapter 5, *The Normal Distribution*; Chapter 6, *Rejection of Data*, pp. 165–172.
