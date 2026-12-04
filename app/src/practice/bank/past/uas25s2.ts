import type { PastPaper } from '../../../types'
const r = String.raw

const LONDON = ['london', 'london dispersion', 'london dispersion force', 'london dispersion forces', 'london force', 'london forces', 'dispersion', 'dispersion force', 'dispersion forces', 'gaya london', 'gaya dispersi', 'gaya dispersi london', 'dispersi', 'dispersi london', 'induced dipole', 'instantaneous dipole-induced dipole', 'dipol sesaat']
const DIPOLE = ['dipole-dipole', 'dipole–dipole', 'dipole dipole', 'dipole-dipole force', 'dipole-dipole forces', 'dipole-dipole interaction', 'dipole-dipole attraction', 'dipol-dipol', 'dipol–dipol', 'dipol dipol', 'gaya dipol-dipol', 'interaksi dipol-dipol', 'permanent dipole']
const HBOND = ['hydrogen bond', 'hydrogen bonds', 'hydrogen bonding', 'h-bond', 'h-bonding', 'h bond', 'h bonding', 'ikatan hidrogen', 'hidrogen', 'hydrogen']

export const paper: PastPaper = {
  id: 'uas-2025-s2', year: 2025, title: 'Final (UAS) 2025 · Session 2', titleId: 'UAS 2025 · Sesi 2', date: '15 Dec 2025', minutes: 120,
  constants: r`**Data printed on page 1 of the paper**

- $R = 0.082\ \text{L·atm·mol}^{-1}\text{K}^{-1} = 8.314\ \text{J·mol}^{-1}\text{K}^{-1}$; $R_H = 109678\ \text{cm}^{-1}$; $c = 3.0\times10^{8}\ \text{m·s}^{-1}$; $h = 6.63\times10^{-34}\ \text{J·s}$
- $V = \tfrac43\pi r^3$; $\;n\lambda = 2d\sin\theta$; $\;\ln\dfrac{P_2}{P_1} = \dfrac{\Delta H_{vap}}{R}\left(\dfrac1{T_1} - \dfrac1{T_2}\right)$; $\;E = \dfrac{hc}{\lambda}$; $\;\dfrac1\lambda = R_H Z^2\left(\dfrac1{n_1^2} - \dfrac1{n_2^2}\right)$
- $1\ \text{m} = 10^{9}\ \text{nm} = 10^{10}\ \text{Å} = 10^{12}\ \text{pm}$
- A periodic table (groups 1–18) with atomic masses, e.g. H 1.008, C 12.01, N 14.01, O 16.00, F 19.00, Na 22.99, S 32.06, Fe 55.85, Pt 195.08, Au 196.97, Hg 200.59, Ir 192.22.

Six problems, 8 pages, 120 minutes; calculators allowed. Marks are shown after each part and add up to 100. Numerical answers without working score 0.`,
  constantsId: r`**BERBAGAI DATA (halaman 1)**

- $R = 0{,}082\ \text{L·atm·mol}^{-1}\text{K}^{-1} = 8{,}314\ \text{J·mol}^{-1}\text{K}^{-1}$; $R_H = 109678\ \text{cm}^{-1}$; $c = 3{,}0\times10^{8}\ \text{m·s}^{-1}$; $h = 6{,}63\times10^{-34}\ \text{J·s}$
- $V = \tfrac43\pi r^3$; $\;n\lambda = 2d\sin\theta$; $\;\ln\dfrac{P_2}{P_1} = \dfrac{\Delta H_{vap}}{R}\left(\dfrac1{T_1} - \dfrac1{T_2}\right)$; $\;E = \dfrac{hc}{\lambda}$; $\;\dfrac1\lambda = R_H Z^2\left(\dfrac1{n_1^2} - \dfrac1{n_2^2}\right)$
- $1\ \text{m} = 10^{9}\ \text{nm} = 10^{10}\ \text{Å} = 10^{12}\ \text{pm}$
- Tabel periodik (golongan 1–18) dengan massa atom, mis. H 1,008, C 12,01, N 14,01, O 16,00, F 19,00, Na 22,99, S 32,06, Fe 55,85, Pt 195,08, Au 196,97, Hg 200,59, Ir 192,22.

Enam soal, 8 halaman, 120 menit; boleh memakai kalkulator. Nilai tiap bagian tertulis di akhir soal dan berjumlah 100. Jawaban numerik tanpa bukti perhitungan dinilai 0.`,
  note: 'Answer key: student-written solutions, checked and corrected for this site.',
  problems: [
    /* ───────────────────────── Problem 1 ───────────────────────── */
    {
      n: 1, points: 19,
      intro: r`Below is the emission spectrum of a one-electron, hydrogen-like species in the gas phase. Every line in the spectrum comes from an electron transition from an excited state down to the **first excited state**.

*Figure: a line spectrum with wavelength increasing to the right. The longest-wavelength line stands alone at the far right; moving left, the next line is labelled **X**, the one after that **Y**, and further left the lines crowd together into a dark band (the series limit).*

Later parts use the four orbital pictures at the bottom of the figure: (1) a red sphere; (2) a yellow/orange shape with two lobes along the z axis; (3) a blue shape with two lobes along z and a ring (torus) around the middle in the xy plane; (4) a green shape with two lobes along z and two rings, one above and one below the xy plane.`,
      introId: r`Berikut adalah spektrum emisi spesi berelektron tunggal mirip atom hidrogen dalam fase gas. Seluruh spektrum merupakan transisi elektron dari keadaan tereksitasi ke keadaan eksitasi pertama.

*Gambar: spektrum garis dengan panjang gelombang bertambah ke kanan. Garis dengan panjang gelombang terbesar berdiri sendiri di paling kanan; bergerak ke kiri, garis berikutnya berlabel **X**, lalu **Y**, dan lebih ke kiri garis-garis makin rapat menjadi pita gelap (limit deret).*

Bagian selanjutnya memakai empat gambar orbital di bagian bawah: (1) bola merah; (2) bentuk kuning/jingga dengan dua cuping sepanjang sumbu z; (3) bentuk biru dengan dua cuping sepanjang z dan sebuah cincin (torus) di bidang xy; (4) bentuk hijau dengan dua cuping sepanjang z dan dua cincin, satu di atas dan satu di bawah bidang xy.`,
      parts: [
        {
          id: 'u25s2-1a', lecture: 'L7', topic: 'Line spectra & Bohr', source: 'past', difficulty: 1,
          past: { paper: 'uas-2025-s2', label: '1A', points: 4 },
          kind: 'short',
          stem: r`Give the upper shell ($n_2$) and the lower shell ($n_1$) of the transitions that produce the second line (X) and the third line (Y).`,
          blanks: [
            { label: 'X: n₂', type: 'number', accept: ['4'], tol: { abs: 0 }, wrong: [{ match: '3', msg: '3 → 2 is the first line: the lone line at the far right (longest wavelength, smallest energy gap). X is the next one.' }] },
            { label: 'X: n₁', type: 'number', accept: ['2'], tol: { abs: 0 }, wrong: [{ match: '1', msg: 'n = 1 is the ground state. All lines here end in the first excited state.' }] },
            { label: 'Y: n₂', type: 'number', accept: ['5'], tol: { abs: 0 } },
            { label: 'Y: n₁', type: 'number', accept: ['2'], tol: { abs: 0 }, wrong: [{ match: '1', msg: 'n = 1 is the ground state. All lines here end in the first excited state.' }] },
          ],
          hints: [
            r`"First excited state" fixes the lower level of every line. Which $n$ is that?`,
            r`The smaller the energy gap, the longer the wavelength. Which transition into that level has the smallest gap, and where does it sit in the figure?`,
            r`Count lines from the long-wavelength (right) end: first, second, third.`,
          ],
          work: [
            r`The ground state is $n = 1$, so the first excited state is $n_1 = 2$ for every line.`,
            r`The longest-wavelength line (far right) has the smallest energy gap: $3 \to 2$.`,
            r`Moving to shorter wavelength: second line X is $4 \to 2$; third line Y is $5 \to 2$.`,
          ],
          explanation: r`All lines end in the first excited state, $n_1 = 2$ (a Balmer-type series). Energy gaps shrink as $n_2$ falls, so the smallest gap ($3 \to 2$) gives the longest wavelength: the lone line at the far right. Counting leftward (shorter $\lambda$, larger gap): the second line **X is $n_2 = 4 \to n_1 = 2$** and the third line **Y is $n_2 = 5 \to n_1 = 2$**. The crowded band at the far left is the series limit ($n_2 \to \infty$). (L7, line spectra and the Bohr model.)`,
          indo: {
            stem: r`Tentukan nilai kulit tertinggi ($n_2$) dan kulit terendah ($n_1$) yang menghasilkan spektrum garis kedua (X) dan garis ketiga (Y).`,
            labels: ['X: n₂', 'X: n₁', 'Y: n₂', 'Y: n₁'],
            hints: [
              r`"Keadaan eksitasi pertama" menentukan tingkat bawah semua garis. $n$ berapakah itu?`,
              r`Makin kecil selisih energi, makin panjang gelombangnya. Transisi mana ke tingkat itu yang selisihnya paling kecil, dan di mana letaknya pada gambar?`,
              r`Hitung garis dari ujung panjang gelombang besar (kanan): pertama, kedua, ketiga.`,
            ],
            work: [
              r`Keadaan dasar $n = 1$, jadi keadaan eksitasi pertama $n_1 = 2$ untuk semua garis.`,
              r`Garis dengan panjang gelombang terbesar (paling kanan) punya selisih energi terkecil: $3 \to 2$.`,
              r`Bergerak ke panjang gelombang lebih kecil: garis kedua X adalah $4 \to 2$; garis ketiga Y adalah $5 \to 2$.`,
            ],
            explanation: r`Semua garis berakhir di keadaan eksitasi pertama, $n_1 = 2$ (deret tipe Balmer). Selisih energi mengecil bila $n_2$ turun, sehingga selisih terkecil ($3 \to 2$) memberi panjang gelombang terbesar: garis tunggal paling kanan. Dihitung ke kiri ($\lambda$ makin kecil, selisih makin besar): garis kedua **X adalah $n_2 = 4 \to n_1 = 2$** dan garis ketiga **Y adalah $n_2 = 5 \to n_1 = 2$**. Pita rapat di paling kiri adalah limit deret ($n_2 \to \infty$).`,
          },
        },
        {
          id: 'u25s2-1b', lecture: 'L7', topic: 'Line spectra & Bohr', source: 'past', difficulty: 2,
          past: { paper: 'uas-2025-s2', label: '1B', points: 4 },
          kind: 'numeric', answer: 9, unit: '(Z)', tol: { abs: 0.1 },
          steps: [
            { prompt: r`$1/\lambda$ for line Y, in cm$^{-1}$`, answer: 1.8657e6, unit: 'cm⁻¹', tol: { rel: 0.01 } },
            { prompt: r`$Z^2$`, answer: 81, tol: { rel: 0.02 } },
          ],
          stem: r`The wavelength of the third line (Y) is 5.36 nm. Identify the ion. (Enter its atomic number $Z$; name the ion in your working.)`,
          hints: [
            r`Use the Rydberg equation printed on the paper, with $Z^2$, and the $n_1$, $n_2$ of line Y from part A.`,
            r`Convert 5.36 nm to cm before taking $1/\lambda$, because $R_H$ is in cm$^{-1}$.`,
            r`Solve for $Z^2$, take the root, and remember the species has only one electron.`,
          ],
          work: [
            r`$\lambda = 5.36\ \text{nm} = 5.36\times10^{-7}\ \text{cm}$, so $1/\lambda = 1.866\times10^{6}\ \text{cm}^{-1}$.`,
            r`$\tfrac1{2^2} - \tfrac1{5^2} = 0.25 - 0.04 = 0.21$.`,
            r`$Z^2 = \dfrac{1.866\times10^{6}}{109678 \times 0.21} = 81.0$, so $Z = 9$.`,
            r`$Z = 9$ is fluorine; a one-electron fluorine species is $\text{F}^{8+}$.`,
          ],
          explanation: r`For a one-electron ion $\dfrac1\lambda = R_H Z^2\left(\dfrac1{n_1^2} - \dfrac1{n_2^2}\right)$. Line Y is $5 \to 2$, and $\lambda = 5.36\ \text{nm} = 5.36\times10^{-7}\ \text{cm}$:

$$\frac{1}{5.36\times10^{-7}} = 1.866\times10^{6} = 109678\, Z^2\,(0.25 - 0.04)$$

$$Z^2 = \frac{1.866\times10^{6}}{109678\times0.21} = 81.0 \;\Rightarrow\; Z = 9.$$

Element 9 is fluorine, and a fluorine species with one electron has lost 8 electrons: the ion is **$\text{F}^{8+}$** (isoelectronic with H).`,
          indo: {
            stem: r`Diketahui panjang gelombang pada spektrum garis ketiga (Y) tersebut adalah 5,36 nm, tentukan spesi ion tersebut. (Masukkan nomor atom $Z$; sebutkan ionnya pada pekerjaanmu.)`,
            hints: [
              r`Gunakan persamaan Rydberg pada kertas soal, lengkap dengan $Z^2$, serta $n_1$, $n_2$ garis Y dari bagian A.`,
              r`Ubah 5,36 nm ke cm sebelum menghitung $1/\lambda$, karena $R_H$ dalam cm$^{-1}$.`,
              r`Selesaikan untuk $Z^2$, tarik akarnya, dan ingat spesinya hanya punya satu elektron.`,
            ],
            work: [
              r`$\lambda = 5{,}36\ \text{nm} = 5{,}36\times10^{-7}\ \text{cm}$, sehingga $1/\lambda = 1{,}866\times10^{6}\ \text{cm}^{-1}$.`,
              r`$\tfrac1{2^2} - \tfrac1{5^2} = 0{,}25 - 0{,}04 = 0{,}21$.`,
              r`$Z^2 = \dfrac{1{,}866\times10^{6}}{109678 \times 0{,}21} = 81{,}0$, sehingga $Z = 9$.`,
              r`$Z = 9$ adalah fluorin; spesi fluorin berelektron tunggal adalah $\text{F}^{8+}$.`,
            ],
            explanation: r`Untuk ion berelektron tunggal $\dfrac1\lambda = R_H Z^2\left(\dfrac1{n_1^2} - \dfrac1{n_2^2}\right)$. Garis Y adalah $5 \to 2$ dan $\lambda = 5{,}36\times10^{-7}\ \text{cm}$:

$$\frac{1}{5{,}36\times10^{-7}} = 1{,}866\times10^{6} = 109678\, Z^2\,(0{,}25 - 0{,}04)$$

$$Z^2 = 81{,}0 \;\Rightarrow\; Z = 9.$$

Unsur nomor 9 adalah fluorin; spesi fluorin dengan satu elektron telah kehilangan 8 elektron, jadi ionnya **$\text{F}^{8+}$** (isoelektronik dengan H).`,
          },
        },
        {
          id: 'u25s2-1c', lecture: 'L7', topic: 'Electron configuration', source: 'past', difficulty: 2,
          past: { paper: 'uas-2025-s2', label: '1C', points: 3 },
          kind: 'short',
          stem: r`Iridium (Ir) is a transition metal that reacts with the element from part B to form $\text{IrX}_3$ or $\text{IrX}_4$. Write the ground-state electron configuration of the $\text{Ir}^{3+}$ ion.`,
          blanks: [
            {
              label: 'Ir³⁺', type: 'config', accept: ['[Xe] 4f14 5d6'],
              wrong: [
                { match: '[Xe] 4f14 5d7 6s2', msg: 'That is neutral Ir. Remove 3 electrons for the 3+ charge.' },
                { match: '[Xe] 4f14 5d4 6s2', msg: 'Electrons leave the highest shell first: the two 6s electrons go before any 5d electron.' },
                { match: '[Xe] 4f14 5d5 6s1', msg: 'Electrons leave the highest shell first: both 6s electrons go, then one 5d.' },
              ],
            },
          ],
          hints: [
            r`Ir is element 77. Write neutral Ir first, using the [Xe] core.`,
            r`After [Xe] the order of filling is 6s, then 4f, then 5d.`,
            r`When a transition metal forms a cation, the electrons with the highest $n$ leave first.`,
          ],
          work: [
            r`Ir, $Z = 77$: $[\text{Xe}]\,6s^2\,4f^{14}\,5d^7$ ($54 + 2 + 14 + 7 = 77$).`,
            r`$\text{Ir}^{3+}$ loses 3 electrons: first both $6s$ (highest $n$), then one $5d$.`,
            r`$\text{Ir}^{3+}$: $[\text{Xe}]\,4f^{14}\,5d^6$.`,
          ],
          explanation: r`Iridium has $Z = 77$: $[\text{Xe}]\,4f^{14}\,5d^7\,6s^2$. On ionisation the outermost ($n = 6$) electrons are removed first, then $5d$. Removing three electrons gives

$$\text{Ir}^{3+}:\ [\text{Xe}]\,4f^{14}\,5d^6 \;=\; 1s^2 2s^2 2p^6 3s^2 3p^6 3d^{10} 4s^2 4p^6 4d^{10} 4f^{14} 5s^2 5p^6 5d^6.$$

(The element from part B is fluorine, so the compounds are $\text{IrF}_3$ and $\text{IrF}_4$.)`,
          indo: {
            stem: r`Unsur Ir merupakan logam transisi yang dapat bereaksi dengan unsur pada soal (B) membentuk senyawa $\text{IrX}_3$ atau $\text{IrX}_4$. Tuliskan konfigurasi elektron ion $\text{Ir}^{3+}$ pada keadaan dasar.`,
            labels: ['Ir³⁺'],
            hints: [
              r`Ir adalah unsur nomor 77. Tuliskan dulu Ir netral dengan inti [Xe].`,
              r`Setelah [Xe], urutan pengisian adalah 6s, lalu 4f, lalu 5d.`,
              r`Saat logam transisi membentuk kation, elektron dengan $n$ tertinggi lepas lebih dulu.`,
            ],
            work: [
              r`Ir, $Z = 77$: $[\text{Xe}]\,6s^2\,4f^{14}\,5d^7$ ($54 + 2 + 14 + 7 = 77$).`,
              r`$\text{Ir}^{3+}$ melepas 3 elektron: kedua elektron $6s$ ($n$ tertinggi), lalu satu $5d$.`,
              r`$\text{Ir}^{3+}$: $[\text{Xe}]\,4f^{14}\,5d^6$.`,
            ],
            explanation: r`Iridium $Z = 77$: $[\text{Xe}]\,4f^{14}\,5d^7\,6s^2$. Saat ionisasi, elektron terluar ($n = 6$) lepas lebih dulu, baru $5d$. Melepas tiga elektron memberi

$$\text{Ir}^{3+}:\ [\text{Xe}]\,4f^{14}\,5d^6.$$

(Unsur dari bagian B adalah fluorin, jadi senyawanya $\text{IrF}_3$ dan $\text{IrF}_4$.)`,
          },
        },
        {
          id: 'u25s2-1d', lecture: 'L7', topic: 'Electron configuration', source: 'past', difficulty: 1,
          past: { paper: 'uas-2025-s2', label: '1D', points: 3 },
          kind: 'mcq',
          stem: r`What is the magnetic behaviour of the $\text{Ir}^{3+}$ ion? Explain.`,
          options: [r`Paramagnetic`, r`Diamagnetic`],
          answer: [0],
          hints: [
            r`Draw the five $5d$ boxes and place the $5d$ electrons of $\text{Ir}^{3+}$ following Hund's rule.`,
            r`Paramagnetism needs at least one unpaired electron.`,
          ],
          work: [
            r`$\text{Ir}^{3+}$: $[\text{Xe}]4f^{14}5d^6$; all core subshells are full.`,
            r`Hund's rule: five $5d$ electrons go in singly, the sixth pairs: $\uparrow\downarrow\ \uparrow\ \uparrow\ \uparrow\ \uparrow$.`,
            r`4 unpaired electrons, so $\text{Ir}^{3+}$ is paramagnetic.`,
          ],
          explanation: r`$\text{Ir}^{3+}$ is $[\text{Xe}]4f^{14}5d^6$. By Hund's rule the six $5d$ electrons fill the five orbitals singly first and then one pairs up: $\uparrow\downarrow\ \uparrow\ \uparrow\ \uparrow\ \uparrow$ (labelled $m_l = -2 \ldots +2$). That leaves **4 unpaired electrons**, so the free ion is **paramagnetic** (attracted into a magnetic field).

(Beyond the slides: in its octahedral complexes Ir³⁺ is low-spin $t_{2g}^6$ and diamagnetic, because the 5d splitting is large; compare part 3E. The question is about the free ion, where Hund's rule applies.)`,
          indo: {
            stem: r`Tentukan sifat kemagnetan pada ion $\text{Ir}^{3+}$. Jelaskan.`,
            options: [r`Paramagnetik`, r`Diamagnetik`],
            hints: [
              r`Gambarkan lima kotak $5d$ dan isi elektron $5d$ dari $\text{Ir}^{3+}$ mengikuti aturan Hund.`,
              r`Paramagnetik memerlukan minimal satu elektron tak berpasangan.`,
            ],
            work: [
              r`$\text{Ir}^{3+}$: $[\text{Xe}]4f^{14}5d^6$; semua subkulit inti penuh.`,
              r`Aturan Hund: lima elektron $5d$ masuk satu-satu, yang keenam berpasangan: $\uparrow\downarrow\ \uparrow\ \uparrow\ \uparrow\ \uparrow$.`,
              r`Ada 4 elektron tak berpasangan, jadi $\text{Ir}^{3+}$ paramagnetik.`,
            ],
            explanation: r`$\text{Ir}^{3+}$ adalah $[\text{Xe}]4f^{14}5d^6$. Menurut aturan Hund, enam elektron $5d$ mengisi lima orbital satu-satu lalu satu berpasangan: $\uparrow\downarrow\ \uparrow\ \uparrow\ \uparrow\ \uparrow$. Tersisa **4 elektron tak berpasangan**, sehingga ion bebasnya **paramagnetik** (tertarik ke medan magnet).

(Di luar slide: dalam kompleks oktahedral, Ir³⁺ bersifat spin rendah $t_{2g}^6$ dan diamagnetik karena pemisahan 5d besar; bandingkan soal 3E. Pertanyaan ini tentang ion bebas, tempat aturan Hund berlaku.)`,
          },
        },
        {
          id: 'u25s2-1e', lecture: 'L7', topic: 'Periodic trends', source: 'past', difficulty: 3,
          past: { paper: 'uas-2025-s2', label: '1E', points: 3 },
          kind: 'short',
          stem: r`Calculate the effective nuclear charge felt by the outermost ($5d$) electrons of the $\text{Ir}^{3+}$ ion.`,
          blanks: [
            {
              label: 'Z_eff', type: 'number', accept: ['7.25', '9'], tol: { abs: 0.05 },
              wrong: [
                { match: '77', msg: 'That is the full nuclear charge Z. Subtract the shielding by the other electrons.' },
                { match: '3', msg: 'Z_eff is not the ionic charge. Start from Z = 77 and subtract the shielding constant S.' },
              ],
            },
          ],
          hints: [
            r`(Beyond the slides: the slides treat $Z_{\text{eff}}$ only qualitatively.) $Z_{\text{eff}} = Z - S$, where $S$ is the shielding by the other electrons.`,
            r`Slater's rules for a $d$ electron: every electron in a group to the left of $(5d)$ shields 1.00; each other $5d$ electron shields 0.35.`,
            r`Count: how many electrons are inside the $5d$ group, and how many other $5d$ electrons are there?`,
          ],
          work: [
            r`$\text{Ir}^{3+}$: $[\text{Xe}]4f^{14}5d^6$, $Z = 77$, 74 electrons.`,
            r`Inner electrons ($[\text{Xe}]$ + $4f^{14}$): $54 + 14 = 68$, each shielding 1.00 → 68.`,
            r`Other $5d$ electrons: $5 \times 0.35 = 1.75$. So $S = 69.75$.`,
            r`$Z_{\text{eff}} = 77 - 69.75 = 7.25$.`,
          ],
          explanation: r`(Beyond the slides: the slides only use $Z_{\text{eff}}$ qualitatively, for periodic trends. The quantitative estimate below uses Slater's rules.)

$Z_{\text{eff}} = Z - S$. For a $5d$ electron of $\text{Ir}^{3+}$ ($[\text{Xe}]4f^{14}5d^6$, $Z = 77$):

- all $54 + 14 = 68$ electrons in groups to the left of $(5d)$ shield fully: $68 \times 1.00 = 68$;
- the other five $5d$ electrons shield $5 \times 0.35 = 1.75$.

$$S = 69.75,\qquad Z_{\text{eff}} = 77 - 69.75 = \mathbf{7.25}.$$

The simpler model "$Z_{\text{eff}} \approx Z - (\text{number of core electrons})$", which ignores shielding within the $5d$ subshell, gives $77 - 68 = 9$. The student answer key uses this simple model and gets 9; both are accepted here, but Slater's value 7.25 is the better estimate.`,
          indo: {
            stem: r`Hitung muatan inti efektif pada ion $\text{Ir}^{3+}$ (untuk elektron terluar, $5d$).`,
            labels: ['Z_eff'],
            hints: [
              r`(Di luar slide: slide hanya membahas $Z_{\text{eff}}$ secara kualitatif.) $Z_{\text{eff}} = Z - S$, dengan $S$ efek perisai oleh elektron lain.`,
              r`Aturan Slater untuk elektron $d$: setiap elektron pada grup di kiri $(5d)$ menyumbang 1,00; tiap elektron $5d$ lain menyumbang 0,35.`,
              r`Hitung: berapa elektron di dalam grup $5d$, dan berapa elektron $5d$ lainnya?`,
            ],
            work: [
              r`$\text{Ir}^{3+}$: $[\text{Xe}]4f^{14}5d^6$, $Z = 77$, 74 elektron.`,
              r`Elektron dalam ($[\text{Xe}]$ + $4f^{14}$): $54 + 14 = 68$, masing-masing 1,00 → 68.`,
              r`Elektron $5d$ lain: $5 \times 0{,}35 = 1{,}75$. Jadi $S = 69{,}75$.`,
              r`$Z_{\text{eff}} = 77 - 69{,}75 = 7{,}25$.`,
            ],
            explanation: r`(Di luar slide: slide hanya memakai $Z_{\text{eff}}$ secara kualitatif. Perkiraan kuantitatif di bawah memakai aturan Slater.)

$Z_{\text{eff}} = Z - S$. Untuk elektron $5d$ pada $\text{Ir}^{3+}$ ($[\text{Xe}]4f^{14}5d^6$, $Z = 77$):

- semua $54 + 14 = 68$ elektron di grup sebelah kiri $(5d)$ memerisai penuh: $68 \times 1{,}00 = 68$;
- lima elektron $5d$ lainnya: $5 \times 0{,}35 = 1{,}75$.

$$S = 69{,}75,\qquad Z_{\text{eff}} = 77 - 69{,}75 = \mathbf{7{,}25}.$$

Model sederhana "$Z_{\text{eff}} \approx Z - (\text{jumlah elektron inti})$", yang mengabaikan perisai antar-elektron $5d$, memberi $77 - 68 = 9$. Kunci jawaban mahasiswa memakai model sederhana ini (hasil 9); keduanya diterima di sini, tetapi nilai Slater 7,25 adalah perkiraan yang lebih baik.`,
          },
        },
        {
          id: 'u25s2-1f', lecture: 'L7', topic: 'Quantum numbers', source: 'past', difficulty: 2,
          past: { paper: 'uas-2025-s2', label: '1F', points: 2 },
          kind: 'mcq',
          stem: r`Circle one orbital (from the four pictures) that is occupied by an electron at the highest energy level of the $\text{Ir}^{3+}$ ion.`,
          options: [r`Picture 1 (red)`, r`Picture 2 (yellow/orange)`, r`Picture 3 (blue)`, r`Picture 4 (green)`],
          answer: [2],
          hints: [
            r`From part C, which subshell holds the highest-energy electrons of $\text{Ir}^{3+}$?`,
            r`Match each picture to s, p, d or f by its shape: count the nodal planes/cones, or recall what the $d_{z^2}$ orbital looks like.`,
          ],
          work: [
            r`$\text{Ir}^{3+}$ is $[\text{Xe}]4f^{14}5d^6$: the highest-energy electrons are in $5d$.`,
            r`Pictures: 1 is spherical (s), 2 has two lobes (p$_z$), 3 has two lobes plus a ring (d$_{z^2}$), 4 has two lobes plus two rings (an f orbital).`,
            r`Circle picture 3, the $d_{z^2}$ orbital.`,
          ],
          explanation: r`The highest-energy electrons of $\text{Ir}^{3+}$ ($[\text{Xe}]4f^{14}5d^6$) are $5d$ electrons, so we need a d orbital. Picture 1 is a sphere (s), picture 2 is a dumbbell along z ($p_z$), picture 3 is two lobes along z with a doughnut in the xy plane (**$d_{z^2}$**), and picture 4 has two lobes and two rings (the $f_{z^3}$ orbital). Circle **picture 3**. With 6 electrons spread over the five $5d$ orbitals by Hund's rule, every $5d$ orbital (including $d_{z^2}$) holds at least one electron.`,
          indo: {
            stem: r`Lingkari satu orbital yang ditempati oleh elektron pada tingkat energi tertinggi dari ion $\text{Ir}^{3+}$.`,
            options: [r`Gambar 1 (merah)`, r`Gambar 2 (kuning/jingga)`, r`Gambar 3 (biru)`, r`Gambar 4 (hijau)`],
            hints: [
              r`Dari bagian C, subkulit mana yang berisi elektron berenergi tertinggi pada $\text{Ir}^{3+}$?`,
              r`Cocokkan tiap gambar dengan s, p, d atau f dari bentuknya, atau ingat bentuk orbital $d_{z^2}$.`,
            ],
            work: [
              r`$\text{Ir}^{3+}$ adalah $[\text{Xe}]4f^{14}5d^6$: elektron berenergi tertinggi ada di $5d$.`,
              r`Gambar: 1 bola (s), 2 dua cuping (p$_z$), 3 dua cuping dan satu cincin (d$_{z^2}$), 4 dua cuping dan dua cincin (orbital f).`,
              r`Lingkari gambar 3, orbital $d_{z^2}$.`,
            ],
            explanation: r`Elektron berenergi tertinggi $\text{Ir}^{3+}$ ($[\text{Xe}]4f^{14}5d^6$) adalah elektron $5d$, jadi dicari orbital d. Gambar 1 bola (s), gambar 2 halter sepanjang z ($p_z$), gambar 3 dua cuping sepanjang z dengan donat di bidang xy (**$d_{z^2}$**), dan gambar 4 dua cuping dengan dua cincin (orbital $f_{z^3}$). Lingkari **gambar 3**. Dengan 6 elektron tersebar di lima orbital $5d$ menurut aturan Hund, setiap orbital $5d$ (termasuk $d_{z^2}$) berisi minimal satu elektron.`,
          },
        },
      ],
    },
    /* ───────────────────────── Problem 2 ───────────────────────── */
    {
      n: 2, points: 14,
      intro: r`Methanethiol ($\text{CH}_3\text{SH}$) is an organosulfur compound found widely in industrial chemical processes and in biological systems.`,
      introId: r`Metantiol ($\text{CH}_3\text{SH}$) merupakan salah satu senyawa organosulfur yang banyak ditemukan pada proses kimia industri maupun sistem biologis.`,
      parts: [
        {
          id: 'u25s2-2a', lecture: 'L9', topic: 'Lewis structures', source: 'past', difficulty: 1,
          past: { paper: 'uas-2025-s2', label: '2A', points: 3 },
          kind: 'open',
          stem: r`Draw the Lewis structure of $\text{CH}_3\text{SH}$.`,
          answer: r`C is bonded to three H and to S; S is bonded to C and to one H and carries **two lone pairs**: $\text{H}_3\text{C–}\ddot{\underset{..}{\text{S}}}\text{–H}$. 14 valence electrons: 5 bonds (10 e⁻) + 2 lone pairs on S (4 e⁻). All formal charges are 0.`,
          rubric: [
            'Counts 14 valence electrons (4 + 3×1 + 6 + 1)',
            'Skeleton H₃C–S–H: C bonded to 3 H and S; S bonded to one H',
            'Two lone pairs on S; C and S both have an octet',
            'All formal charges zero',
          ],
          hints: [
            r`Count valence electrons: C 4, each H 1, S 6.`,
            r`It is the sulfur analogue of methanol: C in the middle of the CH₃ group, the H of "SH" on sulfur.`,
            r`Place single bonds first, then put the leftover electrons as lone pairs on S.`,
          ],
          work: [
            r`Valence electrons: $4 + 4(1) + 6 = 14$.`,
            r`Skeleton: $\text{H}_3\text{C–S–H}$ — five single bonds use 10 electrons.`,
            r`The remaining 4 electrons go on S as two lone pairs; C and S now have octets, every H has 2.`,
            r`Formal charges: C $4 - (4+0) = 0$, S $6 - (2+4) = 0$, H 0.`,
          ],
          explanation: r`$\text{CH}_3\text{SH}$ has $4 + 4\times1 + 6 = 14$ valence electrons. Carbon bonds to three H atoms and to S; S bonds to C and to the thiol H. Five single bonds use 10 electrons and the last 4 go on sulfur as two lone pairs:

$$\text{H}_3\text{C}-\ddot{\underset{\cdot\cdot}{\text{S}}}-\text{H}$$

C and S both have octets, and all formal charges are zero (FC = valence e⁻ − [bonds + unshared e⁻], L9 s50). It is the same shape of structure as methanol, with S in place of O.`,
          indo: {
            stem: r`Gambarkan struktur Lewis $\text{CH}_3\text{SH}$.`,
            answer: r`C berikatan dengan tiga H dan S; S berikatan dengan C dan satu H serta memiliki **dua pasangan elektron bebas**: $\text{H}_3\text{C–}\ddot{\underset{..}{\text{S}}}\text{–H}$. 14 elektron valensi: 5 ikatan (10 e⁻) + 2 PEB pada S (4 e⁻). Semua muatan formal 0.`,
            rubric: [
              'Menghitung 14 elektron valensi (4 + 3×1 + 6 + 1)',
              'Kerangka H₃C–S–H: C mengikat 3 H dan S; S mengikat satu H',
              'Dua PEB pada S; C dan S sama-sama oktet',
              'Semua muatan formal nol',
            ],
            hints: [
              r`Hitung elektron valensi: C 4, tiap H 1, S 6.`,
              r`Ini analog belerang dari metanol: C di tengah gugus CH₃, H dari "SH" terikat pada belerang.`,
              r`Pasang ikatan tunggal dulu, lalu sisa elektron jadi PEB pada S.`,
            ],
            work: [
              r`Elektron valensi: $4 + 4(1) + 6 = 14$.`,
              r`Kerangka: $\text{H}_3\text{C–S–H}$ — lima ikatan tunggal memakai 10 elektron.`,
              r`Sisa 4 elektron menjadi dua PEB pada S; C dan S oktet, tiap H punya 2.`,
              r`Muatan formal: C $4 - (4+0) = 0$, S $6 - (2+4) = 0$, H 0.`,
            ],
            explanation: r`$\text{CH}_3\text{SH}$ memiliki $4 + 4\times1 + 6 = 14$ elektron valensi. Karbon mengikat tiga H dan S; S mengikat C dan H tiol. Lima ikatan tunggal memakai 10 elektron dan 4 sisanya menjadi dua PEB pada belerang:

$$\text{H}_3\text{C}-\ddot{\underset{\cdot\cdot}{\text{S}}}-\text{H}$$

C dan S oktet, dan semua muatan formal nol (L9 s50). Strukturnya serupa metanol, dengan S menggantikan O.`,
          },
        },
        {
          id: 'u25s2-2b', lecture: 'L8', topic: 'Electronegativity & polarity', source: 'past', difficulty: 1,
          past: { paper: 'uas-2025-s2', label: '2B', points: 3 },
          kind: 'mcq',
          stem: r`Which bond is more polar, C–O or C–S? Explain.`,
          options: [r`C–O`, r`C–S`],
          answer: [0],
          hints: [
            r`Bond polarity depends on the electronegativity difference $\Delta\chi$ between the two atoms.`,
            r`Look up C, O and S on the slides' electronegativity scale and compare $\Delta\chi$ for the two bonds.`,
          ],
          work: [
            r`Slide electronegativities: C 2.5, O 3.5, S 2.4.`,
            r`C–O: $\Delta\chi = 3.5 - 2.5 = 1.0$. C–S: $\Delta\chi = 2.5 - 2.4 = 0.1$.`,
            r`The larger difference makes C–O much more polar (C–S is almost nonpolar).`,
          ],
          explanation: r`Bond polarity grows with the electronegativity difference (L8 s38–39). On the slides' scale C = 2.5, O = 3.5, S = 2.4, so

- C–O: $\Delta\chi = 1.0$ — a clearly polar bond, with the electron pair pulled towards O ($\delta^-$ on O, $\delta^+$ on C);
- C–S: $\Delta\chi = 0.1$ — practically nonpolar.

**C–O is more polar.** O is smaller and more electronegative than S (same group, one period higher), so it attracts the shared electrons much more strongly.`,
          indo: {
            stem: r`Di antara ikatan C-O dan C-S, manakah yang lebih polar? Jelaskan.`,
            options: [r`C–O`, r`C–S`],
            hints: [
              r`Kepolaran ikatan bergantung pada selisih keelektronegatifan $\Delta\chi$ kedua atom.`,
              r`Lihat C, O dan S pada skala keelektronegatifan slide, lalu bandingkan $\Delta\chi$ kedua ikatan.`,
            ],
            work: [
              r`Keelektronegatifan (slide): C 2,5, O 3,5, S 2,4.`,
              r`C–O: $\Delta\chi = 3{,}5 - 2{,}5 = 1{,}0$. C–S: $\Delta\chi = 2{,}5 - 2{,}4 = 0{,}1$.`,
              r`Selisih yang lebih besar membuat C–O jauh lebih polar (C–S hampir nonpolar).`,
            ],
            explanation: r`Kepolaran ikatan naik dengan selisih keelektronegatifan (L8 s38–39). Pada skala slide C = 2,5, O = 3,5, S = 2,4, sehingga

- C–O: $\Delta\chi = 1{,}0$ — ikatan jelas polar, pasangan elektron tertarik ke O ($\delta^-$ pada O, $\delta^+$ pada C);
- C–S: $\Delta\chi = 0{,}1$ — praktis nonpolar.

**C–O lebih polar.** O lebih kecil dan lebih elektronegatif daripada S (satu golongan, satu periode di atasnya), sehingga menarik elektron ikatan jauh lebih kuat.`,
          },
        },
        {
          id: 'u25s2-2c', lecture: 'L9', topic: 'Bond properties', source: 'past', difficulty: 2,
          past: { paper: 'uas-2025-s2', label: '2C', points: 4 },
          kind: 'numeric', answer: -493.5, unit: 'kJ/mol', tol: { rel: 0.01 },
          steps: [
            { prompt: r`Energy to atomise the reactants, $\text{C(s)} + 2\text{H}_2 + \tfrac12\text{S}_2 \to \text{C} + 4\text{H} + \text{S}$ (using the data as printed)`, answer: 1364.5, unit: 'kJ', tol: { rel: 0.005 } },
            { prompt: r`Energy released forming the bonds of one $\text{CH}_3\text{SH}$ (3 C–H + S–H + C–S)`, answer: 1858, unit: 'kJ', tol: { rel: 0.005 } },
          ],
          stem: r`The standard enthalpy of formation ($\Delta H_f^\circ$) is the enthalpy change for forming 1 mol of a compound from its elements in their standard states. With bond energies, $\Delta H_f^\circ$ can be estimated from the atomisation energies of the elements and the energy released when the bonds of the compound form:

$$\text{C(s)} + 2\text{H}_2\text{(g)} + \tfrac12\text{S}_2\text{(g)} \to \text{CH}_3\text{SH(g)}$$

| Data | | Average bond energies |
|---|---|---|
| $\text{H}_2\text{(g)} \to 2\text{H(g)}$ | $\Delta H^\circ = +218$ kJ/mol | C–H = 413 kJ/mol |
| $\text{C(s)} \to \text{C(g)}$ | $\Delta H^\circ = +716$ kJ/mol | S–H = 347 kJ/mol |
| $\text{S}_2\text{(g)} \to 2\text{S(g)}$ | $\Delta H^\circ = +425$ kJ/mol | C–S = 272 kJ/mol |

Use the data to calculate $\Delta H_f^\circ$ of $\text{CH}_3\text{SH(g)}$ for the equation above.`,
          hints: [
            r`(Beyond the slides: the slides give $\Delta H = \sum D(\text{broken}) - \sum D(\text{formed})$, L9 s10; here the "bonds broken" are the atomisation steps.) Break every reactant into gaseous atoms, then form the bonds of the product.`,
            r`Scale each atomisation step to the amounts in the equation: 2 mol $\text{H}_2$, 1 mol C, $\tfrac12$ mol $\text{S}_2$.`,
            r`$\text{CH}_3\text{SH}$ contains 3 C–H, 1 S–H and 1 C–S bond.`,
          ],
          work: [
            r`Atomisation (data as printed): $2 \times 218 + 716 + \tfrac12 \times 425 = 436 + 716 + 212.5 = 1364.5$ kJ.`,
            r`Bonds formed: $3(413) + 347 + 272 = 1239 + 347 + 272 = 1858$ kJ.`,
            r`$\Delta H_f^\circ = 1364.5 - 1858 = -493.5$ kJ/mol.`,
          ],
          explanation: r`(Beyond the slides: the slides use $\Delta H_{rxn} = \sum D_{\text{broken}} - \sum D_{\text{formed}}$, L9 s10; this part extends it with atomisation enthalpies.)

**Step 1 – atomise the elements** (energy in), using the data as printed:
- $2\text{H}_2 \to 4\text{H}$: $2 \times 218 = 436$ kJ
- $\text{C(s)} \to \text{C(g)}$: 716 kJ
- $\tfrac12\text{S}_2 \to \text{S}$: $\tfrac12 \times 425 = 212.5$ kJ

Total in: $1364.5$ kJ.

**Step 2 – form the bonds of CH₃SH** (energy out): $3(\text{C–H}) + \text{S–H} + \text{C–S} = 1239 + 347 + 272 = 1858$ kJ.

$$\Delta H_f^\circ = 1364.5 - 1858 = \mathbf{-493.5\ kJ/mol}.$$

This is the answer the paper's data give, and it is the one in the student key. **Note:** the printed "$\text{H}_2 \to 2\text{H}$, $+218$ kJ/mol" is really the enthalpy of formation of *one mole of H atoms*; the H–H bond energy is 436 kJ/mol (L9 s10). With $\text{H}_2 \to 2\text{H} = +436$, step 1 becomes $872 + 716 + 212.5 = 1800.5$ kJ and $\Delta H_f^\circ \approx -57.5$ kJ/mol, much closer to the experimental value (about −23 kJ/mol). Use the printed data in the exam, but be aware of the mismatch.`,
          indo: {
            stem: r`ΔH° pembentukan standar ($\Delta H_f^\circ$) merupakan perubahan entalpi yang menyertai pembentukan 1 mol suatu senyawa dari unsur-unsurnya pada keadaan standar. Dalam pendekatan energi ikatan, $\Delta H_f^\circ$ dapat diestimasi dari energi atomisasi unsur-unsurnya dan energi yang dilepaskan saat ikatan-ikatan dalam senyawa terbentuk.

$$\text{C(s)} + 2\text{H}_2\text{(g)} + \tfrac12\text{S}_2\text{(g)} \to \text{CH}_3\text{SH(g)}$$

| Data | | Energi ikatan rata-rata |
|---|---|---|
| $\text{H}_2\text{(g)} \to 2\text{H(g)}$ | $\Delta H^\circ = +218$ kJ·mol⁻¹ | C–H = 413 kJ·mol⁻¹ |
| $\text{C(s)} \to \text{C(g)}$ | $\Delta H^\circ = +716$ kJ·mol⁻¹ | S–H = 347 kJ·mol⁻¹ |
| $\text{S}_2\text{(g)} \to 2\text{S(g)}$ | $\Delta H^\circ = +425$ kJ·mol⁻¹ | C–S = 272 kJ·mol⁻¹ |

Gunakan data yang telah diberikan untuk menghitung entalpi pembentukan standar ($\Delta H_f^\circ$) dari $\text{CH}_3\text{SH}(g)$ sesuai persamaan reaksi di atas.`,
            hints: [
              r`(Di luar slide: slide memberi $\Delta H = \sum D(\text{putus}) - \sum D(\text{terbentuk})$, L9 s10; di sini "ikatan putus" adalah tahap atomisasi.) Uraikan semua pereaksi menjadi atom gas, lalu bentuk ikatan produk.`,
              r`Kalikan tiap tahap atomisasi sesuai jumlah dalam persamaan: 2 mol $\text{H}_2$, 1 mol C, $\tfrac12$ mol $\text{S}_2$.`,
              r`$\text{CH}_3\text{SH}$ memiliki 3 ikatan C–H, 1 S–H dan 1 C–S.`,
            ],
            work: [
              r`Atomisasi (data sesuai soal): $2 \times 218 + 716 + \tfrac12 \times 425 = 436 + 716 + 212{,}5 = 1364{,}5$ kJ.`,
              r`Ikatan terbentuk: $3(413) + 347 + 272 = 1858$ kJ.`,
              r`$\Delta H_f^\circ = 1364{,}5 - 1858 = -493{,}5$ kJ/mol.`,
            ],
            explanation: r`(Di luar slide: slide memakai $\Delta H_{rxn} = \sum D_{\text{putus}} - \sum D_{\text{terbentuk}}$, L9 s10; bagian ini menambahkan entalpi atomisasi.)

**Tahap 1 – atomisasi unsur** (energi masuk), dengan data sesuai soal: $2 \times 218 + 716 + \tfrac12 \times 425 = 1364{,}5$ kJ.

**Tahap 2 – pembentukan ikatan CH₃SH** (energi keluar): $3(413) + 347 + 272 = 1858$ kJ.

$$\Delta H_f^\circ = 1364{,}5 - 1858 = \mathbf{-493{,}5\ kJ/mol}.$$

Ini jawaban menurut data soal, sama dengan kunci mahasiswa. **Catatan:** data "$\text{H}_2 \to 2\text{H}$, $+218$ kJ/mol" sebenarnya entalpi pembentukan *satu mol atom H*; energi ikatan H–H adalah 436 kJ/mol (L9 s10). Bila $\text{H}_2 \to 2\text{H} = +436$, tahap 1 menjadi $1800{,}5$ kJ dan $\Delta H_f^\circ \approx -57{,}5$ kJ/mol, jauh lebih dekat ke nilai eksperimen (sekitar −23 kJ/mol). Saat ujian gunakan data yang tercetak, tetapi sadari ketidaksesuaian ini.`,
          },
        },
        {
          id: 'u25s2-2d', lecture: 'L9', topic: 'Resonance & delocalisation', source: 'past', difficulty: 2,
          past: { paper: 'uas-2025-s2', label: '2D', points: 4 },
          kind: 'open',
          stem: r`$\text{CH}_3\text{SH}$ can be oxidised to methanesulfonic acid ($\text{CH}_3\text{SO}_3\text{H}$), an important organic acid in the chemical industry. Using the skeleton below, draw all the resonance structures of the methanesulfonate ion.

*Skeleton: C in the middle of three H atoms (above, left, below); C bonded to S; S bonded to one O above, one O below, and an $\text{O}^-$ on the right.*`,
          answer: r`$\text{CH}_3\text{SO}_3^-$ has 32 valence electrons. S has an expanded octet with **two S=O double bonds and one S–O⁻ single bond**; the single-bonded O carries 3 lone pairs and the −1 formal charge, each double-bonded O has 2 lone pairs, S has no lone pair and FC 0. Because the three O atoms are equivalent, there are **three resonance structures**, each with the S–O⁻ single bond on a different O (top, right, bottom), connected by double-headed arrows.`,
          rubric: [
            'Counts 32 valence electrons (C 4 + 3 H + S 6 + 3 O 18 + 1 for the charge)',
            'Each structure: two S=O and one S–O⁻; C–S single bond; S has no lone pair (expanded octet, FC 0)',
            'Formal charge −1 on the single-bonded O only; double-bonded O have 2 lone pairs, single-bonded O has 3',
            'Draws all three structures (single bond on each O in turn) joined by ↔ arrows',
          ],
          hints: [
            r`Count the valence electrons of $\text{CH}_3\text{SO}_3^-$, including the extra electron for the charge.`,
            r`S is in period 3 and can expand its octet. As for $\text{H}_2\text{SO}_4$ on the slides, use S=O double bonds to bring the formal charges down.`,
            r`The three O atoms on S are equivalent, so the single-bonded O⁻ can be any of them.`,
          ],
          work: [
            r`Valence electrons: $4 + 3(1) + 6 + 3(6) + 1 = 32$.`,
            r`All-single-bond structure: S has FC +2 and every O is −1. Turning two S–O into S=O makes S and two O neutral, leaving −1 on one O.`,
            r`Structure: $\text{H}_3\text{C–S}(=\text{O})_2\text{–O}^-$, with 2 lone pairs on each =O and 3 on O⁻.`,
            r`Moving the single bond around the three O atoms gives three equivalent resonance structures, joined by ↔.`,
          ],
          explanation: r`Methanesulfonate, $\text{CH}_3\text{SO}_3^-$, has $4 + 3 + 6 + 18 + 1 = 32$ valence electrons. The structure with only single bonds around S puts $+2$ on S and $-1$ on each O; as for $\text{H}_2\text{SO}_4$ (L9 s47–48), the preferred structures expand the octet of S with two S=O double bonds, so that only one O carries a formal charge ($-1$) and S is 0.

The three O atoms on S are equivalent, so the double bonds can be placed in three ways:

1. $\text{O}_{\text{top}}{=}\text{S}$, $\text{O}_{\text{bottom}}{=}\text{S}$, $\text{S–O}_{\text{right}}^-$
2. $\text{O}_{\text{top}}{=}\text{S}$, $\text{S–O}_{\text{bottom}}^-$, $\text{S}{=}\text{O}_{\text{right}}$
3. $\text{S–O}_{\text{top}}^-$, $\text{O}_{\text{bottom}}{=}\text{S}$, $\text{S}{=}\text{O}_{\text{right}}$

In each, the C–S and C–H bonds are single, each =O has 2 lone pairs and the O⁻ has 3. Draw them joined by double-headed arrows (↔). The real ion is the hybrid: the three S–O bonds are identical (bond order $1\tfrac23$) and the negative charge is spread over the three O atoms. This matches the student key's three structures.`,
          indo: {
            stem: r`Senyawa $\text{CH}_3\text{SH}$ dapat dioksidasi menjadi asam metan sulfonat ($\text{CH}_3\text{SO}_3\text{H}$) yang merupakan asam organik penting dalam industri kimia. Berdasarkan kerangka di bawah ini, gambarkan semua struktur resonansi ion metan sulfonat.

*Kerangka: C di tengah tiga atom H (atas, kiri, bawah); C terikat ke S; S terikat ke satu O di atas, satu O di bawah, dan $\text{O}^-$ di kanan.*`,
            answer: r`$\text{CH}_3\text{SO}_3^-$ memiliki 32 elektron valensi. S mengalami oktet diperluas dengan **dua ikatan rangkap S=O dan satu ikatan tunggal S–O⁻**; O berikatan tunggal punya 3 PEB dan muatan formal −1, tiap O rangkap punya 2 PEB, S tanpa PEB dan MF 0. Karena ketiga O setara, ada **tiga struktur resonansi**, masing-masing dengan ikatan tunggal S–O⁻ pada O yang berbeda (atas, kanan, bawah), dihubungkan panah dua arah.`,
            rubric: [
              'Menghitung 32 elektron valensi (C 4 + 3 H + S 6 + 3 O 18 + 1 untuk muatan)',
              'Tiap struktur: dua S=O dan satu S–O⁻; ikatan C–S tunggal; S tanpa PEB (oktet diperluas, MF 0)',
              'Muatan formal −1 hanya pada O berikatan tunggal; O rangkap 2 PEB, O tunggal 3 PEB',
              'Menggambar ketiga struktur (ikatan tunggal bergiliran di tiap O) dihubungkan panah ↔',
            ],
            hints: [
              r`Hitung elektron valensi $\text{CH}_3\text{SO}_3^-$, termasuk satu elektron tambahan dari muatan.`,
              r`S ada di periode 3 dan dapat memperluas oktet. Seperti $\text{H}_2\text{SO}_4$ di slide, gunakan ikatan rangkap S=O untuk memperkecil muatan formal.`,
              r`Ketiga O pada S setara, jadi O⁻ berikatan tunggal bisa yang mana saja.`,
            ],
            work: [
              r`Elektron valensi: $4 + 3(1) + 6 + 3(6) + 1 = 32$.`,
              r`Struktur ikatan tunggal semua: MF S +2 dan tiap O −1. Mengubah dua S–O menjadi S=O membuat S dan dua O netral, tersisa −1 pada satu O.`,
              r`Struktur: $\text{H}_3\text{C–S}(=\text{O})_2\text{–O}^-$, dengan 2 PEB pada tiap =O dan 3 pada O⁻.`,
              r`Memindahkan ikatan tunggal ke tiap O memberi tiga struktur resonansi setara, dihubungkan ↔.`,
            ],
            explanation: r`Ion metanasulfonat, $\text{CH}_3\text{SO}_3^-$, memiliki $4 + 3 + 6 + 18 + 1 = 32$ elektron valensi. Struktur dengan ikatan tunggal saja memberi $+2$ pada S dan $-1$ pada tiap O; seperti $\text{H}_2\text{SO}_4$ (L9 s47–48), struktur yang lebih disukai memperluas oktet S dengan dua ikatan S=O, sehingga hanya satu O bermuatan formal ($-1$) dan S bernilai 0.

Ketiga O setara, sehingga ikatan rangkap dapat ditempatkan dalam tiga cara (ikatan tunggal S–O⁻ di O atas, kanan, atau bawah). Pada tiap struktur ikatan C–S dan C–H tunggal, tiap =O punya 2 PEB dan O⁻ punya 3. Hubungkan dengan panah dua arah (↔). Ion sebenarnya adalah hibrida: ketiga ikatan S–O identik (orde ikatan $1\tfrac23$) dan muatan negatif tersebar di tiga O. Ini sesuai dengan tiga struktur pada kunci mahasiswa.`,
          },
        },
      ],
    },
    /* ───────────────────────── Problem 3 ───────────────────────── */
    {
      n: 3, points: 16,
      intro: r`The complex hexacyanoferrate(II), $[\text{Fe(CN)}_6]^{4-}$, is an iron(II) complex with six $\text{CN}^-$ ligands.

*Figure (part A): an empty MO diagram template for CN. Left atom: three 2p levels drawn **higher** than the right atom's 2p, and a 2s level. Molecular orbitals from bottom to top: σ2s, σ*2s, then π2px and π2py, then σ2pz, then π*2px and π*2py, then σ*2pz. The atoms are labelled "atom …" on both sides, to be filled in.*`,
      introId: r`Senyawa kompleks heksasianoferrat(II) $[\text{Fe(CN)}_6]^{4-}$ merupakan kompleks besi(II) dengan enam ligan $\text{CN}^-$.

*Gambar (bagian A): templat diagram OM kosong untuk CN. Atom kiri: tiga tingkat 2p digambar **lebih tinggi** daripada 2p atom kanan, dan satu tingkat 2s. Orbital molekul dari bawah ke atas: σ2s, σ*2s, lalu π2px dan π2py, lalu σ2pz, lalu π*2px dan π*2py, lalu σ*2pz. Atom diberi label "atom …" di kedua sisi untuk diisi.*`,
      parts: [
        {
          id: 'u25s2-3a', lecture: 'L10', topic: 'MO theory', source: 'past', difficulty: 2,
          past: { paper: 'uas-2025-s2', label: '3A', points: 4 },
          kind: 'open',
          stem: r`Complete the molecular orbital diagram of CN with the correct atom labels and electrons.`,
          answer: r`Left atom = **C** (its 2p is higher in energy: less electronegative); right atom = **N**.
- Atomic orbitals: C $2s^2\,2p^2$ (two unpaired 2p electrons), N $2s^2\,2p^3$ (three unpaired 2p electrons).
- MOs (9 valence electrons): $\sigma_{2s}^2\ \sigma_{2s}^{*2}\ \pi_{2p_x}^2\ \pi_{2p_y}^2\ \sigma_{2p_z}^1$, with $\pi^*$ and $\sigma^*_{2p}$ empty.`,
          rubric: [
            'Left atom labelled C, right atom labelled N (N, more electronegative, has lower AO energies)',
            'Atomic orbitals filled: C 2s² 2p², N 2s² 2p³ (Hund\'s rule in 2p)',
            '9 valence electrons in the MOs: σ2s², σ*2s², π2px² π2py²',
            'One unpaired electron in σ2pz; π* and σ*2pz empty',
          ],
          hints: [
            r`The more electronegative atom holds its electrons more tightly, so its atomic orbitals sit lower in energy. Which side of the diagram is lower?`,
            r`Count the valence electrons of CN (neutral) and fill the MOs from the bottom, two per orbital, Hund's rule for the degenerate π pair.`,
            r`Use the order drawn: σ2s, σ*2s, π2p (×2), σ2p, π*2p (×2), σ*2p.`,
          ],
          work: [
            r`N (EN 3.1) is more electronegative than C (2.5), so N's AOs are lower: the right atom is N, the left is C.`,
            r`AOs: C $2s^2 2p^2$ (2p: ↑ ↑ _), N $2s^2 2p^3$ (2p: ↑ ↑ ↑).`,
            r`Valence electrons: $4 + 5 = 9$.`,
            r`Fill: $\sigma_{2s}^2$, $\sigma_{2s}^{*2}$, $\pi_{2p}^4$ (2 + 2), $\sigma_{2p_z}^1$.`,
          ],
          explanation: r`In a heteronuclear diatomic the more electronegative atom has the lower-energy atomic orbitals. N (3.1) is more electronegative than C (2.5), so the atom whose 2p levels are drawn lower (right) is **N** and the left atom is **C**.

Atomic orbitals: C is $2s^2 2p^2$ (two unpaired 2p electrons), N is $2s^2 2p^3$ (three unpaired 2p electrons).

CN has $4 + 5 = 9$ valence electrons. Filling the MOs in the order of the template (π2p below σ2p, as for the period-2 diatomics up to N₂, L10 s116):

$$\sigma_{2s}^2\ \sigma_{2s}^{*2}\ \pi_{2p_x}^2\ \pi_{2p_y}^2\ \sigma_{2p_z}^1$$

The $\pi^*_{2p}$ and $\sigma^*_{2p_z}$ orbitals stay empty. This matches the student key.`,
          indo: {
            stem: r`Lengkapi diagram orbital molekul untuk CN berikut dengan label atom dan elektron yang sesuai.`,
            answer: r`Atom kiri = **C** (2p-nya lebih tinggi: kurang elektronegatif); atom kanan = **N**.
- Orbital atom: C $2s^2\,2p^2$ (dua elektron 2p tak berpasangan), N $2s^2\,2p^3$ (tiga elektron 2p tak berpasangan).
- OM (9 elektron valensi): $\sigma_{2s}^2\ \sigma_{2s}^{*2}\ \pi_{2p_x}^2\ \pi_{2p_y}^2\ \sigma_{2p_z}^1$; $\pi^*$ dan $\sigma^*_{2p}$ kosong.`,
            rubric: [
              'Atom kiri diberi label C, atom kanan N (N lebih elektronegatif, energi OA lebih rendah)',
              'Orbital atom terisi: C 2s² 2p², N 2s² 2p³ (aturan Hund pada 2p)',
              '9 elektron valensi di OM: σ2s², σ*2s², π2px² π2py²',
              'Satu elektron tak berpasangan di σ2pz; π* dan σ*2pz kosong',
            ],
            hints: [
              r`Atom yang lebih elektronegatif menahan elektronnya lebih kuat, sehingga orbital atomnya lebih rendah. Sisi mana yang lebih rendah pada diagram?`,
              r`Hitung elektron valensi CN (netral) dan isi OM dari bawah, dua per orbital, aturan Hund untuk pasangan π yang setara.`,
              r`Gunakan urutan pada gambar: σ2s, σ*2s, π2p (×2), σ2p, π*2p (×2), σ*2p.`,
            ],
            work: [
              r`N (KE 3,1) lebih elektronegatif daripada C (2,5), jadi OA N lebih rendah: atom kanan N, atom kiri C.`,
              r`OA: C $2s^2 2p^2$ (2p: ↑ ↑ _), N $2s^2 2p^3$ (2p: ↑ ↑ ↑).`,
              r`Elektron valensi: $4 + 5 = 9$.`,
              r`Isi: $\sigma_{2s}^2$, $\sigma_{2s}^{*2}$, $\pi_{2p}^4$ (2 + 2), $\sigma_{2p_z}^1$.`,
            ],
            explanation: r`Pada diatomik heteronuklir, atom yang lebih elektronegatif memiliki orbital atom berenergi lebih rendah. N (3,1) lebih elektronegatif daripada C (2,5), sehingga atom dengan 2p lebih rendah (kanan) adalah **N** dan atom kiri **C**.

Orbital atom: C $2s^2 2p^2$, N $2s^2 2p^3$.

CN memiliki $4 + 5 = 9$ elektron valensi. Mengisi OM sesuai urutan templat (π2p di bawah σ2p, seperti diatomik periode 2 sampai N₂, L10 s116):

$$\sigma_{2s}^2\ \sigma_{2s}^{*2}\ \pi_{2p_x}^2\ \pi_{2p_y}^2\ \sigma_{2p_z}^1$$

$\pi^*_{2p}$ dan $\sigma^*_{2p_z}$ kosong. Sesuai dengan kunci mahasiswa.`,
          },
        },
        {
          id: 'u25s2-3b', lecture: 'L10', topic: 'MO theory', source: 'past', difficulty: 1,
          past: { paper: 'uas-2025-s2', label: '3B', points: 2 },
          kind: 'mcq',
          stem: r`Based on your answer to A, state the magnetic property of CN.`,
          options: [r`Paramagnetic`, r`Diamagnetic`],
          answer: [0],
          hints: [
            r`Look at the highest occupied MO in your diagram. How many electrons does it hold?`,
          ],
          work: [
            r`CN: $\ldots\pi_{2p}^4\ \sigma_{2p_z}^1$.`,
            r`The single electron in $\sigma_{2p_z}$ is unpaired, so CN is paramagnetic.`,
          ],
          explanation: r`With 9 valence electrons CN has $\sigma_{2s}^2\sigma_{2s}^{*2}\pi_{2p}^4\sigma_{2p_z}^1$: one **unpaired** electron in $\sigma_{2p_z}$. Any unpaired electron makes a species **paramagnetic**. (Odd-electron species are always paramagnetic, L10 s110.)`,
          indo: {
            stem: r`Berdasarkan jawaban (A), tuliskan sifat kemagnetan CN.`,
            options: [r`Paramagnetik`, r`Diamagnetik`],
            hints: [
              r`Lihat OM terisi tertinggi pada diagrammu. Berapa elektron di dalamnya?`,
            ],
            work: [
              r`CN: $\ldots\pi_{2p}^4\ \sigma_{2p_z}^1$.`,
              r`Satu elektron di $\sigma_{2p_z}$ tak berpasangan, jadi CN paramagnetik.`,
            ],
            explanation: r`Dengan 9 elektron valensi, CN adalah $\sigma_{2s}^2\sigma_{2s}^{*2}\pi_{2p}^4\sigma_{2p_z}^1$: ada satu elektron **tak berpasangan** di $\sigma_{2p_z}$. Adanya elektron tak berpasangan membuat spesi bersifat **paramagnetik**. (Spesi berelektron ganjil selalu paramagnetik, L10 s110.)`,
          },
        },
        {
          id: 'u25s2-3c', lecture: 'L10', topic: 'MO theory', source: 'past', difficulty: 2,
          past: { paper: 'uas-2025-s2', label: '3C', points: 3 },
          kind: 'mcq',
          stem: r`Based on bond order, which has the stronger bond: $\text{CN}^-$ or CN?`,
          options: [r`$\text{CN}^-$`, r`CN`],
          answer: [0],
          hints: [
            r`Bond order $= \tfrac12$(bonding electrons − antibonding electrons).`,
            r`$\text{CN}^-$ has one more electron than CN. Which MO does it enter: bonding or antibonding?`,
          ],
          work: [
            r`CN (9 e⁻): bonding $2 + 4 + 1 = 7$, antibonding 2 → BO $= (7-2)/2 = 2.5$.`,
            r`$\text{CN}^-$ (10 e⁻): the extra electron fills $\sigma_{2p_z}$ (bonding) → bonding 8, antibonding 2 → BO $= 3$.`,
            r`Higher bond order → stronger bond: $\text{CN}^-$.`,
          ],
          explanation: r`Bond order $= \tfrac12(N_b - N_a)$ (L10 s104).

- CN: $\sigma_{2s}^2\sigma_{2s}^{*2}\pi_{2p}^4\sigma_{2p_z}^1$ → $\tfrac12(7 - 2) = 2.5$
- $\text{CN}^-$: $\sigma_{2s}^2\sigma_{2s}^{*2}\pi_{2p}^4\sigma_{2p_z}^2$ → $\tfrac12(8 - 2) = 3$

The extra electron in $\text{CN}^-$ goes into a **bonding** orbital, so the bond order rises from 2.5 to 3. Greater bond order means a stronger, shorter bond (L9 s46): **$\text{CN}^-$** has the stronger bond. ($\text{CN}^-$ is isoelectronic with $\text{N}_2$, with a triple bond.)`,
          indo: {
            stem: r`Berdasarkan orde ikatannya, di antara molekul $\text{CN}^-$ dan CN, manakah yang memiliki ikatan yang lebih kuat?`,
            options: [r`$\text{CN}^-$`, r`CN`],
            hints: [
              r`Orde ikatan $= \tfrac12$(elektron ikatan − elektron antiikatan).`,
              r`$\text{CN}^-$ punya satu elektron lebih banyak daripada CN. Ke OM mana elektron itu masuk: ikatan atau antiikatan?`,
            ],
            work: [
              r`CN (9 e⁻): ikatan $2 + 4 + 1 = 7$, antiikatan 2 → OI $= (7-2)/2 = 2{,}5$.`,
              r`$\text{CN}^-$ (10 e⁻): elektron tambahan mengisi $\sigma_{2p_z}$ (ikatan) → ikatan 8, antiikatan 2 → OI $= 3$.`,
              r`Orde ikatan lebih tinggi → ikatan lebih kuat: $\text{CN}^-$.`,
            ],
            explanation: r`Orde ikatan $= \tfrac12(N_b - N_a)$ (L10 s104).

- CN: $\tfrac12(7 - 2) = 2{,}5$
- $\text{CN}^-$: $\tfrac12(8 - 2) = 3$

Elektron tambahan pada $\text{CN}^-$ masuk ke orbital **ikatan**, sehingga orde ikatan naik dari 2,5 menjadi 3. Orde ikatan lebih besar berarti ikatan lebih kuat dan pendek (L9 s46): **$\text{CN}^-$** memiliki ikatan lebih kuat. ($\text{CN}^-$ isoelektronik dengan $\text{N}_2$, berikatan rangkap tiga.)`,
          },
        },
        {
          id: 'u25s2-3d', lecture: 'L9', topic: 'Coordinate covalent bonds', source: 'past', difficulty: 2,
          past: { paper: 'uas-2025-s2', label: '3D', points: 3 },
          kind: 'open',
          stem: r`Draw the Lewis structure of $[\text{Fe(CN)}_6]^{4-}$. The donor atom of the $\text{CN}^-$ ligand is carbon.`,
          answer: r`Fe at the centre with **six coordinate (dative) bonds** from the C atoms of six $\text{:C}{\equiv}\text{N:}^-$ ligands, arranged octahedrally. Each ligand: C≡N triple bond, one lone pair on N, and the C lone pair donated to Fe (drawn as an arrow C→Fe or a bond line). The whole ion is enclosed in square brackets with the charge **4−** outside.`,
          rubric: [
            'Each ligand drawn as C≡N with a lone pair on N',
            'Six bonds from C (not N) to Fe, shown as coordinate bonds (C→Fe arrows) using the C lone pair',
            'Octahedral arrangement of six ligands around Fe',
            'Square brackets around the complex with overall charge 4− (Fe²⁺ + 6 CN⁻)',
          ],
          hints: [
            r`(Beyond the slides: the slides show coordinate bonds but not metal complexes.) First draw the Lewis structure of one $\text{CN}^-$ ion: which atom has the lone pair that can be donated?`,
            r`A coordinate covalent bond forms when one atom supplies both electrons of the bond. Here every C donates its lone pair to Fe²⁺.`,
            r`Check the overall charge: Fe²⁺ plus six ions of charge −1.`,
          ],
          work: [
            r`$\text{CN}^-$: 10 valence electrons → $[\text{:C}{\equiv}\text{N:}]^-$, with a lone pair on each atom.`,
            r`Each C donates its lone pair to Fe²⁺: six coordinate bonds C→Fe.`,
            r`Six ligands around Fe → octahedral; the N lone pairs stay on N.`,
            r`Charge: $+2 + 6(-1) = -4$; put the structure in brackets with 4− outside.`,
          ],
          explanation: r`(Beyond the slides: this extends the coordinate-covalent bond idea of L9 to a transition-metal complex.)

Each cyanide ion, $[\text{:C}{\equiv}\text{N:}]^-$, has 10 valence electrons: a C≡N triple bond and one lone pair on each atom. In the complex, each C uses its lone pair to form a **coordinate covalent bond** to Fe²⁺ (both bonding electrons come from C), drawn as an arrow C→Fe. Six such ligands surround Fe octahedrally (up, down, and four around the middle); the lone pairs on N are not used.

Overall charge: $\text{Fe}^{2+} + 6\,\text{CN}^- \Rightarrow +2 - 6 = -4$, so the drawing is enclosed in square brackets with **4−** written outside:

$$\left[\text{Fe}\big(\leftarrow\!\text{:C}{\equiv}\text{N:}\big)_6\right]^{4-}$$

This matches the student key.`,
          indo: {
            stem: r`Gambarkan struktur Lewis $[\text{Fe(CN)}_6]^{4-}$. Diketahui atom donor pada ligan $\text{CN}^-$ adalah karbon.`,
            answer: r`Fe di pusat dengan **enam ikatan kovalen koordinasi** dari atom C enam ligan $\text{:C}{\equiv}\text{N:}^-$, tersusun oktahedral. Tiap ligan: ikatan rangkap tiga C≡N, satu PEB pada N, dan PEB C didonorkan ke Fe (digambar sebagai panah C→Fe atau garis ikatan). Seluruh ion diberi kurung siku dengan muatan **4−** di luar.`,
            rubric: [
              'Tiap ligan digambar C≡N dengan satu PEB pada N',
              'Enam ikatan dari C (bukan N) ke Fe, sebagai ikatan koordinasi (panah C→Fe) memakai PEB C',
              'Susunan oktahedral enam ligan di sekitar Fe',
              'Kurung siku di sekeliling kompleks dengan muatan total 4− (Fe²⁺ + 6 CN⁻)',
            ],
            hints: [
              r`(Di luar slide: slide membahas ikatan koordinasi tetapi tidak kompleks logam.) Gambar dulu struktur Lewis satu ion $\text{CN}^-$: atom mana yang punya PEB untuk didonorkan?`,
              r`Ikatan kovalen koordinasi terbentuk bila satu atom menyumbang kedua elektron ikatan. Di sini tiap C mendonorkan PEB-nya ke Fe²⁺.`,
              r`Periksa muatan total: Fe²⁺ ditambah enam ion bermuatan −1.`,
            ],
            work: [
              r`$\text{CN}^-$: 10 elektron valensi → $[\text{:C}{\equiv}\text{N:}]^-$, satu PEB pada tiap atom.`,
              r`Tiap C mendonorkan PEB ke Fe²⁺: enam ikatan koordinasi C→Fe.`,
              r`Enam ligan di sekitar Fe → oktahedral; PEB N tetap pada N.`,
              r`Muatan: $+2 + 6(-1) = -4$; beri kurung siku dengan 4− di luar.`,
            ],
            explanation: r`(Di luar slide: ini memperluas konsep ikatan kovalen koordinasi L9 ke kompleks logam transisi.)

Tiap ion sianida, $[\text{:C}{\equiv}\text{N:}]^-$, memiliki 10 elektron valensi: ikatan rangkap tiga C≡N dan satu PEB pada tiap atom. Dalam kompleks, tiap C memakai PEB-nya untuk membentuk **ikatan kovalen koordinasi** ke Fe²⁺ (kedua elektron berasal dari C), digambar sebagai panah C→Fe. Enam ligan mengelilingi Fe secara oktahedral; PEB pada N tidak digunakan.

Muatan total: $+2 - 6 = -4$, sehingga gambar diberi kurung siku dengan **4−** di luar. Sesuai dengan kunci mahasiswa.`,
          },
        },
        {
          id: 'u25s2-3e', lecture: 'L9', topic: 'Coordinate covalent bonds', source: 'past', difficulty: 3,
          past: { paper: 'uas-2025-s2', label: '3E', points: 4 },
          kind: 'mcq',
          stem: r`The complex ion $[\text{Fe(CN)}_6]^{4-}$ is diamagnetic, while $[\text{Fe(H}_2\text{O)}_6]^{2+}$ is paramagnetic. From these data, which complex ion has the larger d-orbital splitting ($\Delta$)? Explain.`,
          options: [r`$[\text{Fe(CN)}_6]^{4-}$`, r`$[\text{Fe(H}_2\text{O)}_6]^{2+}$`],
          answer: [0],
          hints: [
            r`(Beyond the slides: crystal-field splitting is not in the slides.) Both complexes contain Fe²⁺. How many d electrons is that?`,
            r`In an octahedral complex the five d orbitals split into a lower set of 3 ($t_{2g}$) and an upper set of 2 ($e_g$), separated by $\Delta$.`,
            r`Electrons pair in the lower set only if $\Delta$ is larger than the energy cost of pairing. Which arrangement of 6 electrons has no unpaired electrons?`,
          ],
          work: [
            r`Fe²⁺: $[\text{Ar}]3d^6$ in both complexes.`,
            r`Diamagnetic $[\text{Fe(CN)}_6]^{4-}$: all 6 electrons paired in the lower set, $t_{2g}^6 e_g^0$ (low spin). This only happens if $\Delta$ > pairing energy.`,
            r`Paramagnetic $[\text{Fe(H}_2\text{O)}_6]^{2+}$: $t_{2g}^4 e_g^2$ (high spin), 4 unpaired; electrons go up to $e_g$ rather than pair, so $\Delta$ < pairing energy.`,
            r`So $\Delta$ is larger for $[\text{Fe(CN)}_6]^{4-}$: CN⁻ is a strong-field ligand, H₂O a weak-field one.`,
          ],
          explanation: r`(Beyond the slides: this uses crystal-field theory, which the slides do not cover.)

Both ions contain Fe²⁺, $3d^6$. In an octahedral field the d orbitals split into a lower $t_{2g}$ set (3 orbitals) and an upper $e_g$ set (2 orbitals), separated by $\Delta$. Electrons beyond the third either pair in $t_{2g}$ (costing the pairing energy $P$) or go up to $e_g$ (costing $\Delta$):

- **$[\text{Fe(CN)}_6]^{4-}$, diamagnetic:** no unpaired electrons means $t_{2g}^6 e_g^0$ (low spin). Electrons prefer to pair rather than climb, so $\Delta > P$: a **large** splitting. CN⁻ is a strong-field ligand.
- **$[\text{Fe(H}_2\text{O)}_6]^{2+}$, paramagnetic:** $t_{2g}^4 e_g^2$ (high spin), 4 unpaired electrons, as in the free ion. Electrons occupy $e_g$ rather than pair, so $\Delta < P$: a **small** splitting. H₂O is a weak-field ligand.

**$[\text{Fe(CN)}_6]^{4-}$ has the larger $\Delta$.** (Consequence: it absorbs shorter-wavelength, higher-energy light.) The student key reaches the same conclusion; its last sentence calls the water complex "diamagnetic", a slip for paramagnetic.`,
          indo: {
            stem: r`Diketahui ion kompleks $[\text{Fe(CN)}_6]^{4-}$ bersifat diamagnetik sementara $[\text{Fe(H}_2\text{O)}_6]^{2+}$ bersifat paramagnetik. Berdasarkan data tersebut, ion kompleks manakah yang memiliki nilai pemisahan ($\Delta$) orbital d yang lebih besar? Jelaskan.`,
            options: [r`$[\text{Fe(CN)}_6]^{4-}$`, r`$[\text{Fe(H}_2\text{O)}_6]^{2+}$`],
            hints: [
              r`(Di luar slide: pemisahan medan kristal tidak ada di slide.) Kedua kompleks mengandung Fe²⁺. Berapa elektron d-nya?`,
              r`Dalam kompleks oktahedral, lima orbital d terpisah menjadi 3 orbital bawah ($t_{2g}$) dan 2 orbital atas ($e_g$), berselisih $\Delta$.`,
              r`Elektron berpasangan di set bawah hanya jika $\Delta$ lebih besar daripada energi pemasangan. Susunan 6 elektron mana yang tanpa elektron tak berpasangan?`,
            ],
            work: [
              r`Fe²⁺: $[\text{Ar}]3d^6$ pada kedua kompleks.`,
              r`$[\text{Fe(CN)}_6]^{4-}$ diamagnetik: keenam elektron berpasangan di set bawah, $t_{2g}^6 e_g^0$ (spin rendah). Ini hanya terjadi bila $\Delta$ > energi pemasangan.`,
              r`$[\text{Fe(H}_2\text{O)}_6]^{2+}$ paramagnetik: $t_{2g}^4 e_g^2$ (spin tinggi), 4 tak berpasangan; elektron naik ke $e_g$ daripada berpasangan, jadi $\Delta$ < energi pemasangan.`,
              r`Jadi $\Delta$ lebih besar untuk $[\text{Fe(CN)}_6]^{4-}$: CN⁻ ligan medan kuat, H₂O ligan medan lemah.`,
            ],
            explanation: r`(Di luar slide: memakai teori medan kristal, yang tidak dibahas di slide.)

Kedua ion mengandung Fe²⁺, $3d^6$. Dalam medan oktahedral orbital d terpisah menjadi set bawah $t_{2g}$ (3 orbital) dan set atas $e_g$ (2 orbital), berselisih $\Delta$. Elektron dapat berpasangan di $t_{2g}$ (memerlukan energi pemasangan $P$) atau naik ke $e_g$ (memerlukan $\Delta$):

- **$[\text{Fe(CN)}_6]^{4-}$, diamagnetik:** tanpa elektron tak berpasangan berarti $t_{2g}^6 e_g^0$ (spin rendah), jadi $\Delta > P$: pemisahan **besar**. CN⁻ ligan medan kuat.
- **$[\text{Fe(H}_2\text{O)}_6]^{2+}$, paramagnetik:** $t_{2g}^4 e_g^2$ (spin tinggi), 4 elektron tak berpasangan, jadi $\Delta < P$: pemisahan **kecil**. H₂O ligan medan lemah.

**$[\text{Fe(CN)}_6]^{4-}$ memiliki $\Delta$ lebih besar** (sehingga menyerap cahaya berpanjang gelombang lebih pendek). Kunci mahasiswa sampai pada kesimpulan yang sama; kalimat terakhirnya menyebut kompleks air "diamagnetik", yang seharusnya paramagnetik.`,
          },
        },
      ],
    },
    /* ───────────────────────── Problem 4 ───────────────────────── */
    {
      n: 4, points: 24,
      intro: r`Propane is a simple alkane used as fuel in Liquefied Petroleum Gas (LPG), as an environmentally friendly refrigerant, and as an important component of the modern petrochemical and energy industries. Below are the structures of some simple alkane derivatives and compounds with a molar mass similar to propane. Alkanes are characterised by having only C–C and C–H single bonds.

*Figure: skeletal/condensed structures of propane $\text{CH}_3\text{CH}_2\text{CH}_3$; acetaldehyde $\text{CH}_3\text{CHO}$ (C=O with an H on the carbonyl C); formic acid $\text{HCOOH}$ (H–C(=O)–OH); carbon dioxide O=C=O; and isopropanol $(\text{CH}_3)_2\text{CHOH}$ (OH on the middle carbon). A later part gives empty P (atm) vs T (°C) axes for a phase-diagram sketch.*`,
      introId: r`Propana adalah senyawa alkana sederhana yang digunakan sebagai bahan bakar dalam Liquefied Petroleum Gas (LPG), refrigeran ramah lingkungan, serta komponen penting dalam industri petrokimia dan energi modern. Berikut adalah struktur beberapa senyawa turunan alkana sederhana dan senyawa yang memiliki massa molar setara propana. Ciri khas senyawa alkana adalah hanya memiliki ikatan tunggal C–C dan C–H.

*Gambar: struktur propana $\text{CH}_3\text{CH}_2\text{CH}_3$; asetaldehid $\text{CH}_3\text{CHO}$ (C=O dengan H pada C karbonil); asam format $\text{HCOOH}$ (H–C(=O)–OH); karbon dioksida O=C=O; dan isopropanol $(\text{CH}_3)_2\text{CHOH}$ (OH pada karbon tengah). Bagian selanjutnya memberi sumbu kosong P (atm) terhadap T (°C) untuk sketsa diagram fasa.*`,
      parts: [
        {
          id: 'u25s2-4a', lecture: 'L11', topic: 'Identifying & ranking IMFs', source: 'past', difficulty: 1,
          past: { paper: 'uas-2025-s2', label: '4A', points: 5 },
          kind: 'short',
          stem: r`In the table, write the main (dominant) type of intermolecular interaction between molecules of each compound.`,
          blanks: [
            { label: 'Propane', type: 'text', accept: LONDON, wrong: [{ match: 'dipole-dipole', msg: 'Propane is a hydrocarbon: C–H bonds are almost nonpolar, so it has essentially no permanent dipole.' }] },
            { label: 'Acetaldehyde', type: 'text', accept: DIPOLE, wrong: [{ match: 'hydrogen bond', msg: 'Acetaldehyde has no O–H, N–H or F–H, so its molecules cannot hydrogen-bond to each other (they can only accept H-bonds from water).' }, { match: 'london', msg: 'London forces are present, but the polar C=O gives acetaldehyde a permanent dipole: the characteristic force is dipole–dipole.' }] },
            { label: 'Formic acid', type: 'text', accept: HBOND, wrong: [{ match: 'dipole-dipole', msg: 'Formic acid has an O–H group: look for the strongest force it can form.' }] },
            { label: 'Carbon dioxide', type: 'text', accept: LONDON, wrong: [{ match: 'dipole-dipole', msg: 'The C=O bonds are polar, but CO₂ is linear so the two bond dipoles cancel: no net dipole.' }] },
            { label: 'Isopropanol', type: 'text', accept: HBOND, wrong: [{ match: 'dipole-dipole', msg: 'Isopropanol has an O–H group: look for the strongest force it can form.' }] },
          ],
          hints: [
            r`Ask in order: does the molecule have H bonded to N, O or F? If not, does it have a net dipole? If not, only London forces are left.`,
            r`For CO₂, consider the molecular shape: do the two C=O bond dipoles cancel?`,
          ],
          work: [
            r`Propane: hydrocarbon, nonpolar → London dispersion.`,
            r`Acetaldehyde: polar C=O, no O–H → dipole–dipole.`,
            r`Formic acid: has O–H → hydrogen bonding.`,
            r`CO₂: linear, bond dipoles cancel → London dispersion.`,
            r`Isopropanol: has O–H → hydrogen bonding.`,
          ],
          explanation: r`Use the decision sequence from L11 (s33–35): H bonded to N/O/F → hydrogen bonding; otherwise a net dipole → dipole–dipole; otherwise only London dispersion.

| Compound | Dominant intermolecular force | Reason |
|---|---|---|
| Propane | **London dispersion** | C–H/C–C bonds nearly nonpolar |
| Acetaldehyde | **Dipole–dipole** | polar C=O, but no O–H |
| Formic acid | **Hydrogen bonding** | O–H group (plus C=O acceptor) |
| Carbon dioxide | **London dispersion** | linear, the two C=O dipoles cancel |
| Isopropanol | **Hydrogen bonding** | O–H group |

London forces are present in all of them; the table lists the characteristic, strongest type.`,
          indo: {
            stem: r`Di dalam tabel berikut, tuliskan jenis interaksi antarmolekul utama/dominan yang dimiliki masing-masing senyawa.`,
            labels: ['Propana', 'Asetaldehid', 'Asam format', 'Karbon dioksida', 'Isopropanol'],
            hints: [
              r`Tanyakan berurutan: apakah ada H yang terikat pada N, O atau F? Jika tidak, apakah ada dipol bersih? Jika tidak, tinggal gaya London.`,
              r`Untuk CO₂, perhatikan bentuk molekulnya: apakah dua dipol ikatan C=O saling meniadakan?`,
            ],
            work: [
              r`Propana: hidrokarbon, nonpolar → gaya London (dispersi).`,
              r`Asetaldehid: C=O polar, tanpa O–H → dipol–dipol.`,
              r`Asam format: ada O–H → ikatan hidrogen.`,
              r`CO₂: linear, dipol ikatan saling meniadakan → gaya London.`,
              r`Isopropanol: ada O–H → ikatan hidrogen.`,
            ],
            explanation: r`Gunakan urutan keputusan L11 (s33–35): H terikat pada N/O/F → ikatan hidrogen; jika tidak, ada dipol bersih → dipol–dipol; jika tidak, hanya gaya London.

| Senyawa | Interaksi dominan | Alasan |
|---|---|---|
| Propana | **Gaya London** | ikatan C–H/C–C hampir nonpolar |
| Asetaldehid | **Dipol–dipol** | C=O polar, tanpa O–H |
| Asam format | **Ikatan hidrogen** | gugus O–H (dan akseptor C=O) |
| Karbon dioksida | **Gaya London** | linear, dua dipol C=O saling meniadakan |
| Isopropanol | **Ikatan hidrogen** | gugus O–H |

Gaya London ada pada semuanya; tabel mencantumkan jenis yang khas dan terkuat.`,
          },
        },
        {
          id: 'u25s2-4b', lecture: 'L11', topic: 'Viscosity & solubility', source: 'past', difficulty: 2,
          past: { paper: 'uas-2025-s2', label: '4B', points: 3 },
          kind: 'order',
          stem: r`Rank the solubility in water of propane, acetaldehyde and isopropanol, starting from the most soluble. Explain your reasoning.`,
          items: ['propane', 'acetaldehyde', 'isopropanol'], answer: [2, 1, 0], ends: ['most soluble', 'least soluble'],
          hints: [
            r`"Like dissolves like": the more a solute can interact with water the way water interacts with itself, the more soluble it is.`,
            r`Water molecules hydrogen-bond. Which of the three can both donate and accept H-bonds, which can only accept one, and which can do neither?`,
          ],
          work: [
            r`Isopropanol has O–H: it donates and accepts hydrogen bonds with water → most soluble.`,
            r`Acetaldehyde is polar; its C=O oxygen can accept H-bonds from water but it has no O–H to donate → soluble, but less strongly attracted.`,
            r`Propane is nonpolar (London forces only) → least soluble.`,
            r`Order: isopropanol > acetaldehyde > propane.`,
          ],
          explanation: r`Solubility follows "like dissolves like" (L11 s51): water is polar and hydrogen-bonded, so a solute dissolves well when it can replace water–water hydrogen bonds with comparable solute–water attractions.

1. **Isopropanol** – has an O–H group, so it both donates and accepts hydrogen bonds with water: the strongest solute–water interaction.
2. **Acetaldehyde** – polar (dipole–dipole); its carbonyl O can accept a hydrogen bond from water, but it has no O–H to donate.
3. **Propane** – nonpolar, London forces only; it cannot break into water's hydrogen-bond network, so it is the least soluble.

**isopropanol > acetaldehyde > propane.** (In reality both isopropanol and acetaldehyde mix with water in all proportions; the ranking reflects the strength of their interaction with water, which is what the question tests.)`,
          indo: {
            stem: r`Urutkan kelarutan senyawa propana, asetaldehid, dan isopropanol di dalam air, mulai dari yang paling larut, jelaskan alasan Anda.`,
            items: ['propana', 'asetaldehid', 'isopropanol'], ends: ['paling larut', 'paling sukar larut'],
            hints: [
              r`"Like dissolves like": makin mirip interaksi zat terlarut dengan air seperti interaksi air dengan air, makin mudah larut.`,
              r`Molekul air saling berikatan hidrogen. Dari ketiganya, mana yang bisa menjadi donor dan akseptor ikatan H, mana yang hanya akseptor, dan mana yang tidak keduanya?`,
            ],
            work: [
              r`Isopropanol punya O–H: donor dan akseptor ikatan hidrogen dengan air → paling larut.`,
              r`Asetaldehid polar; O karbonil dapat menerima ikatan H dari air tetapi tak punya O–H untuk didonorkan → larut, tetapi tarikannya lebih lemah.`,
              r`Propana nonpolar (hanya gaya London) → paling sukar larut.`,
              r`Urutan: isopropanol > asetaldehid > propana.`,
            ],
            explanation: r`Kelarutan mengikuti "like dissolves like" (L11 s51): air polar dan berikatan hidrogen, sehingga zat larut baik bila dapat menggantikan ikatan hidrogen air–air dengan tarikan zat–air yang sebanding.

1. **Isopropanol** – punya gugus O–H, menjadi donor sekaligus akseptor ikatan hidrogen dengan air.
2. **Asetaldehid** – polar (dipol–dipol); O karbonil dapat menerima ikatan hidrogen dari air, tetapi tak punya O–H untuk didonorkan.
3. **Propana** – nonpolar, hanya gaya London; tidak dapat masuk ke jaringan ikatan hidrogen air, jadi paling sukar larut.

**isopropanol > asetaldehid > propana.** (Sebenarnya isopropanol dan asetaldehid sama-sama bercampur sempurna dengan air; urutan ini mencerminkan kekuatan interaksinya dengan air, yang diuji oleh soal.)`,
          },
        },
        {
          id: 'u25s2-4c', lecture: 'L11', topic: 'Viscosity & solubility', source: 'past', difficulty: 2,
          past: { paper: 'uas-2025-s2', label: '4C', points: 3 },
          kind: 'short',
          stem: r`Using the structures of formic acid, acetaldehyde and propane in the figure, match each compound to its viscosity.

| Viscosity (mPa·s) at 25 °C and 1 atm | 0.008 | 0.295 | 1.784 |
|---|---|---|---|
| Compound | ? | ? | ? |`,
          blanks: [
            { label: '0.008 mPa·s', type: 'text', accept: ['propane', 'propana', 'C3H8', 'CH3CH2CH3'] },
            { label: '0.295 mPa·s', type: 'text', accept: ['acetaldehyde', 'asetaldehid', 'asetaldehida', 'ethanal', 'etanal', 'CH3CHO'] },
            { label: '1.784 mPa·s', type: 'text', accept: ['formic acid', 'asam format', 'methanoic acid', 'asam metanoat', 'HCOOH'] },
          ],
          hints: [
            r`For molecules of similar size, viscosity rises with the strength of the intermolecular forces.`,
            r`Use your answers to part A for these three compounds. Also: at 25 °C and 1 atm, is propane a liquid or a gas?`,
          ],
          work: [
            r`IMF strength: formic acid (H-bonding) > acetaldehyde (dipole–dipole) > propane (London).`,
            r`Highest viscosity 1.784 mPa·s → formic acid; middle 0.295 → acetaldehyde.`,
            r`0.008 mPa·s is a gas-like value: propane (a gas at 25 °C, 1 atm).`,
          ],
          explanation: r`Viscosity is resistance to flow; for molecules of similar size it increases with the strength of the intermolecular forces (L11 s47–49).

| Viscosity (mPa·s) | 0.008 | 0.295 | 1.784 |
|---|---|---|---|
| Compound | **propane** | **acetaldehyde** | **formic acid** |

Formic acid hydrogen-bonds (strongest attraction, most viscous); acetaldehyde has only dipole–dipole forces; propane has only London forces and is in fact a gas at 25 °C and 1 atm, which is why its viscosity is so tiny (gases also have viscosity, L11 s48).`,
          indo: {
            stem: r`Berdasarkan struktur asam format, asetaldehid, dan propana pada gambar, lengkapi tabel berikut dengan senyawa yang bersesuaian dengan masing-masing nilai viskositas.

| Viskositas (mPa.s) pada 25 °C dan 1 atm | 0,008 | 0,295 | 1,784 |
|---|---|---|---|
| Senyawa | ? | ? | ? |`,
            labels: ['0,008 mPa·s', '0,295 mPa·s', '1,784 mPa·s'],
            hints: [
              r`Untuk molekul berukuran mirip, viskositas naik dengan kekuatan gaya antarmolekul.`,
              r`Gunakan jawaban bagian A untuk ketiga senyawa ini. Juga: pada 25 °C dan 1 atm, propana berwujud cair atau gas?`,
            ],
            work: [
              r`Kekuatan GAM: asam format (ikatan H) > asetaldehid (dipol–dipol) > propana (London).`,
              r`Viskositas tertinggi 1,784 mPa·s → asam format; tengah 0,295 → asetaldehid.`,
              r`0,008 mPa·s adalah nilai khas gas: propana (gas pada 25 °C, 1 atm).`,
            ],
            explanation: r`Viskositas adalah hambatan terhadap aliran; untuk molekul berukuran mirip, viskositas naik dengan kekuatan gaya antarmolekul (L11 s47–49).

| Viskositas (mPa·s) | 0,008 | 0,295 | 1,784 |
|---|---|---|---|
| Senyawa | **propana** | **asetaldehid** | **asam format** |

Asam format berikatan hidrogen (tarikan terkuat, paling kental); asetaldehid hanya dipol–dipol; propana hanya gaya London dan sebenarnya berwujud gas pada 25 °C dan 1 atm, sehingga viskositasnya sangat kecil (gas pun memiliki viskositas, L11 s48).`,
          },
        },
        {
          id: 'u25s2-4d', lecture: 'L12', topic: 'Phase diagrams & supercritical fluids', source: 'past', difficulty: 2,
          past: { paper: 'uas-2025-s2', label: '4D', points: 3 },
          kind: 'open',
          stem: r`On the empty P (atm) vs T (°C) axes, sketch the phase diagram of propane using these data: critical point at 96.8 °C and 42.5 atm; triple point at −187.7 °C and $1.7\times10^{-9}$ atm; normal boiling point −42.1 °C; normal melting point −187.7 °C.`,
          answer: r`- **Triple point** at (−187.7 °C, $1.7\times10^{-9}$ atm), just above the T axis.
- **Solid–gas (sublimation) curve**: from low T up to the triple point.
- **Solid–liquid (melting) line**: rises almost **vertically** from the triple point (normal m.p. = triple-point T = −187.7 °C), leaning slightly to the right (solid denser than liquid).
- **Liquid–gas (vapour-pressure) curve**: rises from the triple point through (−42.1 °C, 1 atm) and ends at the **critical point** (96.8 °C, 42.5 atm).
- Dashed line at 1 atm crossing the melting line at −187.7 °C and the vapour-pressure curve at −42.1 °C; axis ticks at these values.`,
          rubric: [
            'Triple point at −187.7 °C, 1.7×10⁻⁹ atm, where three curves meet',
            'Melting line nearly vertical at −187.7 °C (slight positive slope)',
            'Vapour-pressure curve passes through (−42.1 °C, 1 atm) and ends at the critical point (96.8 °C, 42.5 atm)',
            'Sublimation curve below the triple point; axes/ticks labelled with the given values',
          ],
          hints: [
            r`Plot the four points first: triple point, the normal m.p. and b.p. (both at 1 atm), and the critical point.`,
            r`Three curves meet at the triple point: sublimation (solid–gas), melting (solid–liquid) and vapour pressure (liquid–gas). Which one ends at the critical point?`,
            r`The normal melting point and the triple point have the same temperature. What does that say about the slope of the melting line?`,
          ],
          work: [
            r`Mark the triple point (−187.7 °C, $1.7\times10^{-9}$ atm) close to the T axis.`,
            r`Draw the vapour-pressure curve from the triple point through (−42.1 °C, 1 atm) up to the critical point (96.8 °C, 42.5 atm), where it stops.`,
            r`Draw the melting line almost straight up from the triple point (m.p. at 1 atm is also −187.7 °C), tilting slightly right.`,
            r`Draw the sublimation curve from the triple point down to lower T.`,
          ],
          explanation: r`A phase diagram (L12 s47–49) has three boundary curves meeting at the triple point.

- The **triple point** (−187.7 °C, $1.7\times10^{-9}$ atm) sits practically on the T axis.
- The **liquid–gas (vapour-pressure) curve** rises from the triple point, passes through the normal boiling point (−42.1 °C, 1 atm) and **ends at the critical point** (96.8 °C, 42.5 atm). Beyond it there is no liquid–gas boundary.
- The **solid–liquid line** starts at the triple point and rises almost **vertically**: the normal melting point (1 atm) has the same temperature as the triple point, −187.7 °C. Like most substances (not water), it tilts slightly to the right.
- The **solid–gas (sublimation) curve** runs from low temperature up to the triple point.

Because the pressures span $10^{-9}$ to 42.5 atm, this is a sketch, not to scale. The student key's sketch has these features.`,
          indo: {
            stem: r`Lengkapi gambar di bawah ini dengan sketsa diagram fasa propana menggunakan data berikut: Titik kritis pada 96,8 °C pada 42,5 atm; titik tripel pada −187,7 °C pada $1{,}7\times10^{-9}$ atm; titik didih normal propana pada −42,1 °C; dan titik leleh normal propana pada −187,7 °C.`,
            answer: r`- **Titik tripel** pada (−187,7 °C, $1{,}7\times10^{-9}$ atm), tepat di atas sumbu T.
- **Kurva padat–gas (sublimasi)**: dari T rendah sampai titik tripel.
- **Garis padat–cair (leleh)**: naik hampir **tegak lurus** dari titik tripel (titik leleh normal = suhu titik tripel = −187,7 °C), sedikit miring ke kanan.
- **Kurva cair–gas (tekanan uap)**: naik dari titik tripel melalui (−42,1 °C, 1 atm) dan berakhir di **titik kritis** (96,8 °C, 42,5 atm).
- Garis putus-putus pada 1 atm memotong garis leleh di −187,7 °C dan kurva tekanan uap di −42,1 °C.`,
            rubric: [
              'Titik tripel pada −187,7 °C, 1,7×10⁻⁹ atm, tempat tiga kurva bertemu',
              'Garis leleh hampir tegak di −187,7 °C (kemiringan sedikit positif)',
              'Kurva tekanan uap melalui (−42,1 °C, 1 atm) dan berakhir di titik kritis (96,8 °C, 42,5 atm)',
              'Kurva sublimasi di bawah titik tripel; sumbu diberi nilai yang diketahui',
            ],
            hints: [
              r`Plot keempat titik dulu: titik tripel, titik leleh dan titik didih normal (keduanya pada 1 atm), dan titik kritis.`,
              r`Tiga kurva bertemu di titik tripel: sublimasi (padat–gas), leleh (padat–cair) dan tekanan uap (cair–gas). Mana yang berakhir di titik kritis?`,
              r`Titik leleh normal dan titik tripel bersuhu sama. Apa artinya bagi kemiringan garis leleh?`,
            ],
            work: [
              r`Tandai titik tripel (−187,7 °C, $1{,}7\times10^{-9}$ atm) dekat sumbu T.`,
              r`Gambar kurva tekanan uap dari titik tripel melalui (−42,1 °C, 1 atm) sampai titik kritis (96,8 °C, 42,5 atm), lalu berhenti.`,
              r`Gambar garis leleh hampir tegak dari titik tripel (titik leleh pada 1 atm juga −187,7 °C), sedikit miring ke kanan.`,
              r`Gambar kurva sublimasi dari titik tripel ke T yang lebih rendah.`,
            ],
            explanation: r`Diagram fasa (L12 s47–49) memiliki tiga kurva batas yang bertemu di titik tripel.

- **Titik tripel** (−187,7 °C, $1{,}7\times10^{-9}$ atm) praktis berada di sumbu T.
- **Kurva cair–gas** naik dari titik tripel, melalui titik didih normal (−42,1 °C, 1 atm) dan **berakhir di titik kritis** (96,8 °C, 42,5 atm).
- **Garis padat–cair** naik hampir **tegak**: titik leleh normal bersuhu sama dengan titik tripel, −187,7 °C. Seperti kebanyakan zat (bukan air), garis ini sedikit miring ke kanan.
- **Kurva padat–gas (sublimasi)** dari suhu rendah sampai titik tripel.

Karena tekanan berkisar $10^{-9}$ sampai 42,5 atm, gambar ini sketsa, tidak berskala. Sketsa kunci mahasiswa memuat ciri-ciri ini.`,
          },
        },
        {
          id: 'u25s2-4d-i', lecture: 'L12', topic: 'Phase diagrams & supercritical fluids', source: 'past', difficulty: 1,
          past: { paper: 'uas-2025-s2', label: '4D(i)', points: 2 },
          kind: 'open',
          stem: r`Write directly on your phase diagram: the phases of propane (solid, liquid, gas, supercritical fluid), and the critical point (label it A) and the triple point (label it B).`,
          answer: r`- **Solid**: the region at low T / high P, left of the melting line.
- **Liquid**: between the melting line and the vapour-pressure curve, below the critical point.
- **Gas**: below the sublimation and vapour-pressure curves (high T / low P).
- **Supercritical fluid**: the region above 42.5 atm **and** above 96.8 °C (top right of the critical point).
- **A** at the end of the vapour-pressure curve (96.8 °C, 42.5 atm); **B** where the three curves meet (−187.7 °C, $1.7\times10^{-9}$ atm).`,
          rubric: [
            'Solid region on the left (low T, high P), liquid region in the middle, gas region at the bottom right',
            'Supercritical fluid region at T > 96.8 °C and P > 42.5 atm',
            'A marked at the critical point (end of the liquid–gas curve)',
            'B marked at the triple point (meeting point of the three curves)',
          ],
          hints: [
            r`Higher pressure favours the denser phase; higher temperature favours the gas.`,
            r`The supercritical region lies beyond both the critical temperature and the critical pressure.`,
          ],
          work: [
            r`Left of the melting line: solid. Between the melting line and the vapour-pressure curve: liquid. Below/right of the curves: gas.`,
            r`Top right, beyond $T_c$ = 96.8 °C and $P_c$ = 42.5 atm: supercritical fluid.`,
            r`A = critical point (end of liquid–gas curve); B = triple point.`,
          ],
          explanation: r`On a P–T phase diagram (L12 s48), raising P at constant T favours the more compact phase, and raising T at constant P favours the gas. So the **solid** region is on the left (low T), the **liquid** region lies between the melting line and the vapour-pressure curve, and the **gas** region lies below/right of the vapour-pressure and sublimation curves. Above both $T_c = 96.8$ °C and $P_c = 42.5$ atm is the **supercritical fluid** region, where liquid and gas can no longer be told apart (L12 s52).

Label **A** at the critical point, the upper end of the liquid–gas curve, and **B** at the triple point, where solid, liquid and gas coexist (L12 s47).`,
          indo: {
            stem: r`Tuliskan langsung pada diagram fasa di atas: wujud propana (padat, cair, gas, fluida superkritis), serta titik kritis (beri lambang A) dan titik tripel (beri lambang B) propana.`,
            answer: r`- **Padat**: daerah T rendah / P tinggi, di kiri garis leleh.
- **Cair**: di antara garis leleh dan kurva tekanan uap, di bawah titik kritis.
- **Gas**: di bawah kurva sublimasi dan tekanan uap (T tinggi / P rendah).
- **Fluida superkritis**: daerah di atas 42,5 atm **dan** di atas 96,8 °C (kanan atas titik kritis).
- **A** di ujung kurva tekanan uap (96,8 °C, 42,5 atm); **B** di pertemuan tiga kurva (−187,7 °C, $1{,}7\times10^{-9}$ atm).`,
            rubric: [
              'Daerah padat di kiri (T rendah, P tinggi), cair di tengah, gas di kanan bawah',
              'Daerah fluida superkritis pada T > 96,8 °C dan P > 42,5 atm',
              'A ditandai di titik kritis (ujung kurva cair–gas)',
              'B ditandai di titik tripel (pertemuan tiga kurva)',
            ],
            hints: [
              r`Tekanan tinggi menguntungkan fasa yang lebih rapat; suhu tinggi menguntungkan gas.`,
              r`Daerah superkritis berada di atas suhu kritis dan tekanan kritis sekaligus.`,
            ],
            work: [
              r`Kiri garis leleh: padat. Antara garis leleh dan kurva tekanan uap: cair. Bawah/kanan kurva: gas.`,
              r`Kanan atas, melewati $T_c$ = 96,8 °C dan $P_c$ = 42,5 atm: fluida superkritis.`,
              r`A = titik kritis (ujung kurva cair–gas); B = titik tripel.`,
            ],
            explanation: r`Pada diagram fasa P–T (L12 s48), menaikkan P pada T tetap menguntungkan fasa yang lebih rapat, dan menaikkan T pada P tetap menguntungkan gas. Jadi daerah **padat** di kiri, daerah **cair** di antara garis leleh dan kurva tekanan uap, dan daerah **gas** di bawah/kanan kurva tekanan uap dan sublimasi. Di atas $T_c = 96{,}8$ °C dan $P_c = 42{,}5$ atm adalah daerah **fluida superkritis** (L12 s52).

Beri label **A** pada titik kritis, ujung atas kurva cair–gas, dan **B** pada titik tripel, tempat padat, cair dan gas berada dalam kesetimbangan (L12 s47).`,
          },
        },
        {
          id: 'u25s2-4d-ii', lecture: 'L12', topic: 'Phase diagrams & supercritical fluids', source: 'past', difficulty: 2,
          past: { paper: 'uas-2025-s2', label: '4D(ii)', points: 2 },
          kind: 'short',
          stem: r`Write all the phase changes that occur when propane at −200 °C and 30 atm is heated to 100 °C at constant pressure.`,
          blanks: [
            { label: 'First change', type: 'text', accept: ['melting', 'fusion', 'melt', 'solid to liquid', 'solid -> liquid', 'solid → liquid', 'meleleh', 'melebur', 'peleburan', 'pelelehan', 'mencair', 'padat ke cair', 'padat menjadi cair', 'padat -> cair', 'padat → cair'], wrong: [{ match: 'sublimation', msg: 'At 30 atm the horizontal line passes far above the triple point (1.7×10⁻⁹ atm), so it crosses the melting line, not the sublimation curve.' }] },
            { label: 'Second change', type: 'text', accept: ['vaporization', 'vaporisation', 'evaporation', 'boiling', 'liquid to gas', 'liquid -> gas', 'liquid → gas', 'menguap', 'penguapan', 'mendidih', 'cair ke gas', 'cair menjadi gas', 'cair -> gas', 'cair → gas'], wrong: [{ match: 'supercritical fluid', msg: '30 atm is below the critical pressure (42.5 atm), so the liquid boils to gas; at 100 °C and 30 atm it is a gas, not a supercritical fluid.' }] },
          ],
          hints: [
            r`Locate the start point: −200 °C is below the triple-point temperature. Which phase is that?`,
            r`Draw a horizontal line at 30 atm. Compare 30 atm with the triple-point and critical pressures: which boundaries does the line cross?`,
          ],
          work: [
            r`Start: −200 °C < −187.7 °C, at 30 atm → solid.`,
            r`Heating crosses the almost vertical melting line near −187.7 °C → **melting** (solid → liquid).`,
            r`30 atm < $P_c$ = 42.5 atm, so the line then crosses the vapour-pressure curve (somewhere below 96.8 °C) → **vaporisation** (liquid → gas).`,
            r`At 100 °C and 30 atm propane is a gas (not supercritical, since P < 42.5 atm).`,
          ],
          explanation: r`Follow a horizontal line at 30 atm on the phase diagram from −200 °C to 100 °C.

- At −200 °C (below the triple-point temperature −187.7 °C) propane is **solid**.
- The line meets the nearly vertical melting line at about −187.7 °C: **melting**, solid → liquid.
- Since 30 atm is above the triple-point pressure but **below the critical pressure** (42.5 atm), the line then meets the vapour-pressure curve before 96.8 °C: **vaporisation (boiling)**, liquid → gas.
- At 100 °C it remains a gas. Although $T > T_c$, $P < P_c$, so it is not a supercritical fluid.

So: **solid → liquid (melting) → gas (vaporisation)**, matching the student key.`,
          indo: {
            stem: r`Tuliskan semua perubahan fase yang terjadi ketika propana pada −200 °C dan tekanan 30 atm dinaikkan suhunya hingga 100 °C pada tekanan tetap.`,
            labels: ['Perubahan pertama', 'Perubahan kedua'],
            hints: [
              r`Tentukan titik awal: −200 °C di bawah suhu titik tripel. Fasa apakah itu?`,
              r`Tarik garis mendatar pada 30 atm. Bandingkan 30 atm dengan tekanan titik tripel dan tekanan kritis: batas mana yang dilalui garis itu?`,
            ],
            work: [
              r`Awal: −200 °C < −187,7 °C, pada 30 atm → padat.`,
              r`Pemanasan melewati garis leleh yang hampir tegak sekitar −187,7 °C → **meleleh** (padat → cair).`,
              r`30 atm < $P_c$ = 42,5 atm, jadi garis lalu memotong kurva tekanan uap (di bawah 96,8 °C) → **menguap** (cair → gas).`,
              r`Pada 100 °C dan 30 atm propana berwujud gas (bukan superkritis, karena P < 42,5 atm).`,
            ],
            explanation: r`Ikuti garis mendatar pada 30 atm dari −200 °C ke 100 °C.

- Pada −200 °C (di bawah suhu titik tripel −187,7 °C) propana **padat**.
- Garis memotong garis leleh sekitar −187,7 °C: **meleleh**, padat → cair.
- Karena 30 atm di atas tekanan titik tripel tetapi **di bawah tekanan kritis** (42,5 atm), garis lalu memotong kurva tekanan uap sebelum 96,8 °C: **menguap (mendidih)**, cair → gas.
- Pada 100 °C tetap gas. Walaupun $T > T_c$, $P < P_c$, jadi bukan fluida superkritis.

Jadi: **padat → cair (meleleh) → gas (menguap)**, sesuai kunci mahasiswa.`,
          },
        },
        {
          id: 'u25s2-4d-iii', lecture: 'L12', topic: 'Vapor pressure of solids & boiling point', source: 'past', difficulty: 2,
          past: { paper: 'uas-2025-s2', label: '4D(iii)', points: 4 },
          kind: 'numeric', answer: -13.4, unit: '°C', tol: { abs: 0.4 },
          steps: [
            { prompt: r`$T_1$, the normal boiling point in kelvin`, answer: 231.05, unit: 'K', tol: { abs: 0.2 } },
            { prompt: r`$1/T_2$`, answer: 3.850e-3, unit: 'K⁻¹', tol: { rel: 0.003 } },
            { prompt: r`$T_2$ in kelvin`, answer: 259.7, unit: 'K', tol: { abs: 0.4 } },
          ],
          stem: r`From the normal boiling point of propane and its standard enthalpy of vaporisation, $\Delta H_v^\circ = 19.1$ kJ/mol, find the boiling point of propane at 3 atm (in °C). Assume the enthalpy of vaporisation does not depend on temperature.`,
          hints: [
            r`(The slides treat this only qualitatively, L12 s38; the Clausius–Clapeyron equation is printed on the paper.) The normal boiling point is where the vapour pressure is 1 atm: that is your $(P_1, T_1)$.`,
            r`Use kelvin and J/mol: $T_1 = -42.1 + 273.15$, $\Delta H = 19100$ J/mol, $R = 8.314$ J/(mol·K).`,
            r`Rearrange: $\dfrac1{T_2} = \dfrac1{T_1} - \dfrac{R\ln(P_2/P_1)}{\Delta H}$.`,
          ],
          work: [
            r`$P_1 = 1$ atm, $T_1 = 231.05$ K; $P_2 = 3$ atm.`,
            r`$\dfrac{R\ln 3}{\Delta H} = \dfrac{8.314 \times 1.0986}{19100} = 4.782\times10^{-4}\ \text{K}^{-1}$.`,
            r`$\dfrac1{T_2} = \dfrac1{231.05} - 4.782\times10^{-4} = 4.328\times10^{-3} - 4.782\times10^{-4} = 3.850\times10^{-3}\ \text{K}^{-1}$.`,
            r`$T_2 = 259.7$ K $= -13.4$ °C.`,
          ],
          explanation: r`At the normal boiling point the vapour pressure equals 1 atm, so $P_1 = 1$ atm at $T_1 = -42.1 + 273.15 = 231.05$ K. The boiling point at 3 atm is the temperature $T_2$ at which the vapour pressure reaches 3 atm:

$$\ln\frac{3}{1} = \frac{19100}{8.314}\left(\frac1{231.05} - \frac1{T_2}\right)$$

$$\frac1{T_2} = \frac1{231.05} - \frac{8.314\times\ln 3}{19100} = 4.328\times10^{-3} - 4.782\times10^{-4} = 3.850\times10^{-3}\ \text{K}^{-1}$$

$$T_2 = 259.7\ \text{K} = \mathbf{-13.4\ °C}.$$

(Using 273 instead of 273.15 gives −13.4 to −13.6 °C.) Higher external pressure raises the boiling point (L12 s38), so the answer must lie above −42.1 °C: it does.

**Note:** the student answer key gets $T_2 = 259.5$ K correctly, but then writes $273 - 259.5 = 13.5$ °C. The conversion is $259.5 - 273 = -13.5$ °C; the boiling point at 3 atm is **below** 0 °C, not +13.5 °C.`,
          indo: {
            stem: r`Berdasarkan titik didih normal propana dan entalpi penguapan standar propana, $\Delta H_v^\circ = 19{,}1$ kJ·mol⁻¹, tentukan titik didih propana pada tekanan 3 atm (dalam satuan °C). Asumsi nilai entalpi penguapan tidak bergantung pada suhu.`,
            hints: [
              r`(Slide membahasnya secara kualitatif, L12 s38; persamaan Clausius–Clapeyron tercetak di soal.) Titik didih normal adalah saat tekanan uap 1 atm: itulah $(P_1, T_1)$.`,
              r`Gunakan kelvin dan J/mol: $T_1 = -42{,}1 + 273{,}15$, $\Delta H = 19100$ J/mol, $R = 8{,}314$ J/(mol·K).`,
              r`Susun ulang: $\dfrac1{T_2} = \dfrac1{T_1} - \dfrac{R\ln(P_2/P_1)}{\Delta H}$.`,
            ],
            work: [
              r`$P_1 = 1$ atm, $T_1 = 231{,}05$ K; $P_2 = 3$ atm.`,
              r`$\dfrac{R\ln 3}{\Delta H} = \dfrac{8{,}314 \times 1{,}0986}{19100} = 4{,}782\times10^{-4}\ \text{K}^{-1}$.`,
              r`$\dfrac1{T_2} = 4{,}328\times10^{-3} - 4{,}782\times10^{-4} = 3{,}850\times10^{-3}\ \text{K}^{-1}$.`,
              r`$T_2 = 259{,}7$ K $= -13{,}4$ °C.`,
            ],
            explanation: r`Pada titik didih normal tekanan uap 1 atm, jadi $P_1 = 1$ atm pada $T_1 = -42{,}1 + 273{,}15 = 231{,}05$ K. Titik didih pada 3 atm adalah suhu $T_2$ saat tekanan uap mencapai 3 atm:

$$\ln\frac{3}{1} = \frac{19100}{8{,}314}\left(\frac1{231{,}05} - \frac1{T_2}\right)$$

$$\frac1{T_2} = 4{,}328\times10^{-3} - 4{,}782\times10^{-4} = 3{,}850\times10^{-3}\ \text{K}^{-1}$$

$$T_2 = 259{,}7\ \text{K} = \mathbf{-13{,}4\ °C}.$$

Tekanan luar yang lebih tinggi menaikkan titik didih (L12 s38), jadi jawabannya harus di atas −42,1 °C: benar.

**Catatan:** kunci jawaban mahasiswa benar mendapat $T_2 = 259{,}5$ K, tetapi menulis $273 - 259{,}5 = 13{,}5$ °C. Konversi yang benar $259{,}5 - 273 = -13{,}5$ °C; titik didih pada 3 atm **di bawah** 0 °C, bukan +13,5 °C.`,
          },
        },
        {
          id: 'u25s2-4e', lecture: 'L11', topic: 'Viscosity & solubility', source: 'past', difficulty: 1,
          past: { paper: 'uas-2025-s2', label: '4E', points: 2 },
          kind: 'open',
          stem: r`In an LPG cylinder propane is liquid because of the high pressure. If the cylinder is contaminated with water, the mixture separates into two phases. Explain this using the principles of solubility.`,
          answer: r`"Like dissolves like." Water is polar and its molecules are held together by strong hydrogen bonds; propane is nonpolar with only London forces. Propane–water attractions (weak London/dipole–induced-dipole) are much weaker than the water–water hydrogen bonds they would have to replace, so mixing is unfavourable: the two liquids stay immiscible and form two layers (the less dense liquid propane on top).`,
          rubric: [
            'Water is polar with hydrogen bonding; propane is nonpolar with only London forces',
            'Applies "like dissolves like" / dissimilar IMFs',
            'Propane–water attractions too weak to replace water–water hydrogen bonds, so they do not mix (two phases)',
          ],
          hints: [
            r`Compare the intermolecular forces in liquid water and in liquid propane.`,
            r`For one liquid to dissolve in another, the new solute–solvent attractions must make up for the solvent–solvent attractions that are broken.`,
          ],
          work: [
            r`Water: polar, strong hydrogen bonds. Propane: nonpolar, London forces only.`,
            r`Dissolving propane would break water–water hydrogen bonds but only form weak propane–water attractions.`,
            r`That is energetically unfavourable, so the liquids are immiscible: two layers form ("like dissolves like").`,
          ],
          explanation: r`Solubility follows **"like dissolves like"** (L11 s51). Water is a polar molecule whose molecules are bound by strong hydrogen bonds; propane is nonpolar and its molecules attract only through weak London forces. For propane to dissolve, water–water hydrogen bonds would have to be broken and replaced by propane–water attractions, which are only weak (London / dipole–induced dipole). The energy gained does not repay the energy lost, so the two liquids do not mix: the cylinder contains two separate liquid phases, with the less dense propane layer floating on the water.`,
          indo: {
            stem: r`Dalam tabung LPG, propana berwujud cair akibat tekanan tinggi. Jika terjadi kontaminasi air, campuran dalam tabung akan terpisah menjadi dua fase. Jelaskan fenomena tersebut berdasarkan prinsip kelarutan.`,
            answer: r`"Like dissolves like." Air polar dan molekulnya saling terikat ikatan hidrogen yang kuat; propana nonpolar dengan gaya London saja. Tarikan propana–air (London/dipol–dipol terinduksi, lemah) jauh lebih lemah daripada ikatan hidrogen air–air yang harus digantikan, sehingga pencampuran tidak menguntungkan: kedua cairan tidak bercampur dan membentuk dua lapisan (propana cair yang lebih ringan di atas).`,
            rubric: [
              'Air polar dengan ikatan hidrogen; propana nonpolar dengan gaya London saja',
              'Menerapkan "like dissolves like" / GAM yang tidak serupa',
              'Tarikan propana–air terlalu lemah untuk menggantikan ikatan hidrogen air–air, sehingga tidak bercampur (dua fase)',
            ],
            hints: [
              r`Bandingkan gaya antarmolekul dalam air cair dan propana cair.`,
              r`Agar satu cairan larut dalam cairan lain, tarikan zat terlarut–pelarut yang baru harus mengimbangi tarikan pelarut–pelarut yang diputus.`,
            ],
            work: [
              r`Air: polar, ikatan hidrogen kuat. Propana: nonpolar, hanya gaya London.`,
              r`Melarutkan propana berarti memutus ikatan hidrogen air–air tetapi hanya membentuk tarikan propana–air yang lemah.`,
              r`Ini tidak menguntungkan secara energi, jadi kedua cairan tidak bercampur: terbentuk dua lapisan ("like dissolves like").`,
            ],
            explanation: r`Kelarutan mengikuti **"like dissolves like"** (L11 s51). Air adalah molekul polar yang saling terikat ikatan hidrogen kuat; propana nonpolar dan molekulnya hanya saling tarik melalui gaya London yang lemah. Agar propana larut, ikatan hidrogen air–air harus diputus dan digantikan tarikan propana–air yang lemah. Energi yang diperoleh tidak sebanding dengan energi yang hilang, sehingga kedua cairan tidak bercampur: tabung berisi dua fase cair terpisah, dengan lapisan propana yang lebih ringan di atas air.`,
          },
        },
      ],
    },
    /* ───────────────────────── Problem 5 ───────────────────────── */
    {
      n: 5, points: 17,
      intro: r`A rock extract yields a metal sample. A series of analyses was carried out to identify the solid metal. The data show that the metal has a **cubic** crystal structure with **coordination number 12**. First-order X-ray diffraction with wavelength 0.15406 nm gives a peak at $2\theta = 44.39°$. The unit-cell edge length of the metal is 407.86 pm.

*Figure (part B): three cubic unit cells. **A**: atoms on the 8 corners and at the centre of each of the 6 faces. **B**: atoms on the 8 corners and one at the body centre (lines drawn from the centre to the corners). **C**: atoms on the 8 corners only. Next to them are three tick boxes: simple cubic, body-centred cubic, face-centred cubic.*`,
      introId: r`Ekstrak batuan menghasilkan suatu cuplikan logam. Serangkaian analisis dilakukan untuk mengetahui identitas padatan logam tersebut. Berdasarkan data yang diperoleh, logam tersebut memiliki struktur kristal kubus dengan bilangan koordinasi 12. Pengukuran difraksi sinar-X orde pertama menggunakan panjang gelombang 0,15406 nm menghasilkan puncak pada sudut 2θ sebesar 44,39°. Diketahui panjang rusuk sel satuan logam tersebut adalah 407,86 pm.

*Gambar (bagian B): tiga sel satuan kubus. **A**: atom di 8 pojok dan di pusat tiap 6 muka. **B**: atom di 8 pojok dan satu di pusat badan (garis dari pusat ke pojok). **C**: atom di 8 pojok saja. Di sampingnya ada tiga kotak centang: kubus sederhana, kubus berpusat badan, kubus berpusat muka.*`,
      parts: [
        {
          id: 'u25s2-5a', lecture: 'L12', topic: 'X-ray diffraction & Bragg equation', source: 'past', difficulty: 1,
          past: { paper: 'uas-2025-s2', label: '5A', points: 3 },
          kind: 'numeric', answer: 203.9, unit: 'pm', tol: { rel: 0.005 },
          steps: [
            { prompt: r`$\theta$ (degrees)`, answer: 22.195, unit: '°', tol: { abs: 0.01 } },
            { prompt: r`$\sin\theta$`, answer: 0.37776, tol: { rel: 0.002 } },
          ],
          stem: r`Calculate the interplanar spacing $d$ in pm.`,
          hints: [
            r`The diffractometer reports $2\theta$; Bragg's equation needs $\theta$.`,
            r`First order means $n = 1$. Convert λ to pm: 0.15406 nm = 154.06 pm.`,
            r`$d = \dfrac{n\lambda}{2\sin\theta}$. Make sure your calculator is in degree mode.`,
          ],
          work: [
            r`$\theta = 44.39°/2 = 22.195°$; $\sin\theta = 0.37776$.`,
            r`$\lambda = 0.15406\ \text{nm} = 154.06\ \text{pm}$, $n = 1$.`,
            r`$d = \dfrac{154.06}{2 \times 0.37776} = 203.9\ \text{pm}$.`,
          ],
          explanation: r`Bragg's equation (L12 s22): $n\lambda = 2d\sin\theta$. The peak is at $2\theta = 44.39°$, so $\theta = 22.195°$ and $\sin\theta = 0.37776$. With $n = 1$ and $\lambda = 154.06$ pm:

$$d = \frac{1 \times 154.06\ \text{pm}}{2 \times 0.37776} = \mathbf{203.9\ pm}.$$

(Check: $d = a/2 = 407.86/2 = 203.93$ pm, so this peak comes from the (200) planes of the cubic cell.) The student key gives the same value.`,
          indo: {
            stem: r`Hitung jarak antar bidang ($d$) dalam pm.`,
            hints: [
              r`Difraktometer melaporkan $2\theta$; persamaan Bragg memerlukan $\theta$.`,
              r`Orde pertama berarti $n = 1$. Ubah λ ke pm: 0,15406 nm = 154,06 pm.`,
              r`$d = \dfrac{n\lambda}{2\sin\theta}$. Pastikan kalkulator dalam mode derajat.`,
            ],
            work: [
              r`$\theta = 44{,}39°/2 = 22{,}195°$; $\sin\theta = 0{,}37776$.`,
              r`$\lambda = 0{,}15406\ \text{nm} = 154{,}06\ \text{pm}$, $n = 1$.`,
              r`$d = \dfrac{154{,}06}{2 \times 0{,}37776} = 203{,}9\ \text{pm}$.`,
            ],
            explanation: r`Persamaan Bragg (L12 s22): $n\lambda = 2d\sin\theta$. Puncak pada $2\theta = 44{,}39°$, jadi $\theta = 22{,}195°$ dan $\sin\theta = 0{,}37776$. Dengan $n = 1$ dan $\lambda = 154{,}06$ pm:

$$d = \frac{154{,}06\ \text{pm}}{2 \times 0{,}37776} = \mathbf{203{,}9\ pm}.$$

(Cek: $d = a/2 = 203{,}93$ pm, jadi puncak ini berasal dari bidang (200) sel kubus.) Kunci mahasiswa memberi nilai yang sama.`,
          },
        },
        {
          id: 'u25s2-5b', lecture: 'L12', topic: 'Cubic unit cells', source: 'past', difficulty: 1,
          past: { paper: 'uas-2025-s2', label: '5B', points: 4 },
          kind: 'short',
          stem: r`Circle the one unit cell in the figure (A, B or C) that fits the information in this problem, and tick the correct name for it.`,
          blanks: [
            { label: 'Unit cell (A/B/C)', type: 'text', accept: ['A', 'cell A', 'sel A'], wrong: [{ match: 'B', msg: 'B is body-centred cubic: each atom touches only 8 neighbours.' }, { match: 'C', msg: 'C is simple cubic: each atom touches only 6 neighbours.' }] },
            { label: 'Name', type: 'text', accept: ['face-centred cubic', 'face-centered cubic', 'face centred cubic', 'face centered cubic', 'fcc', 'cubic close packed', 'cubic close-packed', 'ccp', 'kubus berpusat muka', 'kubus pusat muka', 'berpusat muka'], wrong: [{ match: 'body-centred cubic', msg: 'Body-centred cubic has coordination number 8, not 12.' }, { match: 'simple cubic', msg: 'Simple cubic has coordination number 6, not 12.' }] },
          ],
          hints: [
            r`The key datum is the coordination number: how many nearest neighbours each atom has.`,
            r`Simple cubic: 6; body-centred cubic: 8; which cubic cell gives 12?`,
          ],
          work: [
            r`Coordination numbers: simple cubic 6, bcc 8, fcc 12.`,
            r`CN = 12 → face-centred cubic (cubic close packing).`,
            r`Picture A has atoms on the corners and face centres: circle A, tick "face-centred cubic".`,
          ],
          explanation: r`The coordination number (number of nearest neighbours) distinguishes the cubic cells: simple cubic 6, body-centred cubic 8, face-centred cubic 12 (fcc is the cubic close-packed arrangement, L12 s6–9). A coordination number of 12 therefore means **face-centred cubic**, which is picture **A** (atoms on the 8 corners and the 6 face centres). B is bcc and C is simple cubic.`,
          indo: {
            stem: r`Lingkari salah satu tipe sel satuan dari gambar yang disediakan di bawah sesuai dengan informasi pada soal ini dan pilih (centang) nama yang tepat untuk sel satuan yang anda pilih.`,
            labels: ['Sel satuan (A/B/C)', 'Nama'],
            hints: [
              r`Data kuncinya bilangan koordinasi: berapa tetangga terdekat tiap atom.`,
              r`Kubus sederhana: 6; kubus berpusat badan: 8; sel kubus mana yang memberi 12?`,
            ],
            work: [
              r`Bilangan koordinasi: kubus sederhana 6, kubus berpusat badan 8, kubus berpusat muka 12.`,
              r`BK = 12 → kubus berpusat muka (susunan rapat kubus).`,
              r`Gambar A memiliki atom di pojok dan pusat muka: lingkari A, centang "kubus berpusat muka".`,
            ],
            explanation: r`Bilangan koordinasi (jumlah tetangga terdekat) membedakan sel kubus: kubus sederhana 6, berpusat badan 8, berpusat muka 12 (fcc adalah susunan rapat kubus, L12 s6–9). Bilangan koordinasi 12 berarti **kubus berpusat muka**, yaitu gambar **A** (atom di 8 pojok dan 6 pusat muka). B adalah kubus berpusat badan dan C kubus sederhana.`,
          },
        },
        {
          id: 'u25s2-5c', lecture: 'L12', topic: 'Atomic radius & density from unit cells', source: 'past', difficulty: 2,
          past: { paper: 'uas-2025-s2', label: '5C', points: 3 },
          kind: 'numeric', answer: 144.2, unit: 'pm', tol: { rel: 0.005 },
          steps: [
            { prompt: r`Face diagonal $a\sqrt2$`, answer: 576.8, unit: 'pm', tol: { rel: 0.003 } },
          ],
          stem: r`Calculate the atomic radius (in pm).`,
          hints: [
            r`In which direction do the atoms of an fcc cell touch each other: along the edge, the face diagonal or the body diagonal?`,
            r`Along the face diagonal there are a corner atom, a face-centre atom and another corner atom: that length equals $4r$.`,
            r`Use the edge length $a$ = 407.86 pm (not $d$ from part A).`,
          ],
          work: [
            r`fcc: atoms touch along the face diagonal, so $4r = a\sqrt2$.`,
            r`$a\sqrt2 = 407.86 \times 1.4142 = 576.8$ pm.`,
            r`$r = 576.8 / 4 = 144.2$ pm.`,
          ],
          explanation: r`In a face-centred cubic cell the atoms touch along the face diagonal (corner – face centre – corner), so the face diagonal holds $4r$ (L12 s24–25):

$$4r = a\sqrt2 \;\Rightarrow\; r = \frac{a\sqrt2}{4} = \frac{407.86 \times 1.4142}{4} = \mathbf{144.2\ pm}.$$

(This is the radius of gold, consistent with part E.)

**Note:** the student answer key uses $d = 203.91$ pm from part A in place of the edge length $a$ and gets 72.09 pm. That is wrong: the geometry relation involves the cell edge $a = 407.86$ pm, which the problem gives directly; $d$ is the spacing between diffracting planes, not the edge.`,
          indo: {
            stem: r`Hitung jari-jari atom (dalam pm).`,
            hints: [
              r`Ke arah mana atom-atom fcc saling bersentuhan: rusuk, diagonal muka, atau diagonal ruang?`,
              r`Sepanjang diagonal muka ada atom pojok, atom pusat muka, dan atom pojok lainnya: panjangnya sama dengan $4r$.`,
              r`Gunakan panjang rusuk $a$ = 407,86 pm (bukan $d$ dari bagian A).`,
            ],
            work: [
              r`fcc: atom bersentuhan sepanjang diagonal muka, jadi $4r = a\sqrt2$.`,
              r`$a\sqrt2 = 407{,}86 \times 1{,}4142 = 576{,}8$ pm.`,
              r`$r = 576{,}8 / 4 = 144{,}2$ pm.`,
            ],
            explanation: r`Pada sel kubus berpusat muka, atom bersentuhan sepanjang diagonal muka (pojok – pusat muka – pojok), sehingga diagonal muka sama dengan $4r$ (L12 s24–25):

$$4r = a\sqrt2 \;\Rightarrow\; r = \frac{407{,}86 \times 1{,}4142}{4} = \mathbf{144{,}2\ pm}.$$

(Ini jari-jari emas, sesuai bagian E.)

**Catatan:** kunci jawaban mahasiswa memakai $d = 203{,}91$ pm dari bagian A sebagai pengganti panjang rusuk $a$ dan mendapat 72,09 pm. Itu salah: hubungan geometri memakai rusuk sel $a = 407{,}86$ pm yang diberikan langsung di soal; $d$ adalah jarak antarbidang difraksi, bukan rusuk.`,
          },
        },
        {
          id: 'u25s2-5d', lecture: 'L12', topic: 'Atomic radius & density from unit cells', source: 'past', difficulty: 2,
          past: { paper: 'uas-2025-s2', label: '5D', points: 3 },
          kind: 'numeric', answer: 74.05, unit: '%', tol: { abs: 0.3 },
          steps: [
            { prompt: r`Atoms per unit cell`, answer: 4, tol: { abs: 0 } },
            { prompt: r`Volume of the atoms in one cell, $4 \times \tfrac43\pi r^3$`, answer: 5.024e7, unit: 'pm³', tol: { rel: 0.01 } },
            { prompt: r`Cell volume $a^3$`, answer: 6.785e7, unit: 'pm³', tol: { rel: 0.005 } },
          ],
          stem: r`Determine the percentage of the volume occupied by atoms (% packing efficiency).`,
          hints: [
            r`Count the atoms per fcc cell: corners count 1/8, face centres 1/2.`,
            r`Packing efficiency = (volume of the atoms in the cell) / (volume of the cell) × 100%.`,
            r`Use $r$ from part C and $V = \tfrac43\pi r^3$; or substitute $r = a\sqrt2/4$ to get a number that does not depend on $a$.`,
          ],
          work: [
            r`Atoms per cell: $8 \times \tfrac18 + 6 \times \tfrac12 = 4$.`,
            r`$V_{\text{atoms}} = 4 \times \tfrac43\pi(144.2)^3 = 5.024\times10^{7}\ \text{pm}^3$.`,
            r`$V_{\text{cell}} = (407.86)^3 = 6.785\times10^{7}\ \text{pm}^3$.`,
            r`Efficiency $= 5.024/6.785 \times 100\% = 74.0\%$ (exactly $\pi/(3\sqrt2) = 74.05\%$).`,
          ],
          explanation: r`An fcc cell contains $8\times\tfrac18 + 6\times\tfrac12 = 4$ atoms (L12 s14). With $r = 144.2$ pm:

$$V_{\text{atoms}} = 4\times\tfrac43\pi(144.2\ \text{pm})^3 = 5.024\times10^{7}\ \text{pm}^3,\qquad V_{\text{cell}} = a^3 = (407.86\ \text{pm})^3 = 6.785\times10^{7}\ \text{pm}^3$$

$$\text{packing efficiency} = \frac{5.024\times10^{7}}{6.785\times10^{7}}\times100\% = \mathbf{74.0\%}.$$

Substituting $r = a\sqrt2/4$ shows the result is the same for every fcc metal: $\dfrac{16\pi r^3/3}{(2\sqrt2 r)^3} = \dfrac{\pi}{3\sqrt2} = 0.7405$. The student key gives 74%, which is correct. (The key's wrong radius from part C was not used here; with $r = 72.09$ pm the result would have been about 9%.)`,
          indo: {
            stem: r`Tentukan persentase volume yang terisi oleh atom (% packing efficiency).`,
            hints: [
              r`Hitung atom per sel fcc: pojok bernilai 1/8, pusat muka 1/2.`,
              r`Efisiensi pengepakan = (volume atom dalam sel) / (volume sel) × 100%.`,
              r`Gunakan $r$ dari bagian C dan $V = \tfrac43\pi r^3$; atau substitusi $r = a\sqrt2/4$ agar hasilnya tidak bergantung pada $a$.`,
            ],
            work: [
              r`Atom per sel: $8 \times \tfrac18 + 6 \times \tfrac12 = 4$.`,
              r`$V_{\text{atom}} = 4 \times \tfrac43\pi(144{,}2)^3 = 5{,}024\times10^{7}\ \text{pm}^3$.`,
              r`$V_{\text{sel}} = (407{,}86)^3 = 6{,}785\times10^{7}\ \text{pm}^3$.`,
              r`Efisiensi $= 5{,}024/6{,}785 \times 100\% = 74{,}0\%$ (tepatnya $\pi/(3\sqrt2) = 74{,}05\%$).`,
            ],
            explanation: r`Sel fcc berisi $8\times\tfrac18 + 6\times\tfrac12 = 4$ atom (L12 s14). Dengan $r = 144{,}2$ pm:

$$V_{\text{atom}} = 4\times\tfrac43\pi(144{,}2)^3 = 5{,}024\times10^{7}\ \text{pm}^3,\qquad V_{\text{sel}} = (407{,}86)^3 = 6{,}785\times10^{7}\ \text{pm}^3$$

$$\text{efisiensi} = \mathbf{74{,}0\%}.$$

Substitusi $r = a\sqrt2/4$ menunjukkan hasilnya sama untuk semua logam fcc: $\pi/(3\sqrt2) = 0{,}7405$. Kunci mahasiswa memberi 74%, yang benar.`,
          },
        },
        {
          id: 'u25s2-5e-i', lecture: 'L12', topic: 'Atomic radius & density from unit cells', source: 'past', difficulty: 2,
          past: { paper: 'uas-2025-s2', label: '5E(i)', points: 3 },
          kind: 'numeric', answer: 196.9, unit: 'g/mol', tol: { rel: 0.005 },
          steps: [
            { prompt: r`Cell volume $a^3$ in cm³`, answer: 6.785e-23, unit: 'cm³', tol: { rel: 0.005 } },
            { prompt: r`Mass of one unit cell ($\rho a^3$)`, answer: 1.308e-21, unit: 'g', tol: { rel: 0.005 } },
          ],
          stem: r`The density of the crystalline solid is 19.28 g/cm³. Determine the molar mass of the metal ($N_A = 6.022\times10^{23}$).`,
          hints: [
            r`Density = (mass of the atoms in one cell) / (volume of one cell).`,
            r`Mass of the atoms in one cell $= \dfrac{4 \times M}{N_A}$, with 4 atoms per fcc cell.`,
            r`Convert $a$ to cm first: 1 pm $= 10^{-10}$ cm.`,
          ],
          work: [
            r`$a = 407.86\ \text{pm} = 4.0786\times10^{-8}\ \text{cm}$; $a^3 = 6.785\times10^{-23}\ \text{cm}^3$.`,
            r`Mass of one cell $= \rho a^3 = 19.28 \times 6.785\times10^{-23} = 1.308\times10^{-21}$ g.`,
            r`$M = \dfrac{1.308\times10^{-21} \times 6.022\times10^{23}}{4} = 196.9$ g/mol.`,
          ],
          explanation: r`$$\rho = \frac{Z\,M}{N_A\,a^3} \;\Rightarrow\; M = \frac{\rho\,a^3\,N_A}{Z}$$

with $Z = 4$ atoms per fcc cell and $a = 407.86\ \text{pm} = 4.0786\times10^{-8}$ cm, so $a^3 = 6.785\times10^{-23}$ cm³:

$$M = \frac{19.28 \times 6.785\times10^{-23} \times 6.022\times10^{23}}{4} = \mathbf{196.9\ g/mol}.$$

The student key gives 196.93 g/mol, which is correct.`,
          indo: {
            stem: r`Jika diketahui massa jenis padatan kristal tersebut adalah 19,28 g/cm³, tentukan massa molar logam tersebut. (diketahui $N_A = 6{,}022\times10^{23}$)`,
            hints: [
              r`Massa jenis = (massa atom dalam satu sel) / (volume satu sel).`,
              r`Massa atom dalam satu sel $= \dfrac{4 \times M}{N_A}$, dengan 4 atom per sel fcc.`,
              r`Ubah $a$ ke cm dulu: 1 pm $= 10^{-10}$ cm.`,
            ],
            work: [
              r`$a = 407{,}86\ \text{pm} = 4{,}0786\times10^{-8}\ \text{cm}$; $a^3 = 6{,}785\times10^{-23}\ \text{cm}^3$.`,
              r`Massa satu sel $= \rho a^3 = 19{,}28 \times 6{,}785\times10^{-23} = 1{,}308\times10^{-21}$ g.`,
              r`$M = \dfrac{1{,}308\times10^{-21} \times 6{,}022\times10^{23}}{4} = 196{,}9$ g/mol.`,
            ],
            explanation: r`$$\rho = \frac{Z\,M}{N_A\,a^3} \;\Rightarrow\; M = \frac{\rho\,a^3\,N_A}{Z}$$

dengan $Z = 4$ atom per sel fcc dan $a^3 = 6{,}785\times10^{-23}$ cm³:

$$M = \frac{19{,}28 \times 6{,}785\times10^{-23} \times 6{,}022\times10^{23}}{4} = \mathbf{196{,}9\ g/mol}.$$

Kunci mahasiswa memberi 196,93 g/mol, yang benar.`,
          },
        },
        {
          id: 'u25s2-5e-ii', lecture: 'L12', topic: 'Atomic radius & density from unit cells', source: 'past', difficulty: 1,
          past: { paper: 'uas-2025-s2', label: '5E(ii)', points: 1 },
          kind: 'short',
          stem: r`Give the symbol of the element.`,
          blanks: [
            { label: 'Symbol', type: 'text', accept: ['Au', 'gold', 'emas'], wrong: [{ match: 'Pt', msg: 'Pt is 195.08 g/mol; compare your molar mass with the table more closely.' }, { match: 'Hg', msg: 'Hg (200.59) is a liquid at room temperature; check your molar mass against the table.' }] },
          ],
          hints: [
            r`Look up the molar mass from part E(i) in the periodic table on page 1.`,
          ],
          work: [
            r`$M = 196.9$ g/mol matches Au (196.97).`,
          ],
          explanation: r`The molar mass 196.9 g/mol matches **gold, Au** (196.97 g/mol). Gold is indeed face-centred cubic with $a = 4.079$ Å and density 19.3 g/cm³, consistent with all the data in this problem.`,
          indo: {
            stem: r`Tentukan simbol unsurnya.`,
            labels: ['Simbol'],
            hints: [
              r`Cari massa molar dari bagian E(i) pada tabel periodik halaman 1.`,
            ],
            work: [
              r`$M = 196{,}9$ g/mol cocok dengan Au (196,97).`,
            ],
            explanation: r`Massa molar 196,9 g/mol cocok dengan **emas, Au** (196,97 g/mol). Emas memang berstruktur kubus berpusat muka dengan $a = 4{,}079$ Å dan massa jenis 19,3 g/cm³, sesuai dengan semua data soal ini.`,
          },
        },
      ],
    },
    /* ───────────────────────── Problem 6 ───────────────────────── */
    {
      n: 6, points: 10,
      intro: r`A binary solid $\text{M}_a\text{X}_b$ has a cubic crystal structure. The M ions sit at **all the edge centres** of the cube, and the X ions sit at **all the corners**. Under standard conditions X exists as a diatomic gas.

Ionisation energies of M (kJ/mol):

| IE | 1st | 2nd | 3rd | 4th | 5th | 6th | 7th | 8th |
|---|---|---|---|---|---|---|---|---|
| kJ/mol | 495.8 | 4562 | 6910.3 | 9543 | 13354 | 16613 | 20117 | 25496 |

Electron affinities of X: $\text{EA}_1 = +6.8$, $\text{EA}_2 = +673$, $\text{EA}_3 = +1070$ kJ/mol.

$\Delta H^\circ_{\text{sublimation}}(\text{M}) = +108$ kJ/mol; $\Delta H^\circ_{\text{atomisation}}(\text{X}) = +472.7$ kJ/mol; $\Delta H_f^\circ(\text{M}_a\text{X}_b\text{, s}) = -0.151$ kJ/mol.`,
      introId: r`Suatu padatan biner $\text{M}_a\text{X}_b$ memiliki struktur kristal kubus. Posisi ion M berada pada semua tengah rusuk kubus, sedangkan posisi ion X berada pada semua pojok kubus. Tentukan energi kisi (dalam kJ.mol⁻¹) dari padatan ini. Pada keadaan standar, X ditemukan sebagai molekul gas diatom.

Diketahui: Energi ionisasi M (kJ.mol⁻¹)

| Energi ionisasi ke- | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| kJ.mol⁻¹ | 495,8 | 4562 | 6910,3 | 9543 | 13354 | 16613 | 20117 | 25496 |

Afinitas elektron X: AE-1 = +6,8 kJ.mol⁻¹; AE-2 = +673 kJ.mol⁻¹; AE-3 = +1070 kJ.mol⁻¹

$\Delta H^\circ_{\text{sublimasi}}$ M = +108 kJ.mol⁻¹; $\Delta H^\circ_{\text{atomisasi}}$ X = +472,7 kJ.mol⁻¹; $\Delta H_f^\circ$ $\text{M}_a\text{X}_b$(s) = ‒0,151 kJ.mol⁻¹`,
      parts: [
        {
          id: 'u25s2-6', lecture: 'L8', topic: 'Born–Haber energetics', source: 'past', difficulty: 3,
          past: { paper: 'uas-2025-s2', label: '6', points: 10 },
          kind: 'numeric', answer: -4034.1, unit: 'kJ/mol', tol: { rel: 0.005 },
          steps: [
            { prompt: r`M ions per unit cell`, answer: 3, tol: { abs: 0 } },
            { prompt: r`X ions per unit cell`, answer: 1, tol: { abs: 0 } },
            { prompt: r`Charge on X in $\text{M}_a\text{X}_b$ (magnitude, given M⁺)`, answer: 3, tol: { abs: 0 } },
            { prompt: r`Sum of all steps from M(s) and X₂(g) to the gaseous ions $3\text{M}^+ + \text{X}^{3-}$`, answer: 4033.9, unit: 'kJ', tol: { rel: 0.002 } },
          ],
          stem: r`Determine the lattice energy (in kJ/mol) of this solid.`,
          hints: [
            r`Count ions per cell (L12 s14): an edge-centre site counts 1/4, a corner 1/8. That gives the formula $\text{M}_a\text{X}_b$.`,
            r`Find the charge of M from the big jump in its ionisation energies; the charge of X then follows from electroneutrality (and it tells you how many EAs to add).`,
            r`Born–Haber: $\Delta H_f = a\,\Delta H_{sub} + \Delta H_{atom}(\text{X}) + a\,\text{IE}_1 + (\text{EA}_1 + \text{EA}_2 + \text{EA}_3) + U$. Mind the coefficient on each step.`,
          ],
          work: [
            r`M: 12 edges × ¼ = 3; X: 8 corners × ⅛ = 1 → formula $\text{M}_3\text{X}$.`,
            r`IE jumps from 495.8 to 4562 after the 1st: M forms $\text{M}^+$ (group 1). Neutrality: $3(+1) + q_X = 0$ → $\text{X}^{3-}$, so all three EAs are needed.`,
            r`Endothermic steps: $3(108) + 472.7 + 3(495.8) + (6.8 + 673 + 1070) = 324 + 472.7 + 1487.4 + 1749.8 = 4033.9$ kJ.`,
            r`$\Delta H_f = 4033.9 + U = -0.151$ → $U = -0.151 - 4033.9 = -4034.1$ kJ/mol.`,
          ],
          explanation: r`**Formula from the unit cell** (L12 s14). M on all 12 edge centres: $12 \times \tfrac14 = 3$. X on all 8 corners: $8 \times \tfrac18 = 1$. So the solid is $\text{M}_3\text{X}$.

**Ion charges.** The ionisation energies of M jump tenfold between IE₁ (495.8) and IE₂ (4562): M has one valence electron and forms $\text{M}^+$ (these are the values for Na). Electroneutrality in $\text{M}_3\text{X}$ then requires $\text{X}^{3-}$. X is a diatomic gas with three EAs and $\tfrac12 D \approx 473$ kJ/mol: nitrogen. The compound is Na₃N.

**Born–Haber cycle** (L8 s9–10), per mole of $\text{M}_3\text{X}$:

| Step | ΔH (kJ) |
|---|---|
| $3\text{M(s)} \to 3\text{M(g)}$ | $3 \times 108 = 324$ |
| $\tfrac12\text{X}_2\text{(g)} \to \text{X(g)}$ | $472.7$ |
| $3\text{M(g)} \to 3\text{M}^+\text{(g)} + 3e^-$ | $3 \times 495.8 = 1487.4$ |
| $\text{X(g)} + 3e^- \to \text{X}^{3-}\text{(g)}$ | $6.8 + 673 + 1070 = 1749.8$ |
| $3\text{M}^+\text{(g)} + \text{X}^{3-}\text{(g)} \to \text{M}_3\text{X(s)}$ | $U$ |
| **Sum = $\Delta H_f$** | $4033.9 + U = -0.151$ |

$$U = -0.151 - 4033.9 = \mathbf{-4034.1\ kJ/mol}.$$

The lattice energy is large and exothermic, as it must be (L8 s10): the very costly formation of $\text{X}^{3-}$ is paid for by the strong attraction in the lattice. The student key gets the same value (−4034.051).

**Note on the data:** $\Delta H_f^\circ = -0.151$ kJ/mol is almost certainly a typo (perhaps for −151 kJ/mol, i.e. −0.151 MJ/mol). With −151 kJ/mol the lattice energy would be $-151 - 4033.9 = -4184.9$ kJ/mol. The answer above uses the value as printed, as the student key does. Either way $\Delta H_f$ is tiny next to the other terms, so the lattice energy is about −4000 kJ/mol.`,
          indo: {
            stem: r`Tentukan energi kisi (dalam kJ.mol⁻¹) dari padatan ini.`,
            hints: [
              r`Hitung ion per sel (L12 s14): posisi tengah rusuk bernilai 1/4, pojok 1/8. Dari situ diperoleh rumus $\text{M}_a\text{X}_b$.`,
              r`Tentukan muatan M dari lonjakan besar energi ionisasinya; muatan X mengikuti dari kenetralan (dan menentukan berapa AE yang dijumlahkan).`,
              r`Born–Haber: $\Delta H_f = a\,\Delta H_{sub} + \Delta H_{atom}(\text{X}) + a\,\text{EI}_1 + (\text{AE}_1 + \text{AE}_2 + \text{AE}_3) + U$. Perhatikan koefisien tiap tahap.`,
            ],
            work: [
              r`M: 12 rusuk × ¼ = 3; X: 8 pojok × ⅛ = 1 → rumus $\text{M}_3\text{X}$.`,
              r`EI melonjak dari 495,8 ke 4562 setelah EI₁: M membentuk $\text{M}^+$ (golongan 1). Kenetralan: $3(+1) + q_X = 0$ → $\text{X}^{3-}$, jadi ketiga AE diperlukan.`,
              r`Tahap endotermik: $3(108) + 472{,}7 + 3(495{,}8) + (6{,}8 + 673 + 1070) = 324 + 472{,}7 + 1487{,}4 + 1749{,}8 = 4033{,}9$ kJ.`,
              r`$\Delta H_f = 4033{,}9 + U = -0{,}151$ → $U = -0{,}151 - 4033{,}9 = -4034{,}1$ kJ/mol.`,
            ],
            explanation: r`**Rumus dari sel satuan** (L12 s14). M di 12 tengah rusuk: $12 \times \tfrac14 = 3$. X di 8 pojok: $8 \times \tfrac18 = 1$. Jadi padatannya $\text{M}_3\text{X}$.

**Muatan ion.** Energi ionisasi M melonjak sekitar sepuluh kali antara EI₁ (495,8) dan EI₂ (4562): M punya satu elektron valensi dan membentuk $\text{M}^+$ (nilai-nilai Na). Kenetralan $\text{M}_3\text{X}$ menuntut $\text{X}^{3-}$. X adalah gas diatom dengan tiga AE dan $\tfrac12 D \approx 473$ kJ/mol: nitrogen. Senyawanya Na₃N.

**Siklus Born–Haber** (L8 s9–10), per mol $\text{M}_3\text{X}$:

| Tahap | ΔH (kJ) |
|---|---|
| $3\text{M(s)} \to 3\text{M(g)}$ | $324$ |
| $\tfrac12\text{X}_2\text{(g)} \to \text{X(g)}$ | $472{,}7$ |
| $3\text{M(g)} \to 3\text{M}^+\text{(g)} + 3e^-$ | $1487{,}4$ |
| $\text{X(g)} + 3e^- \to \text{X}^{3-}\text{(g)}$ | $1749{,}8$ |
| $3\text{M}^+\text{(g)} + \text{X}^{3-}\text{(g)} \to \text{M}_3\text{X(s)}$ | $U$ |
| **Jumlah = $\Delta H_f$** | $4033{,}9 + U = -0{,}151$ |

$$U = -0{,}151 - 4033{,}9 = \mathbf{-4034{,}1\ kJ/mol}.$$

Energi kisi besar dan eksotermik (L8 s10): pembentukan $\text{X}^{3-}$ yang sangat mahal dibayar oleh tarikan kuat dalam kisi. Kunci mahasiswa mendapat nilai yang sama (−4034,051).

**Catatan data:** $\Delta H_f^\circ = -0{,}151$ kJ/mol hampir pasti salah ketik (mungkin −151 kJ/mol, yaitu −0,151 MJ/mol). Dengan −151 kJ/mol energi kisinya $-4184{,}9$ kJ/mol. Jawaban di atas memakai nilai yang tercetak, seperti kunci mahasiswa. Bagaimanapun $\Delta H_f$ sangat kecil dibanding suku lain, sehingga energi kisi sekitar −4000 kJ/mol.`,
          },
        },
      ],
    },
  ],
}
