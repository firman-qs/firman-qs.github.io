+++
title = "Euler-Lagrange Equation"
date = "2023-12-11"
description = "Little derivation of Euler-Lagrange equation"
tags = ["classicalmechanics"]
subtitle = "Dari variasi lintasan menuju kondisi stasioner"
content_language = "id"
+++

## Fungsional dan titik ujung

Kita akan memulai dengan $S$ sebagai fungsional yang didefinisikan oleh integral dari fungsi $f[...]$

$$
S = \int_{x_1}^{x_2} \mathrm{d}x~f[y(x), y'(x), x] \tag{1}
$$

di mana $y(x)$ adalah kurva yang belum diketahui, yang menghubungkan ($x_1, y_1$) dan ($x_2, y_2$), sehingga

$$
y(x_1) = y_1 ~~~\text{and}~~~ y(x_2) = y_2\tag{2}
$$

Di antara semua kemungkinan kurva yang memenuhi Persamaan (2), kita harus
mencari satu kurva yang meminimumkan (atau memaksimumkan, atau setidaknya
stasionar) integral $S$. Perhatikan bahwa fungsi $f[...]$ pada Persamaan
(1) adalah fungsi dari tiga variabel (argumen pertama dan kedua mengikuti fungsi $y$ dan turunannya). Namun, karena integral mengikuti lintasan $y=y(x)$, integrand
$f[y(x),y'(x), x]$ adalah fungsi dari satu variabel $x$.

## Memvariasikan lintasan

Jika kita menuliskan solusi yang kita inginkan (yaitu kurva yang membuat $S$ minimum)
sebagai $y = y(x)$ maka integral $S$ dalam Persamaan (1) pada $y=y(x)$ nilainya
kurang dari sembarang kurva $y=Y(x)$ di mana

$$
Y(x)=y(x) + \eta(x)\tag{3}
$$

dengan $\eta(x)$ adalah _bump_ atau simpangan antara kurva $y(x)$ dengan $Y(x)$.
Karena kedua titik ujung tetap,{{< marginnote >}}Kurva $Y(x)$ dan $y(x)$ melewati titik awal dan akhir yang sama. Karena itu variasinya harus nol di kedua titik ujung.{{< /marginnote >}} $\eta(x)$ harus memenuhi

$$
\eta(x_1)=\eta(x_2)=0\tag{4}
$$

Tentu ada banyak (tak-hingga) pilihan untuk $\eta(x)$, misalnya, kita bisa memilih
$\eta = (x-x_1)(x_2-x)$ atau $\eta(x)=\sin[\pi(x-x_1)/(x_2-x_1)]$

{{< widefigure src="/images/euler-lagrange/variations.svg" alt="Beberapa kurva dengan titik awal dan akhir yang sama." title="Variasi dengan titik ujung tetap." caption="Kurva y(x) dibandingkan dengan kurva tetangga y(x) + αη(x). Semua variasi mempertahankan kedua titik ujung." >}}

Integral $S$ yang dilakukan di sepanjang kurva $Y(x)$ harus lebih besar dibandingkan
ketika diambil pada kurva $y(x)$. Untuk menyatakan persyaratan ini, saya akan
memperkenalkan parameter $\alpha$ dan mendefinisikan ulang $Y(x)$  sebagai

$$
Y(x)=y(x)+\alpha \eta(x)\tag{5}
$$

Sekarang, integral $S$ yang diambil pada kurva $Y(x)$ bergantung pada parameter $\alpha$,
sehingga saya dapat menyebutnya $S(\alpha)$. Kurva target kita, yaitu $y(x)$ didapatkan
melalui Persamaan (5) dengan men-set $\alpha =0$. Untuk melakukan ini, kita hanya perlu
memeriksa $\mathrm{d}S/\mathrm{d}\alpha = 0$ ketika $\alpha=0$.

## Kondisi stasioner

Secara detail, integral $S(\alpha)$ adalah sebagai berikut:

{{< wide label="Derivasi Euler–Lagrange" >}}
$$
\begin{aligned}
S(\alpha) &= \int_{x_1}^{x_2}\mathrm{d}x\ f(Y, Y', x) \\
          &= \int_{x_1}^{x_2}\mathrm{d}x\ f(y+\alpha \eta, y'+\alpha \eta', x)
\end{aligned}
\tag{6}
$$
{{< /wide >}}

Untuk mendiferensialkan Persamaan (6) terhadap $\alpha$, kita harus melakukan
$\partial f/\partial \alpha$. Karena $\alpha$ muncul pada dua argumen dari $f$,
maka $\partial f/\partial \alpha$ akan memberikan dua suku:

$$
\frac{\partial}{\partial \alpha} f(y+\alpha \eta, y'+\alpha\eta', x) = \eta \frac{\partial f}{\partial y} + \eta'\frac{\partial f}{\partial y'},
$$

dan untuk $\mathrm{d}S/\mathrm{d}\alpha$ yang harus sama dengan nol, maka

$$
\frac{\mathrm{d}S}{\mathrm{d}\alpha} = \int_{x_1}^{x_2}\mathrm{d}x\ \frac{\partial f}{\partial \alpha} = \int_{x_1}^{x_2}\mathrm{d}x\ \left(
\eta \frac{\partial f}{\partial y}+\eta'\frac{\partial f}{\partial y'}\tag{7}
\right) = 0.
$$

Kondisi ini harus benar, untuk sembarang $\eta(x)$ yang memenuhi Persamaan (4).

## Integrasi parsial

Jika kita menuliskan suku kedua pada ruas kanan dengan integrasi parsial maka,

{{< wide label="Derivasi Euler–Lagrange" >}}
$$
\int_{x_1}^{x_2}\mathrm{d}x\ \eta'(x)\frac{\partial f}{\partial y'} =
\left[\eta(x)\frac{\partial f}{\partial y'}\right]_{x_1}^{x_2} - \int_{x_1}^{x_2}\mathrm{d}x\ \eta(x)\frac{\mathrm{d}}{\mathrm{d}x}
\left(\frac{\partial f}{\partial y'}\right)
$$
{{< /wide >}}

Karena kondisi Persamaan (4), suku pertama pada ruas kanan sama dengan nol, sehingga

$$
\int_{x_1}^{x_2}\mathrm{d}x\ \eta'(x)\frac{\partial f}{\partial y'} = -
\int_{x_1}^{x_2}\mathrm{d}x\ \eta(x)\frac{\mathrm{d}}{\mathrm{d}x}
\left(\frac{\partial f}{\partial y'}\right).\tag{8}
$$

## Persamaan Euler–Lagrange

Dengan mensubstitusi Persamaan (8) ke (7), didapatkan

$$
\int_{x_1}^{x_2}\mathrm{d}x\ \eta(x) \left(
\frac{\partial f}{\partial y}-\frac{\mathrm{d}}{\mathrm{d}x}\frac{\partial f}{\partial y'}
\right)=0.
$$

Kondisi di atas harus dipenuhi untuk sembarang fungsi $\eta(x)$. Sehingga,
faktor di dalam suku di dalam tanda kurung besar harus sama dengan nol.

{{< wide label="Persamaan Euler–Lagrange" >}}
$$
\frac{\partial f}{\partial y}-\frac{\mathrm{d}}{\mathrm{d}x}\frac{\partial f}{\partial y'} = 0.\tag{Persamaan Euler-Lagrange}
$$

{{< /wide >}}
