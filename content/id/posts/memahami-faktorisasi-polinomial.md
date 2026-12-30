+++
title = "Memahami Faktorisasi Polinomial dari Dasarnya"
date = '2026-12-31T05:53:00+07:00'
draft = false
description = "Memahami pembagian polinomial, teorema sisa, teorema faktor, teorema akar rasional, dan teorema dasar aljabar serta penerapannya dalam menghitung limit."
tags = ["mathematics", "algebra", "calculus"]
math = true
toc = true
+++

Karena sudah cukup lama merindukan kalkulus, saya memanfaatkan liburan akhir tahun ini untuk kembali mempelajarinya dengan membaca dan mengerjakan soal-soal dari buku kalkulus [Purcell](https://www.pearson.com/en-us/subject-catalog/p/Varberg-Calculus-9th-Edition/P200000006402?view=educator). Dalam prosesnya, saya merasa ada beberapa hal dalam aljabar yang lebih menarik apabila dipahami dari awal daripada sekadar diingat sebagai rumus. Salah satunya adalah faktorisasi polinomial. Teknik ini cukup sering digunakan, misalnya ketika menghitung limit yang tidak dapat diselesaikan dengan substitusi langsung.

Perhatikan limit berikut.

$$
\lim_{x\to2}\frac{2x^3-3x^2-8x+12}{x-2}.
$$

Apabila kita langsung memasukkan $x=2$, pembilang dan penyebut sama-sama bernilai nol. Kita memperoleh bentuk tak tentu $0/0$. Salah satu cara menyelesaikan persoalan ini adalah dengan memfaktorkan pembilang sehingga diperoleh

$$
2x^3-3x^2-8x+12=(x-2)(2x^2+x-6).
$$

Namun, bagaimana kita mengetahui bahwa $x-2$ merupakan faktor dari polinomial tersebut? Dan bagaimana kita memperoleh faktor yang satunya, yaitu $2x^2+x-6$, tanpa harus menebak bentuknya?

Untuk menjawab kedua pertanyaan tersebut, kita dapat mulai dari sesuatu yang sebenarnya sudah cukup familiar, yaitu pembagian dengan sisa.

## Pembagian polinomial

Secara umum, polinomial dalam satu variabel $x$ dapat dituliskan sebagai

$$
P(x)=a_nx^n+a_{n-1}x^{n-1}+\cdots+a_1x+a_0,
$$

dengan $n$ merupakan bilangan bulat tak negatif dan $a_0,a_1,\ldots,a_n$ merupakan koefisien polinomial. Jika $a_n\neq0$, pangkat tertinggi $n$ disebut derajat polinomial, yang dinotasikan sebagai $\deg P=n$. Koefisien $a_n$ disebut koefisien utama (_leading coefficient_), sedangkan $a_0$ disebut suku konstanta. Jika seluruh koefisien bernilai nol, kita menyebutnya polinomial nol. Polinomial nol tidak memiliki derajat dalam pengertian biasa.

Sebagai contoh, polinomial

$$
P(x)=2x^3-3x^2-8x+12
$$

berderajat tiga, memiliki koefisien utama 2, dan suku konstanta 12.

Dalam pembahasan ini, kita akan menggunakan beberapa himpunan bilangan, yaitu $\mathbb{Z}$ untuk bilangan bulat, $\mathbb{Q}$ untuk bilangan rasional, $\mathbb{R}$ untuk bilangan real, dan $\mathbb{C}$ untuk bilangan kompleks. Notasi $\mathbb{R}[x]$, misalnya, menyatakan himpunan polinomial dalam variabel $x$ yang koefisiennya merupakan bilangan real. Notasi yang sama berlaku untuk $\mathbb{Q}[x]$ dan $\mathbb{C}[x]$.

### Teorema pembagian polinomial

Dalam aritmetika, apabila 17 dibagi dengan 5, kita memperoleh hasil bagi 3 dan sisa 2. Hubungan tersebut dapat dituliskan sebagai

$$
17=5(3)+2.
$$

Perhatikan bahwa sisanya lebih kecil daripada pembaginya. Jika kita menuliskan $17=5(2)+7$, persamaan tersebut tetap benar, tetapi pembagiannya belum selesai karena 7 masih dapat dibagi dengan 5.

Prinsip yang serupa berlaku pada polinomial. Perbedaannya adalah bahwa yang dibandingkan bukan nilai polinomial pada suatu $x$, melainkan derajatnya.

{{< theorem title="Polynomial Division Theorem" >}}
Misalkan $K$ adalah salah satu dari $\mathbb{Q}$, $\mathbb{R}$, atau $\mathbb{C}$. Jika $P,D\in K[x]$ dan $D(x)$ bukan polinomial nol, maka terdapat tepat satu pasangan polinomial $Q(x)$ dan $R(x)$ dengan koefisien dalam $K$ sedemikian rupa sehingga

$$
\boxed{P(x)=D(x)Q(x)+R(x),}
$$

dengan $R(x)=0$ atau $\deg R\lt\deg D$.

Di sini, $Q(x)$ merupakan hasil bagi (_quotient_) dan $R(x)$ merupakan sisa pembagian (_remainder_).
{{< /theorem >}}

Mengapa pembagian semacam ini selalu dapat dilakukan? Misalkan $P(x)$ dan $D(x)$ masing-masing berderajat $n$ dan $m$, dengan suku utama $a_nx^n$ dan $b_mx^m$. Jika $n\geq m$, kita dapat membagi kedua suku utama tersebut,

$$
\frac{a_nx^n}{b_mx^m}=\frac{a_n}{b_m}x^{n-m}.
$$

Kemudian, kita kalikan $D(x)$ dengan hasil tersebut dan mengurangkannya dari $P(x)$.

$$
P_1(x)=P(x)-\frac{a_n}{b_m}x^{n-m}D(x).
$$

Suku berpangkat $n$ pada $P(x)$ akan habis karena suku utama pada polinomial yang dikurangkan juga sebesar $a_nx^n$. Dengan demikian, $P_1(x)$ bernilai nol atau memiliki derajat yang lebih rendah daripada $P(x)$.

Jika derajat $P_1(x)$ masih lebih besar daripada atau sama dengan derajat $D(x)$, kita dapat mengulangi langkah tersebut. Derajat polinomial terus berkurang setiap kali langkah ini dilakukan. Karena derajat polinomial bukan nol merupakan bilangan bulat tak negatif, prosesnya pasti berhenti ketika sisanya nol atau berderajat lebih rendah daripada $D(x)$.

Jumlah seluruh suku hasil bagi yang diperoleh selama proses tersebut merupakan $Q(x)$, sedangkan polinomial terakhir merupakan $R(x)$. Jika sejak awal $P(x)$ bernilai nol atau berderajat lebih rendah daripada $D(x)$, kita cukup mengambil $Q(x)=0$ dan $R(x)=P(x)$. Dengan demikian, keberadaan hasil bagi dan sisa telah dibuktikan.

Kita juga dapat membuktikan bahwa hasil bagi dan sisa tersebut unik. Misalkan terdapat dua pasangan yang memenuhi teorema,

$$
\begin{aligned}
P(x)&=D(x)Q_1(x)+R_1(x),\\
P(x)&=D(x)Q_2(x)+R_2(x).
\end{aligned}
$$

Dengan mengurangkan kedua persamaan, diperoleh

$$
D(x)[Q_1(x)-Q_2(x)]=R_2(x)-R_1(x).
$$

Jika $Q_1(x)-Q_2(x)$ bukan polinomial nol, derajat ruas kiri setidaknya sama dengan derajat $D(x)$. Hal ini mengikuti sifat perkalian dua polinomial bukan nol, yaitu $\deg(AB)=\deg A+\deg B$, karena pangkat tertinggi pada hasil perkalian diperoleh dari perkalian kedua suku utama yang koefisiennya tidak nol. Sementara itu, ruas kanan bernilai nol atau berderajat lebih rendah daripada $D(x)$. Kedua ruas tersebut tidak mungkin sama.

Oleh karena itu, $Q_1(x)=Q_2(x)$, dan dari persamaan yang sama kita memperoleh $R_1(x)=R_2(x)$. Jadi, hasil bagi dan sisa pembagian memang unik.

{{< marginnote >}}
Koefisien polinomial boleh berupa bilangan bulat, tetapi hasil baginya belum tentu memiliki koefisien bulat. Sebagai contoh, hasil pembagian $x$ dengan $2x$ adalah $1/2$. Itulah sebabnya teorema di atas dinyatakan untuk himpunan bilangan yang memungkinkan pembagian dengan setiap bilangan bukan nol, seperti $\mathbb{Q}$, $\mathbb{R}$, dan $\mathbb{C}$.
{{< /marginnote >}}

### Contoh pembagian bersusun

Kita akan membagi polinomial

$$
P(x)=2x^3-3x^2-8x+12
$$

dengan $D(x)=x-1$. Metode yang digunakan adalah pembagian polinomial bersusun (_polynomial long division_).

Pertama, kita membagi suku utama pembilang dengan suku utama pembagi,

$$
\frac{2x^3}{x}=2x^2.
$$

Kemudian kita kalikan hasilnya dengan $x-1$ dan kurangkan dari polinomial semula,

$$
\begin{aligned}
P_1(x)&=(2x^3-3x^2-8x+12)-(2x^3-2x^2)\\
&=-x^2-8x+12.
\end{aligned}
$$

Suku berikutnya pada hasil bagi diperoleh dari $-x^2/x=-x$. Setelah dikalikan dengan $x-1$ dan dikurangkan, sisanya menjadi

$$
(-x^2-8x+12)-(-x^2+x)=-9x+12.
$$

Langkah terakhir memberikan $-9x/x=-9$, sehingga sisanya adalah

$$
(-9x+12)-(-9x+9)=3.
$$

Jika dituliskan dalam bentuk pembagian bersusun, seluruh proses tersebut menjadi

```text
                    2x^2     - x     - 9
        ________________________________
x - 1 |     2x^3  - 3x^2    - 8x    + 12
      |     2x^3  - 2x^2
      | --------------------------------
      |            - x^2    - 8x    + 12
      |            - x^2     + x
      |         ------------------------
      |                     - 9x    + 12
      |                     - 9x     + 9
      |                 ----------------
      |                                3
```

Karena sisa 3 merupakan polinomial berderajat nol, sedangkan $x-1$ berderajat satu, pembagiannya telah selesai. Dengan demikian,

$$
\boxed{P(x)=(x-1)(2x^2-x-9)+3.}
$$

Kita dapat memeriksa hasil tersebut dengan mengalikan kembali pembagi dan hasil bagi, kemudian menambahkan sisanya. Yang menarik, ternyata nilai sisa pembagian dapat diketahui tanpa melakukan pembagian bersusun sama sekali.

## Teorema sisa dan teorema faktor

### Menentukan sisa tanpa melakukan pembagian

Misalkan kita membagi sembarang polinomial $P(x)$ dengan polinomial linear $x-c$, dengan $c$ suatu konstanta. Berdasarkan teorema pembagian polinomial,

$$
P(x)=(x-c)Q(x)+R(x).
$$

Karena $x-c$ berderajat satu, sisanya harus berupa polinomial konstan atau nol. Jadi, kita dapat menuliskan $R(x)=r$, dengan $r$ suatu bilangan.

$$
P(x)=(x-c)Q(x)+r.
$$

Sekarang, apabila kita memasukkan $x=c$, suku yang memuat $Q(x)$ menjadi nol.

$$
\begin{aligned}
P(c)&=(c-c)Q(c)+r\\
&=r.
\end{aligned}
$$

Dengan demikian, sisa pembagian $P(x)$ oleh $x-c$ sama dengan nilai polinomial pada $x=c$. Inilah yang disebut teorema sisa (_Remainder Theorem_).

{{< theorem title="Remainder Theorem" >}}
Jika suatu polinomial $P(x)$ dibagi dengan $x-c$, sisa pembagiannya adalah $P(c)$. Dengan demikian, terdapat polinomial $Q(x)$ sedemikian rupa sehingga

$$
\boxed{P(x)=(x-c)Q(x)+P(c).}
$$

{{< /theorem >}}

Pada contoh pembagian sebelumnya, kita memperoleh sisa 3 setelah membagi $P(x)$ dengan $x-1$. Dengan menggunakan teorema sisa, kita cukup menghitung

$$
P(1)=2-3-8+12=3.
$$

Hasilnya sama. Jika yang ingin diketahui hanya sisa pembagian, substitusi ini jauh lebih praktis daripada melakukan pembagian bersusun.

### Menentukan faktor dari akar polinomial

Bagaimana jika kita menemukan suatu nilai $c$ yang menyebabkan $P(c)=0$? Berdasarkan teorema sisa, kita memperoleh

$$
P(x)=(x-c)Q(x).
$$

Dengan kata lain, $P(x)$ dapat dibagi oleh $x-c$ tanpa sisa. Hubungan inilah yang dinyatakan dalam teorema faktor (_Factor Theorem_).

{{< theorem title="Factor Theorem" >}}
Misalkan $P(x)$ merupakan suatu polinomial dan $c$ merupakan suatu bilangan dalam himpunan bilangan tempat koefisiennya berada. Polinomial $x-c$ merupakan faktor dari $P(x)$ jika dan hanya jika $P(c)=0$.

$$
\boxed{(x-c)\mid P(x)\iff P(c)=0.}
$$

{{< /theorem >}}

Notasi $(x-c)\mid P(x)$ dibaca sebagai "$x-c$ membagi $P(x)$", yaitu terdapat polinomial $Q(x)$ sehingga $P(x)=(x-c)Q(x)$. Adapun simbol $\iff$ berarti _jika dan hanya jika_ (_if and only if_). Simbol tersebut menyatakan bahwa hubungan berlaku dalam kedua arah.

Salah satu arah telah kita buktikan menggunakan teorema sisa: jika $P(c)=0$, maka $x-c$ merupakan faktor dari $P(x)$. Untuk membuktikan arah sebaliknya, misalkan $x-c$ merupakan faktor dari $P(x)$. Berdasarkan definisi faktor,

$$
P(x)=(x-c)Q(x).
$$

Dengan memasukkan $x=c$, diperoleh $P(c)=(c-c)Q(c)=0$. Jadi, kedua arah telah terbukti.

Bilangan $c$ yang memenuhi $P(c)=0$ disebut akar (_root_ atau _zero_) dari polinomial $P(x)$. Teorema faktor memberikan hubungan langsung antara akar dan faktor: apabila kita mengetahui salah satunya, kita juga mengetahui yang lain. Jika koefisiennya real dan $c$ juga real, secara geometris akar tersebut merupakan titik dengan absis $c$ tempat grafik $y=P(x)$ memotong atau menyinggung sumbu $x$.

Kita kembali pada polinomial di awal tulisan,

$$
P(x)=2x^3-3x^2-8x+12.
$$

Dengan memasukkan $x=2$, diperoleh

$$
P(2)=16-12-16+12=0.
$$

Tanpa perlu menebak bentuk faktorisasi polinomial tersebut, sekarang kita mengetahui bahwa $x-2$ merupakan salah satu faktornya. Untuk menentukan faktor yang tersisa, kita lakukan pembagian bersusun.

```text
                    2x^2     + x     - 6
        ________________________________
x - 2 |     2x^3  - 3x^2    - 8x    + 12
      |     2x^3  - 4x^2
      | --------------------------------
      |              x^2    - 8x    + 12
      |              x^2    - 2x
      |         ------------------------
      |                     - 6x    + 12
      |                     - 6x    + 12
      |                 ----------------
      |                                0
```

Hasil baginya adalah $2x^2+x-6$ dan sisanya nol. Jadi,

$$
\boxed{P(x)=(x-2)(2x^2+x-6).}
$$

Inilah faktorisasi yang muncul pada awal tulisan. Langkah yang diperlukan hanya menemukan nilai $c$ yang memenuhi $P(c)=0$, kemudian membagi $P(x)$ dengan $x-c$. Persoalan berikutnya adalah bagaimana menentukan nilai $c$ tersebut ketika kita belum mengetahui satu pun akar polinomial.

## Teorema akar rasional

Untuk polinomial berderajat dua, kita dapat menggunakan rumus kuadrat untuk menentukan akar-akarnya. Akan tetapi, jika polinomialnya berderajat tiga, empat, atau lebih tinggi, pencarian akar dapat menjadi lebih sulit. Apabila seluruh koefisiennya merupakan bilangan bulat, terdapat sebuah teorema yang dapat membantu kita membatasi bilangan rasional yang perlu diperiksa.

{{< theorem title="Rational Root Theorem" >}}
Misalkan

$$
P(x)=a_nx^n+\cdots+a_1x+a_0,
$$

dengan $n\geq1$, $a_n\neq0$, dan seluruh koefisiennya merupakan bilangan bulat. Jika $p/q$ merupakan akar rasional dari $P(x)$ yang dituliskan dalam bentuk pecahan paling sederhana, dengan $p,q\in\mathbb{Z}$, $q\gt0$, dan $p\neq0$, maka

$$
\boxed{p\mid a_0\qquad\text{dan}\qquad q\mid a_n.}
$$

Artinya, pembilang $p$ harus merupakan pembagi bilangan bulat dari suku konstanta $a_0$, sedangkan penyebut $q$ harus merupakan pembagi positif dari koefisien utama $a_n$.
{{< /theorem >}}

Dalam konteks bilangan bulat, notasi $p\mid a_0$ berarti $a_0=pk$ untuk suatu bilangan bulat $k$. Adapun notasi $p,q\in\mathbb{Z}$ berarti $p$ dan $q$ merupakan anggota himpunan bilangan bulat. Karena pecahan $p/q$ telah disederhanakan, faktor persekutuan terbesar antara $\lvert p\rvert$ dan $q$ adalah 1, yang dapat dituliskan sebagai $\gcd(\lvert p\rvert,q)=1$. Kedua bilangan tersebut disebut relatif prima (_coprime_).

Jika $a_0=0$, kita sudah mengetahui bahwa $x=0$ adalah salah satu akarnya. Untuk memperoleh daftar kandidat rasional yang berhingga, keluarkan faktor $x$ terlebih dahulu hingga polinomial yang tersisa memiliki suku konstanta bukan nol, atau hanya berupa konstanta.

### Pembuktian

Karena $p/q$ merupakan akar polinomial $P(x)$,

$$
P\left(\frac pq\right)=a_n\left(\frac pq\right)^n+\cdots+a_1\frac pq+a_0=0.
$$

Dengan mengalikan kedua ruas dengan $q^n$, kita menghilangkan seluruh penyebut dan memperoleh

$$
a_np^n+a_{n-1}p^{n-1}q+\cdots+a_1pq^{n-1}+a_0q^n=0.
$$

Seluruh suku selain $a_0q^n$ mengandung faktor $p$. Dengan memindahkan suku tersebut ke ruas yang berbeda, diperoleh

$$
a_0q^n=-p\left(a_np^{n-1}+\cdots+a_1q^{n-1}\right).
$$

Karena ekspresi di dalam tanda kurung merupakan bilangan bulat, kita mengetahui bahwa $p\mid a_0q^n$. Akan tetapi, $p$ dan $q$ relatif prima, sehingga $p$ juga relatif prima terhadap $q^n$. Akibatnya,

$$
p\mid a_0.
$$

Dengan cara yang serupa, seluruh suku selain $a_np^n$ mengandung faktor $q$. Jadi,

$$
a_np^n=-q\left(a_{n-1}p^{n-1}+\cdots+a_0q^{n-1}\right).
$$

Dari sini diperoleh $q\mid a_np^n$. Karena $q$ dan $p^n$ relatif prima, maka

$$
q\mid a_n.
$$

Kedua syarat pada teorema akar rasional telah terbukti.

{{< marginnote >}}
Langkah pembuktian tersebut menggunakan sifat keterbagian bilangan bulat yang dikenal sebagai generalisasi lemma Euclid: jika $u\mid vw$ dan $\gcd(\lvert u\rvert,\lvert v\rvert)=1$, maka $u\mid w$. Alasannya, tidak ada faktor prima dari $\lvert u\rvert$ yang terdapat pada $\lvert v\rvert$, sehingga seluruh faktor prima dari $\lvert u\rvert$, beserta pangkatnya, harus terdapat pada $w$ (untuk $w=0$, keterbagiannya langsung berlaku).
{{< /marginnote >}}

Perhatikan bahwa teorema ini hanya memberikan _syarat perlu_ bagi suatu bilangan rasional untuk menjadi akar. Apabila $p$ membagi $a_0$ dan $q$ membagi $a_n$, belum tentu $P(p/q)=0$. Kita masih perlu menguji kandidat tersebut dengan substitusi.

### Contoh mencari akar dan memfaktorkan polinomial

Kita akan mencoba memfaktorkan secara lengkap polinomial yang telah digunakan sebelumnya,

$$
P(x)=2x^3-3x^2-8x+12.
$$

Koefisien utamanya adalah 2 dan suku konstantanya adalah 12. Berdasarkan teorema akar rasional, kandidat pembilang dan penyebutnya adalah

$$
\begin{aligned}
p&=\pm1,\pm2,\pm3,\pm4,\pm6,\pm12,\\
q&=1,2.
\end{aligned}
$$

Setelah menyederhanakan seluruh kemungkinan pecahan $p/q$ dan menghilangkan kandidat yang sama, diperoleh

$$
\pm\frac12,\quad\pm1,\quad\pm\frac32,\quad\pm2,
\quad\pm3,\quad\pm4,\quad\pm6,\quad\pm12.
$$

Kita dapat mulai dari bilangan bulat yang relatif kecil. Sebagai contoh,

$$
\begin{aligned}
P(1)&=3,\\
P(-1)&=15,\\
P(2)&=0.
\end{aligned}
$$

Setelah menemukan satu akar, kita tidak perlu terus menguji seluruh kandidat pada polinomial berderajat tiga tersebut. Berdasarkan hasil pembagian bersusun sebelumnya,

$$
P(x)=(x-2)Q(x),
\qquad Q(x)=2x^2+x-6.
$$

Persoalan kita sekarang adalah menentukan akar dari $Q(x)$, yang hanya berderajat dua. Misalnya, dengan kembali menggunakan teorema akar rasional, kita dapat menguji kandidat $-2$,

$$
Q(-2)=2(4)-2-6=0.
$$

Maka $x+2$ merupakan faktor dari $Q(x)$. Kita dapat membagi $Q(x)$ dengan $x+2$.

```text
                      2x     - 3
        ________________________
x + 2 |     2x^2     + x     - 6
      |     2x^2    + 4x
      | ------------------------
      |             - 3x     - 6
      |             - 3x     - 6
      |         ----------------
      |                        0
```

Hasilnya adalah

$$
Q(x)=(x+2)(2x-3).
$$

Polinomial semula sekarang dapat dituliskan sebagai perkalian tiga polinomial linear,

$$
\boxed{P(x)=(x-2)(x+2)(2x-3).}
$$

Dari bentuk tersebut, kita mengetahui seluruh akarnya,

$$
x=2,\qquad x=-2,\qquad x=\frac32.
$$

Agar seluruh faktor linear memiliki koefisien utama 1, kita juga dapat menuliskan

$$
P(x)=2(x-2)(x+2)\left(x-\frac32\right).
$$

Perhatikan bahwa koefisien utama 2 tidak boleh dihilangkan. Jika dihilangkan, hasil perkaliannya bukan lagi polinomial semula, meskipun akar-akarnya tetap sama.

Untuk polinomial dengan koefisien rasional, teorema akar rasional juga dapat digunakan setelah seluruh koefisien dikalikan dengan kelipatan persekutuan penyebutnya. Perkalian polinomial dengan konstanta bukan nol tidak mengubah akar-akarnya.

Keterbatasan teorema ini adalah bahwa tidak semua polinomial dengan koefisien bulat memiliki akar rasional. Sebagai contoh, untuk $P(x)=x^2-2$, kandidat akar rasionalnya adalah $\pm1$ dan $\pm2$. Tidak satu pun kandidat tersebut memenuhi $P(x)=0$. Namun, polinomial tersebut tetap memiliki dua akar real, yaitu $\sqrt2$ dan $-\sqrt2$. Dengan demikian, apabila tidak ada kandidat yang memenuhi $P(x)=0$, kesimpulan kita hanya bahwa polinomial tersebut tidak memiliki akar rasional, bukan bahwa ia tidak memiliki akar sama sekali atau tidak dapat difaktorkan dalam bentuk apa pun.

## Teorema dasar aljabar

Sejauh ini, kita mengetahui bahwa setiap akar dapat digunakan untuk memperoleh satu faktor linear dan menurunkan derajat polinomial sebesar satu. Muncul pertanyaan yang lebih umum: apakah setiap polinomial bukan konstanta pasti memiliki akar sehingga proses tersebut dapat terus dilakukan?

Jawabannya bergantung pada himpunan bilangan yang kita gunakan. Perhatikan polinomial

$$
P(x)=x^2+1.
$$

Tidak terdapat bilangan real $x$ yang memenuhi $x^2+1=0$ karena kuadrat bilangan real selalu tak negatif. Akan tetapi, dalam himpunan bilangan kompleks kita mengenal bilangan imajiner $i$, dengan $i^2=-1$. Polinomial tersebut mempunyai akar $i$ dan $-i$, sehingga

$$
x^2+1=(x-i)(x+i).
$$

Dengan memperluas himpunan bilangan dari $\mathbb{R}$ ke $\mathbb{C}$, kita dapat memperoleh faktor-faktor linear yang sebelumnya tidak dapat ditemukan.

{{< theorem title="Fundamental Theorem of Algebra" >}}
Setiap polinomial bukan konstanta dengan koefisien kompleks memiliki setidaknya satu akar kompleks. Secara formal, jika $P\in\mathbb{C}[x]$ dan $\deg P\geq1$, maka

$$
\exists\,c\in\mathbb{C}\quad\text{sedemikian rupa sehingga}\quad P(c)=0.
$$

{{< /theorem >}}

Simbol $\exists$ berarti _terdapat_ (_there exists_). Pernyataan tersebut tidak berarti bahwa semua akar pasti bukan bilangan real. Bilangan real juga merupakan anggota himpunan bilangan kompleks, karena setiap bilangan real $a$ dapat dituliskan sebagai $a+0i$.

Dari teorema dasar aljabar dan teorema faktor, kita dapat menurunkan bentuk umum faktorisasi polinomial. Misalkan $P(x)$ berderajat $n$ dengan koefisien utama $a_n$. Teorema dasar aljabar menjamin bahwa terdapat suatu akar $c_1$. Berdasarkan teorema faktor,

$$
P(x)=(x-c_1)Q_1(x),\qquad\deg Q_1=n-1.
$$

Apabila $n-1\geq1$, teorema dasar aljabar kembali menjamin bahwa $Q_1(x)$ memiliki akar, misalnya $c_2$. Kita dapat menuliskan

$$
P(x)=(x-c_1)(x-c_2)Q_2(x),
$$

dengan $Q_2(x)$ berderajat $n-2$. Proses tersebut dapat diulangi hingga polinomial yang tersisa berderajat nol. Karena setiap faktor yang dikeluarkan memiliki koefisien utama 1, konstanta yang tersisa harus sama dengan koefisien utama polinomial semula, yaitu $a_n$. Jadi,

$$
\boxed{P(x)=a_n(x-c_1)(x-c_2)\cdots(x-c_n).}
$$

Bentuk tersebut sering dituliskan secara lebih ringkas menggunakan notasi perkalian $\prod$,

$$
P(x)=a_n\prod_{k=1}^{n}(x-c_k).
$$

Notasi $\prod$ memiliki fungsi yang serupa dengan notasi penjumlahan $\sum$, tetapi menyatakan perkalian dari seluruh suku yang bersangkutan.

### Mengapa setiap polinomial memiliki akar kompleks?

Pembuktian teorema dasar aljabar sedikit berbeda dari pembuktian teorema-teorema sebelumnya. Kita memerlukan beberapa konsep mengenai bilangan kompleks dan kontinuitas fungsi. Salah satu pembuktian dapat dikembangkan dari sifat modulus polinomial. Bagian ini dapat dilewati sementara apabila pembaca belum familiar dengan bilangan kompleks.

Misalkan $P(z)$ merupakan polinomial kompleks berderajat $n\geq1$. Kita menggunakan variabel $z$ untuk menekankan bahwa variabelnya dapat bernilai kompleks. Modulus $\lvert z\rvert$ merupakan jarak bilangan kompleks $z$ dari titik asal pada bidang kompleks.

Untuk $\lvert z\rvert$ yang cukup besar, suku utama $a_nz^n$ mendominasi suku-suku lainnya. Secara lebih formal, dengan menggunakan ketaksamaan segitiga,

$$
\frac{\lvert P(z)\rvert}{\lvert z\rvert^n}
\geq\lvert a_n\rvert-\sum_{j=0}^{n-1}\frac{\lvert a_j\rvert}{\lvert z\rvert^{n-j}}.
$$

Ketika $\lvert z\rvert\to\infty$, suku penjumlahan di ruas kanan menuju nol. Karena $\lvert a_n\rvert\gt0$, untuk $\lvert z\rvert$ yang cukup besar ruas kanan setidaknya sebesar $\lvert a_n\rvert/2$. Dengan demikian,

$$
\lvert P(z)\rvert\to\infty\qquad\text{ketika}\qquad\lvert z\rvert\to\infty.
$$

Fungsi real $\lvert P(z)\rvert$ bersifat kontinu. Kita dapat memilih cakram tertutup yang cukup besar, berpusat di titik asal, sehingga di luarnya $\lvert P(z)\rvert\gt\lvert P(0)\rvert$. Di dalam cakram tersebut, teorema nilai ekstrem menjamin bahwa fungsi kontinu mencapai nilai minimumnya. Karena nilai di luar cakram lebih besar daripada nilai di titik asal, minimum tersebut juga merupakan minimum global. Misalkan minimum itu tercapai pada $z=z_0$.

Jika $P(z_0)=0$, teorema telah terbukti. Sekarang kita andaikan sebaliknya, yaitu $P(z_0)\neq0$, dan akan menunjukkan bahwa pengandaian tersebut bertentangan dengan sifat minimum global tadi.

Dengan menyatakan $z=z_0+w$ dan mengembangkan polinomial dalam pangkat $w$, kita dapat menuliskan

$$
P(z_0+w)=b_0+b_kw^k+b_{k+1}w^{k+1}+\cdots+b_nw^n,
$$

dengan $b_0=P(z_0)\neq0$, dan $k\geq1$ merupakan pangkat positif terkecil yang koefisiennya tidak nol. Bagi kedua ruas dengan $b_0$, sehingga

$$
\frac{P(z_0+w)}{b_0}=1+\frac{b_k}{b_0}w^k+E(w),
$$

dengan $E(w)$ memuat suku-suku berpangkat lebih tinggi daripada $k$. Jika $\lvert w\rvert=t\leq1$, terdapat konstanta $M\geq0$ sedemikian rupa sehingga

$$
\lvert E(w)\rvert\leq Mt^{k+1}.
$$

Kita dapat mengambil $M$ sebagai jumlah modulus koefisien suku-suku berpangkat lebih tinggi daripada $k$ setelah dibagi dengan $b_0$. Jika tidak ada suku semacam itu, ambil $M=0$.

Dalam bidang kompleks, arah $w$ dapat dipilih sedemikian rupa sehingga suku $\frac{b_k}{b_0}w^k$ merupakan bilangan real negatif. Untuk melihatnya, tuliskan $b_k/b_0=Ae^{i\phi}$, dengan $A=\lvert b_k/b_0\rvert\gt0$ dan $\phi$ sudut fase. Pilih

$$
w=te^{i(\pi-\phi)/k},
$$

sehingga

$$
\frac{b_k}{b_0}w^k=-At^k.
$$

Notasi $e^{i\theta}=\cos\theta+i\sin\theta$ menyatakan bilangan kompleks bermodulus satu dengan sudut fase $\theta$. Untuk $t\gt0$ yang cukup kecil sehingga $At^k\lt1$ dan $Mt\lt A$, berlaku

$$
\begin{aligned}
\frac{\lvert P(z_0+w)\rvert}{\lvert b_0\rvert}
&=\lvert1-At^k+E(w)\rvert\\
&\leq1-At^k+Mt^{k+1}\\
&=1-t^k(A-Mt)\\
&\lt1.
\end{aligned}
$$

Dengan demikian, $\lvert P(z_0+w)\rvert\lt\lvert P(z_0)\rvert$. Ini bertentangan dengan asumsi bahwa $z_0$ merupakan titik tempat modulus polinomial mencapai minimum globalnya. Pengandaian $P(z_0)\neq0$ harus ditolak, sehingga $P(z_0)=0$. Jadi, setidaknya terdapat satu akar kompleks.

Bagian penting dari pembuktian ini adalah kebebasan memilih arah $w$ di bidang kompleks. Jika kita hanya mengizinkan $w$ berupa bilangan real, arah yang diperlukan untuk memperkecil modulus polinomial belum tentu tersedia.

### Akar berulang dan batas faktorisasi

Teorema dasar aljabar sering pula dinyatakan sebagai berikut: suatu polinomial berderajat $n$ memiliki tepat $n$ akar kompleks apabila dihitung menurut multiplisitasnya. Artinya, akar yang muncul lebih dari satu kali harus diperhitungkan sebanyak kemunculannya sebagai faktor.

Sebagai contoh,

$$
P(x)=x^3+x^2-x-1=(x+1)^2(x-1).
$$

Polinomial ini berderajat tiga, tetapi hanya memiliki dua akar yang berbeda, yaitu $-1$ dan 1. Akar $-1$ memiliki multiplisitas dua, sedangkan akar 1 memiliki multiplisitas satu.

Secara umum, suatu akar $c$ memiliki multiplisitas $m$ apabila

$$
P(x)=(x-c)^mQ(x),\qquad Q(c)\neq0,
$$

dengan $m$ merupakan bilangan bulat positif. Syarat $Q(c)\neq0$ penting karena jika $Q(c)=0$, kita masih dapat mengeluarkan satu faktor $x-c$ lagi. Polinomial bukan nol berderajat $n$ juga tidak mungkin memiliki lebih dari $n$ akar berbeda. Jika $c_1$ dan $c_2$ merupakan dua akar berbeda, dari $P(x)=(x-c_1)Q(x)$ diperoleh $0=(c_2-c_1)Q(c_2)$. Karena $c_2-c_1\neq0$, maka $Q(c_2)=0$. Jadi, setelah faktor $x-c_1$ dikeluarkan, akar $c_2$ masih terdapat pada hasil bagi. Argumen tersebut berlaku untuk setiap akar yang berbeda, sedangkan setiap pembagian mengurangi derajat polinomial sebesar satu.

Untuk polinomial berkoefisien real, akar kompleks bukan real selalu muncul secara berpasangan sebagai sekawan kompleks (_complex conjugates_), dengan multiplisitas yang sama. Jika $z=a+bi$ merupakan akar, maka $\bar z=a-bi$ juga merupakan akar. Hal ini mengikuti sifat

$$
P(\bar z)=\overline{P(z)}=\bar 0=0,
$$

karena seluruh koefisien $P$ real. Kesamaan multiplisitasnya dapat dilihat dengan mengambil sekawan kompleks pada seluruh koefisien faktorisasi $P(x)=(x-z)^mQ(x)$: kita memperoleh faktor $(x-\bar z)^m$ dengan hasil bagi yang tidak nol pada $\bar z$. Sepasang faktor kompleks tersebut dapat dikalikan menjadi satu faktor kuadrat berkoefisien real,

$$
\begin{aligned}
(x-z)(x-\bar z)&=(x-a-bi)(x-a+bi)\\
&=(x-a)^2+b^2.
\end{aligned}
$$

Jika $b\neq0$, faktor kuadrat tersebut tidak dapat difaktorkan lagi menjadi faktor linear berkoefisien real. Dengan demikian, setiap polinomial berkoefisien real dapat difaktorkan menjadi perkalian faktor-faktor linear dan faktor-faktor kuadrat yang tidak memiliki akar real, beserta suatu konstanta bukan nol.

Teorema dasar aljabar menjamin keberadaan akar kompleks, tetapi tidak secara langsung memberikan algoritma untuk menghitung semua akar tersebut secara eksak. Dalam perhitungan fisika dan numerik, sering kali kita harus menggunakan metode pendekatan untuk menentukan akar suatu polinomial. Namun, perlu dibedakan antara mencari akar secara umum dan menghitung limit pada suatu titik tertentu. Untuk keperluan yang terakhir, kita sering kali tidak perlu mengetahui seluruh akar polinomial.

## Penerapan dalam menghitung limit

Kita kembali pada persoalan yang diberikan di awal tulisan,

$$
\lim_{x\to2}\frac{2x^3-3x^2-8x+12}{x-2}.
$$

Sekarang kita memiliki dasar yang jelas untuk menyelesaikannya. Karena pembilang bernilai nol pada $x=2$, teorema faktor menjamin bahwa pembilang memiliki faktor $x-2$. Dari pembagian bersusun, kita telah memperoleh

$$
2x^3-3x^2-8x+12=(x-2)(2x^2+x-6).
$$

Untuk $x\neq2$, kita dapat menyederhanakan pecahan tersebut menjadi

$$
\frac{(x-2)(2x^2+x-6)}{x-2}=2x^2+x-6.
$$

Karena polinomial merupakan fungsi kontinu, limitnya dapat dihitung dengan substitusi langsung,

$$
\begin{aligned}
\lim_{x\to2}\frac{2x^3-3x^2-8x+12}{x-2}
&=\lim_{x\to2}(2x^2+x-6)\\
&=2(2)^2+2-6\\
&=\boxed{4}.
\end{aligned}
$$

Perlu diperhatikan bahwa penyederhanaan pecahan tidak membuat fungsi semula terdefinisi pada $x=2$. Kita hanya membatalkan faktor $x-2$ untuk nilai $x\neq2$. Hal tersebut cukup untuk menghitung limit karena limit berkaitan dengan perilaku fungsi ketika $x$ mendekati suatu titik, bukan dengan nilai fungsi tepat di titik tersebut.

### Bagaimana jika terdapat lebih dari satu faktor yang sama?

Sebagai contoh lain, perhatikan

$$
\lim_{x\to-1}\frac{x^3+x^2-x-1}{x^2+2x+1}.
$$

Substitusi $x=-1$ kembali menghasilkan bentuk tak tentu $0/0$. Misalkan pembilang dan penyebut masing-masing kita nyatakan sebagai $P(x)$ dan $S(x)$. Karena $P(-1)=S(-1)=0$, teorema faktor menjamin bahwa keduanya memiliki faktor $x+1$. Kita tidak perlu mengingat identitas kuadrat sempurna atau rumus faktorisasi lainnya untuk mengetahui hal tersebut.

Pembagian bersusun untuk pembilang memberikan

```text
                     x^2    + 0x     - 1
        ________________________________
x + 1 |      x^3   + x^2     - x     - 1
      |      x^3   + x^2
      | --------------------------------
      |                      - x     - 1
      |                      - x     - 1
      |                 ----------------
      |                                0
```

sehingga $P(x)=(x+1)(x^2-1)$. Hasil pembagian $x^2-1$ masih bernilai nol pada $x=-1$. Maka, berdasarkan teorema faktor, kita dapat membaginya sekali lagi dengan $x+1$.

```text
                       x     - 1
        ________________________
x + 1 |      x^2    + 0x     - 1
      |      x^2     + x
      | ------------------------
      |              - x     - 1
      |              - x     - 1
      |         ----------------
      |                        0
```

Dengan demikian, $P(x)=(x+1)^2(x-1)$. Adapun pembagian penyebut memberikan

```text
                       x     + 1
        ________________________
x + 1 |      x^2    + 2x     + 1
      |      x^2     + x
      | ------------------------
      |                x     + 1
      |                x     + 1
      |         ----------------
      |                        0
```

Jadi, $S(x)=(x+1)^2$. Setelah membatalkan faktor yang sama untuk $x\neq-1$, diperoleh

$$
\begin{aligned}
\lim_{x\to-1}\frac{P(x)}{S(x)}
&=\lim_{x\to-1}\frac{(x+1)^2(x-1)}{(x+1)^2}\\
&=\lim_{x\to-1}(x-1)\\
&=\boxed{-2}.
\end{aligned}
$$

Dari contoh ini, kita mengetahui bahwa multiplisitas akar perlu diperhatikan ketika menghitung limit. Apabila setelah satu kali pembagian hasil substitusinya masih berupa $0/0$, kita dapat kembali memeriksa apakah pembilang dan penyebut masih memiliki faktor yang sama.

### Hubungan antara multiplisitas akar dan nilai limit

Secara umum, misalkan $P(x)$ dan $S(x)$ merupakan dua polinomial real bukan nol, dan kita hendak menghitung

$$
\lim_{x\to c}\frac{P(x)}{S(x)},
$$

dengan $P(c)=S(c)=0$. Melalui penerapan teorema faktor secara berulang, kita dapat menuliskan

$$
\begin{aligned}
P(x)&=(x-c)^mA(x),\\
S(x)&=(x-c)^nB(x),
\end{aligned}
$$

dengan $A(c)\neq0$ dan $B(c)\neq0$. Bilangan bulat positif $m$ dan $n$ menyatakan multiplisitas akar $c$ pada pembilang dan penyebut.

Untuk $x$ yang cukup dekat dengan $c$, tetapi tidak sama dengan $c$, berlaku

$$
\frac{P(x)}{S(x)}=(x-c)^{m-n}\frac{A(x)}{B(x)}.
$$

Karena $A(x)$ dan $B(x)$ kontinu serta $B(c)\neq0$, kita mengetahui bahwa

$$
\lim_{x\to c}\frac{A(x)}{B(x)}=\frac{A(c)}{B(c)}\neq0.
$$

Dengan demikian, perilaku limit ditentukan oleh selisih multiplisitas $m-n$.

- Jika $m\gt n$, terdapat faktor $(x-c)$ dengan pangkat positif yang masih tersisa pada pembilang. Limitnya bernilai nol.
- Jika $m=n$, seluruh faktor $(x-c)$ saling membatalkan. Limitnya bernilai $A(c)/B(c)$.
- Jika $m\lt n$, masih terdapat faktor $(x-c)$ pada penyebut. Magnitudo pecahan menuju tak hingga sehingga tidak terdapat limit real berhingga. Limit dua sisinya dapat berupa $+\infty$ atau $-\infty$, atau tidak ada karena limit dari kiri dan kanan berbeda tanda.

Sebagai contoh untuk kemungkinan terakhir,

$$
\frac{x^2-1}{(x-1)^2}=\frac{x+1}{x-1},\qquad x\neq1.
$$

Ketika $x$ mendekati 1 dari kiri, penyebut mendekati nol melalui nilai-nilai negatif, sedangkan pembilang mendekati 2. Limitnya adalah $-\infty$. Sebaliknya, ketika $x$ mendekati 1 dari kanan, limitnya adalah $+\infty$. Oleh karena itu, limit dua sisinya tidak ada.

Jadi, bentuk tak tentu $0/0$ tidak selalu menghasilkan suatu bilangan berhingga. Yang menentukan perilaku limit adalah bagaimana pembilang dan penyebut masing-masing mendekati nol.

### Hubungan dengan definisi turunan

Salah satu alasan mengapa persoalan semacam ini menarik bagi mahasiswa fisika adalah karena kita cukup sering menjumpai bentuk limit tersebut dalam definisi turunan. Misalkan posisi suatu partikel sebagai fungsi waktu diberikan oleh $s(t)$, dengan $s(t)$ merupakan polinomial. Kecepatan sesaat pada waktu $t$ didefinisikan sebagai

$$
v(t)=\lim_{h\to0}\frac{s(t+h)-s(t)}{h},
$$

dengan $h$ menyatakan selang waktu bertanda. Jika kita memandang $t$ sebagai nilai yang tetap, pembilang merupakan polinomial dalam variabel $h$ yang dapat kita nyatakan sebagai

$$
F(h)=s(t+h)-s(t).
$$

Jelas bahwa $F(0)=s(t)-s(t)=0$. Berdasarkan teorema faktor, $F(h)$ pasti memiliki faktor $h$. Oleh karena itu, terdapat polinomial $Q(h)$ sehingga

$$
F(h)=hQ(h).
$$

Dengan demikian,

$$
v(t)=\lim_{h\to0}Q(h)=Q(0).
$$

Sebagai contoh, untuk gerak dengan percepatan konstan $a$, kecepatan awal $v_0$, dan posisi awal $s_0$,

$$
s(t)=s_0+v_0t+\frac12at^2.
$$

Dengan mengembangkan pembilang limit, diperoleh

$$
\begin{aligned}
s(t+h)-s(t)&=v_0h+ath+\frac12ah^2\\
&=h\left(v_0+at+\frac12ah\right).
\end{aligned}
$$

Setelah membagi dengan $h$ untuk $h\neq0$ dan mengambil limitnya,

$$
\begin{aligned}
v(t)&=\lim_{h\to0}\left(v_0+at+\frac12ah\right)\\
&=\boxed{v_0+at}.
\end{aligned}
$$

Hasilnya tentu sudah familiar dalam kinematika. Yang ingin saya perhatikan di sini adalah bahwa keberadaan faktor $h$ pada pembilang bukan suatu kebetulan akibat bentuk persamaan gerak yang kita pilih. Selama $s(t)$ merupakan polinomial, keberadaan faktor tersebut dijamin oleh teorema faktor. Untuk fungsi yang bukan polinomial, kita memerlukan argumen lain guna memastikan bahwa limit yang mendefinisikan turunan tersebut ada.

## Perlukah menghafal rumus faktorisasi?

Identitas aljabar seperti $x^2-c^2=(x-c)(x+c)$ tentu berguna untuk mempercepat perhitungan. Namun, kita tidak harus mengingat setiap identitas untuk dapat memfaktorkan suatu polinomial. Misalkan kita lupa bagaimana memfaktorkan $x^4-c^4$. Kita masih mengetahui bahwa polinomial tersebut bernilai nol pada $x=c$. Teorema faktor menjamin adanya faktor $x-c$, dan pembagian polinomial akan memberikan

$$
x^4-c^4=(x-c)(x^3+cx^2+c^2x+c^3).
$$

Dari sini, bahkan tanpa menghafal identitas selisih pangkat empat, kita dapat langsung menghitung

$$
\begin{aligned}
\lim_{x\to c}\frac{x^4-c^4}{x-c}
&=\lim_{x\to c}(x^3+cx^2+c^2x+c^3)\\
&=\boxed{4c^3}.
\end{aligned}
$$

Argumen tersebut juga berlaku untuk pangkat bulat positif lainnya. Dengan melakukan pembagian bersusun terhadap $x^n-c^n$ oleh $x-c$, atau dengan mengalikan kembali hasil bagi berikut, kita memperoleh identitas

$$
x^n-c^n=(x-c)\sum_{j=0}^{n-1}c^jx^{n-1-j}.
$$

Seluruh suku di tengah hasil perkalian saling menghilangkan, sehingga hanya tersisa $x^n$ dan $-c^n$. Akibatnya,

$$
\lim_{x\to c}\frac{x^n-c^n}{x-c}=nc^{n-1},\qquad n\geq1.
$$

Untuk $n=1$, hasilnya adalah 1, termasuk ketika $c=0$. Persamaan tersebut merupakan aturan turunan fungsi pangkat untuk pangkat bulat positif, yang diperoleh dari pembagian polinomial dan definisi turunan.

Dari seluruh pembahasan ini, ada perbedaan penting antara mencari akar polinomial dan menghitung limit. Jika tujuannya adalah memfaktorkan polinomial secara lengkap, kita mungkin perlu mencari akar dengan teorema akar rasional atau metode lain. Teorema dasar aljabar kemudian menjelaskan mengapa faktorisasi menjadi faktor linear selalu mungkin apabila kita bekerja dalam himpunan bilangan kompleks.

Namun, apabila kita hanya ingin menghitung limit berbentuk $0/0$ pada suatu titik $x=c$, nilai $c$ itu sendiri sudah merupakan akar pembilang dan penyebut (untuk bentuk rasional polinomial). Kita tidak perlu mencari akar yang lain. Cukup gunakan teorema faktor, lakukan pembagian dengan $x-c$, dan ulangi bila diperlukan. Bagi saya, memahami hubungan ini jauh lebih berguna daripada berusaha mengingat berbagai bentuk faktorisasi secara terpisah.

## Latihan

1. Gunakan teorema sisa untuk menentukan sisa pembagian $x^4-3x^2+2x+5$ oleh $x+2$. Periksa hasilnya dengan pembagian bersusun. Ingat untuk menuliskan suku berkoefisien nol jika diperlukan agar posisi setiap pangkat tetap jelas.
2. Diketahui $P(x)=x^3+kx^2-4x+6$. Tentukan nilai $k$ sedemikian rupa sehingga $x-2$ merupakan faktor dari $P(x)$.
3. Gunakan teorema akar rasional dan pembagian bersusun untuk memfaktorkan $2x^3+x^2-8x-4$ secara lengkap.
4. Faktorkan $x^4-1$ dalam himpunan bilangan real dan dalam himpunan bilangan kompleks. Tentukan seluruh akarnya beserta multiplisitas masing-masing.
5. Tanpa menggunakan identitas faktorisasi yang telah dihafal, hitung $\displaystyle\lim_{x\to-1}\frac{x^3+2x^2-x-2}{x+1}$.
6. Tentukan limit dua sisi berikut dengan membandingkan multiplisitas akar pembilang dan penyebut. Jika limit dua sisinya tidak ada, tentukan limit dari kiri dan kanan.

   $$
   \begin{aligned}
   &\text{(a)}\quad\lim_{x\to2}\frac{x^3-6x^2+12x-8}{x^2-4x+4},\\[4pt]
   &\text{(b)}\quad\lim_{x\to2}\frac{x^2-4x+4}{x^3-6x^2+12x-8},\\[4pt]
   &\text{(c)}\quad\lim_{x\to2}\frac{x^2-4x+4}{x^4-8x^3+24x^2-32x+16}.
   \end{aligned}
   $$
