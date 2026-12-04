import type { PastPaper } from '../../../types'
const r = String.raw

const P = 'uas-2025-s1'

export const paper: PastPaper = {
  id: P, year: 2025, title: 'Final (UAS) 2025 · Session 1', titleId: 'UAS 2025 · Sesi 1', date: '15 Dec 2025', minutes: 120,
  constants: r`**Data printed on the paper (page 1):**

- $R = 0.082\ \text{L·atm·mol}^{-1}\text{K}^{-1} = 8.314\ \text{J·mol}^{-1}\text{K}^{-1}$; $R_H = 109678\ \text{cm}^{-1}$; $c = 3.0\times10^{8}\ \text{m·s}^{-1}$; $h = 6.63\times10^{-34}\ \text{J·s}$
- $V = \tfrac43\pi r^3$; $\quad n\lambda = 2d\sin\theta$; $\quad \ln\dfrac{P_2}{P_1} = \dfrac{\Delta H_{vap}}{R}\left(\dfrac{1}{T_1}-\dfrac{1}{T_2}\right)$; $\quad E = \dfrac{hc}{\lambda}$; $\quad \dfrac{1}{\lambda} = R_H Z^2\left(\dfrac{1}{n_1^2}-\dfrac{1}{n_2^2}\right)$
- $1\ \text{m} = 10^{9}\ \text{nm} = 10^{10}\ \text{Å} = 10^{12}\ \text{pm}$
- A periodic table (groups 1–18) with atomic numbers and atomic masses, e.g. H 1.008, C 12.01, N 14.01, O 16.00, Cr 52.00 (Z = 24), Rh 102.91 (Z = 45).

Time: 120 minutes, 6 problems, 100 points in total. Calculators allowed; numerical answers without working score 0.`,
  constantsId: r`**BERBAGAI DATA (halaman 1):**

- $R = 0{,}082\ \text{L·atm·mol}^{-1}\text{K}^{-1} = 8{,}314\ \text{J·mol}^{-1}\text{K}^{-1}$; $R_H = 109678\ \text{cm}^{-1}$; $c = 3{,}0\times10^{8}\ \text{m·s}^{-1}$; $h = 6{,}63\times10^{-34}\ \text{J·s}$
- $V = \tfrac43\pi r^3$; $\quad n\lambda = 2d\sin\theta$; $\quad \ln\dfrac{P_2}{P_1} = \dfrac{\Delta H_{vap}}{R}\left(\dfrac{1}{T_1}-\dfrac{1}{T_2}\right)$; $\quad E = \dfrac{hc}{\lambda}$; $\quad \dfrac{1}{\lambda} = R_H Z^2\left(\dfrac{1}{n_1^2}-\dfrac{1}{n_2^2}\right)$
- $1\ \text{m} = 10^{9}\ \text{nm} = 10^{10}\ \text{Å} = 10^{12}\ \text{pm}$
- Tabel periodik (golongan 1–18) dengan nomor atom dan massa atom, mis. H 1,008; C 12,01; N 14,01; O 16,00; Cr 52,00 (Z = 24); Rh 102,91 (Z = 45).

Waktu: 120 menit, 6 soal, total 100 poin. Kalkulator diperbolehkan; jawaban numerik tanpa bukti perhitungan dinilai 0.`,
  note: 'Answer key: student-written solutions, checked and corrected for this site.',
  problems: [
    /* ======================= SOAL 1 ======================= */
    {
      n: 1, points: 19,
      intro: r`The figure shows the emission spectrum of a gas-phase one-electron, hydrogen-like species. Every line comes from an electron transition from an excited state down to the **first excited state**. The spectrum is drawn with wavelength $\lambda$ increasing to the right: a single line at the far right (longest $\lambda$), then line **X** (second from the right), then line **Y** (third from the right), then more lines crowding together towards a dark band at short wavelength (the series limit).`,
      introId: r`Berikut adalah spektrum emisi spesi berelektron tunggal mirip atom hidrogen dalam fase gas. Seluruh spektrum merupakan transisi elektron dari keadaan tereksitasi ke keadaan eksitasi pertama. (Gambar: panjang gelombang $\lambda$ naik ke kanan; satu garis di paling kanan, lalu garis **X** (kedua dari kanan), lalu garis **Y** (ketiga dari kanan), kemudian garis-garis makin rapat menuju pita gelap di panjang gelombang pendek.)`,
      parts: [
        {
          id: 'u25s1-1a', lecture: 'L7', topic: 'Line spectra & Bohr', source: 'past', difficulty: 1,
          past: { paper: P, label: '1A', points: 4 },
          kind: 'short',
          stem: r`Determine the upper shell ($n_2$) and lower shell ($n_1$) that produce the second spectral line (X) and the third spectral line (Y).`,
          blanks: [
            { label: 'X: n₂', type: 'number', accept: ['4'], tol: { abs: 0 }, wrong: [{ match: '3', msg: 'n₂ = 3 gives the first line (longest wavelength, far right). X is the second line.' }] },
            { label: 'X: n₁', type: 'number', accept: ['2'], tol: { abs: 0 }, wrong: [{ match: '1', msg: 'n = 1 is the ground state. All lines end on the first excited state.' }] },
            { label: 'Y: n₂', type: 'number', accept: ['5'], tol: { abs: 0 } },
            { label: 'Y: n₁', type: 'number', accept: ['2'], tol: { abs: 0 }, wrong: [{ match: '1', msg: 'n = 1 is the ground state. All lines end on the first excited state.' }] },
          ],
          hints: [
            r`"First excited state" fixes the lower level for every line. Which $n$ is it?`,
            r`The longest-wavelength line is the smallest energy jump, i.e. from the level just above $n_1$. Count lines from the right.`,
          ],
          work: [
            r`Ground state is $n = 1$, so the first excited state is $n_1 = 2$ for every line (a Balmer-type series).`,
            r`Smallest energy gap = longest wavelength: the far-right line is $3 \to 2$.`,
            r`The second line from the right, X, is $4 \to 2$; the third, Y, is $5 \to 2$.`,
          ],
          explanation: r`All transitions end on the first excited state, $n_1 = 2$. Within a series, $\Delta E$ grows (and $\lambda$ shrinks) as $n_2$ increases, so the line at the longest wavelength (far right) is $n_2 = 3 \to n_1 = 2$. Counting leftwards: **X is $n_2 = 4 \to n_1 = 2$** and **Y is $n_2 = 5 \to n_1 = 2$**. The lines crowd together towards the series limit ($n_2 \to \infty$) at short wavelength (L7, line spectra / Bohr model).`,
          indo: {
            stem: r`Tentukan nilai kulit tertinggi ($n_2$) dan kulit terendah ($n_1$) yang menghasilkan spektrum garis kedua (X) dan garis ketiga (Y).`,
            labels: ['X: n₂', 'X: n₁', 'Y: n₂', 'Y: n₁'],
            hints: [
              r`"Keadaan eksitasi pertama" menentukan tingkat bawah untuk semua garis. Berapa $n$-nya?`,
              r`Garis dengan panjang gelombang terpanjang adalah lompatan energi terkecil, yaitu dari tingkat tepat di atas $n_1$. Hitung garis dari kanan.`,
            ],
            work: [
              r`Keadaan dasar $n = 1$, jadi keadaan eksitasi pertama $n_1 = 2$ untuk semua garis (deret tipe Balmer).`,
              r`Celah energi terkecil = panjang gelombang terpanjang: garis paling kanan adalah $3 \to 2$.`,
              r`Garis kedua dari kanan, X, adalah $4 \to 2$; garis ketiga, Y, adalah $5 \to 2$.`,
            ],
            explanation: r`Semua transisi berakhir di keadaan eksitasi pertama, $n_1 = 2$. Dalam satu deret, $\Delta E$ makin besar (dan $\lambda$ makin kecil) ketika $n_2$ naik, sehingga garis dengan $\lambda$ terpanjang (paling kanan) adalah $n_2 = 3 \to n_1 = 2$. Dihitung ke kiri: **X adalah $n_2 = 4 \to n_1 = 2$** dan **Y adalah $n_2 = 5 \to n_1 = 2$**. Garis-garis makin rapat menuju batas deret ($n_2 \to \infty$) di panjang gelombang pendek.`,
          },
        },
        {
          id: 'u25s1-1b', lecture: 'L7', topic: 'Line spectra & Bohr', source: 'past', difficulty: 2,
          past: { paper: P, label: '1B', points: 4 },
          kind: 'numeric', answer: 8, tol: { abs: 0.1 },
          steps: [
            { prompt: r`$1/\lambda$ in cm$^{-1}$`, answer: 1.4749e6, unit: 'cm⁻¹', tol: { rel: 0.01 } },
            { prompt: r`$Z^2$`, answer: 64.0, tol: { rel: 0.02 } },
          ],
          stem: r`The wavelength of the third line (Y) is 6.78 nm. Find the nuclear charge $Z$ and hence identify the ion.`,
          hints: [
            r`Use the Rydberg equation printed on the paper, with $Z^2$, and the levels you found for line Y.`,
            r`Convert 6.78 nm to cm before using $R_H$ in cm$^{-1}$ ($1\ \text{nm} = 10^{-7}\ \text{cm}$).`,
            r`A one-electron species with nuclear charge $Z$ is the element $Z$ stripped down to one electron: charge $Z-1$.`,
          ],
          work: [
            r`$\lambda = 6.78\ \text{nm} = 6.78\times10^{-7}\ \text{cm}$, so $1/\lambda = 1.475\times10^{6}\ \text{cm}^{-1}$.`,
            r`Line Y: $n_1 = 2$, $n_2 = 5$, so $\tfrac14 - \tfrac1{25} = 0.21$.`,
            r`$Z^2 = \dfrac{1.475\times10^{6}}{109678 \times 0.21} = \dfrac{1.475\times10^{6}}{23032} = 64.0$, so $Z = 8$.`,
            r`$Z = 8$ is oxygen; one electron left means the ion is $\text{O}^{7+}$.`,
          ],
          explanation: r`$$\frac1\lambda = R_H Z^2\left(\frac1{n_1^2}-\frac1{n_2^2}\right)$$
With $\lambda = 6.78\times10^{-7}$ cm, $1/\lambda = 1.475\times10^{6}\ \text{cm}^{-1}$. For Y ($5\to2$): $\tfrac14-\tfrac1{25} = 0.21$, so
$$Z^2 = \frac{1.475\times10^{6}}{109678\times0.21} = 64.0 \;\Rightarrow\; Z = 8.$$
The nucleus has 8 protons (oxygen) and only one electron, so the species is **$\text{O}^{7+}$**.`,
          indo: {
            stem: r`Diketahui panjang gelombang pada spektrum garis ketiga (Y) tersebut adalah 6,78 nm, tentukan spesi ion tersebut.`,
            hints: [
              r`Gunakan persamaan Rydberg pada kertas soal (dengan $Z^2$) dan tingkat energi garis Y yang sudah ditemukan.`,
              r`Ubah 6,78 nm ke cm sebelum memakai $R_H$ dalam cm$^{-1}$ ($1\ \text{nm} = 10^{-7}\ \text{cm}$).`,
              r`Spesi berelektron tunggal dengan muatan inti $Z$ adalah unsur $Z$ yang tinggal satu elektron: muatannya $Z-1$.`,
            ],
            work: [
              r`$\lambda = 6{,}78\ \text{nm} = 6{,}78\times10^{-7}\ \text{cm}$, jadi $1/\lambda = 1{,}475\times10^{6}\ \text{cm}^{-1}$.`,
              r`Garis Y: $n_1 = 2$, $n_2 = 5$, sehingga $\tfrac14 - \tfrac1{25} = 0{,}21$.`,
              r`$Z^2 = \dfrac{1{,}475\times10^{6}}{109678 \times 0{,}21} = 64{,}0$, jadi $Z = 8$.`,
              r`$Z = 8$ adalah oksigen; tersisa satu elektron, jadi ionnya $\text{O}^{7+}$.`,
            ],
            explanation: r`Dengan $\lambda = 6{,}78\times10^{-7}$ cm, $1/\lambda = 1{,}475\times10^{6}\ \text{cm}^{-1}$. Untuk Y ($5\to2$): $\tfrac14-\tfrac1{25} = 0{,}21$, sehingga
$$Z^2 = \frac{1{,}475\times10^{6}}{109678\times0{,}21} = 64{,}0 \;\Rightarrow\; Z = 8.$$
Inti memiliki 8 proton (oksigen) dan hanya satu elektron, jadi spesinya **$\text{O}^{7+}$**.`,
          },
        },
        {
          id: 'u25s1-1c', lecture: 'L7', topic: 'Electron configuration', source: 'past', difficulty: 2,
          past: { paper: P, label: '1C', points: 3 },
          kind: 'short',
          stem: r`Rh is a transition metal that can react with the element from (B) to form $\text{Rh}_2\text{X}_3$ or RhX. Write the ground-state electron configuration of the $\text{Rh}^{3+}$ ion.`,
          blanks: [
            {
              label: 'Rh³⁺', type: 'config', accept: ['[Kr] 4d6'],
              wrong: [
                { match: '[Kr] 4d8 5s1', msg: 'That is neutral Rh. Remove 3 electrons for the 3+ charge.' },
                { match: '[Kr] 5s2 4d4', msg: 'Transition-metal ions lose their 5s electrons first, before any 4d electrons.' },
                { match: '[Kr] 5s1 4d5', msg: 'Transition-metal ions lose their 5s electrons first, before any 4d electrons.' },
              ],
            },
          ],
          hints: [
            r`Rh has $Z = 45$. Start from the neutral configuration (Rh is an exception: one 5s electron).`,
            r`When a transition metal forms a cation, it loses the electrons of highest $n$ first.`,
          ],
          work: [
            r`Rh ($Z = 45$): $[\text{Kr}]\,4d^8 5s^1$ (an exception; the Aufbau guess $[\text{Kr}]\,5s^2 4d^7$ has the same electron count).`,
            r`$\text{Rh}^{3+}$ has $45 - 3 = 42$ electrons.`,
            r`Remove the 5s electron first, then two 4d electrons: $[\text{Kr}]\,4d^6$, i.e. $1s^2 2s^2 2p^6 3s^2 3p^6 3d^{10} 4s^2 4p^6 4d^6$.`,
          ],
          explanation: r`$\text{Rh}^{3+}$ has $45 - 3 = 42$ electrons. Whatever neutral configuration you start from ($[\text{Kr}]4d^8 5s^1$ experimentally, or $[\text{Kr}]5s^2 4d^7$ by Aufbau), the cation loses its 5s electrons first, then 4d electrons, giving **$[\text{Kr}]\,4d^6$** $= 1s^2 2s^2 2p^6 3s^2 3p^6 3d^{10} 4s^2 4p^6 4d^6$.`,
          indo: {
            stem: r`Unsur Rh merupakan logam transisi yang dapat bereaksi dengan unsur pada soal (B) membentuk senyawa $\text{Rh}_2\text{X}_3$ atau RhX. Tuliskan konfigurasi elektron ion $\text{Rh}^{3+}$ pada keadaan dasar.`,
            labels: ['Rh³⁺'],
            hints: [
              r`Rh memiliki $Z = 45$. Mulai dari konfigurasi atom netral (Rh termasuk pengecualian: satu elektron 5s).`,
              r`Ketika logam transisi membentuk kation, elektron dengan $n$ tertinggi dilepas lebih dahulu.`,
            ],
            work: [
              r`Rh ($Z = 45$): $[\text{Kr}]\,4d^8 5s^1$ (pengecualian; tebakan Aufbau $[\text{Kr}]\,5s^2 4d^7$ memiliki jumlah elektron yang sama).`,
              r`$\text{Rh}^{3+}$ memiliki $45 - 3 = 42$ elektron.`,
              r`Lepaskan elektron 5s dahulu, lalu dua elektron 4d: $[\text{Kr}]\,4d^6$, yaitu $1s^2 2s^2 2p^6 3s^2 3p^6 3d^{10} 4s^2 4p^6 4d^6$.`,
            ],
            explanation: r`$\text{Rh}^{3+}$ memiliki $45 - 3 = 42$ elektron. Dari konfigurasi netral mana pun ($[\text{Kr}]4d^8 5s^1$ secara eksperimen, atau $[\text{Kr}]5s^2 4d^7$ menurut Aufbau), kation melepas elektron 5s dahulu, lalu elektron 4d, sehingga diperoleh **$[\text{Kr}]\,4d^6$**.`,
          },
        },
        {
          id: 'u25s1-1d', lecture: 'L7', topic: 'Electron configuration', source: 'past', difficulty: 2,
          past: { paper: P, label: '1D', points: 3 },
          kind: 'short',
          stem: r`Determine the magnetic property of the $\text{Rh}^{3+}$ ion. Explain (give the number of unpaired electrons).`,
          blanks: [
            { label: 'Magnetic property', type: 'text', accept: ['paramagnetic', 'paramagnetik', 'paramagnetism'], wrong: [{ match: 'diamagnetic', msg: 'Fill the five 4d orbitals by Hund’s rule: are all six electrons paired?' }, { match: 'diamagnetik', msg: 'Isi kelima orbital 4d menurut aturan Hund: apakah keenam elektron berpasangan?' }] },
            { label: 'Unpaired electrons', type: 'number', accept: ['4'], tol: { abs: 0 }, wrong: [{ match: '0', msg: 'Hund’s rule: put one electron in each 4d orbital before pairing.' }] },
          ],
          hints: [
            r`Draw the five 4d orbital boxes for $4d^6$.`,
            r`Hund's rule: singly occupy every orbital of the subshell with parallel spins before pairing.`,
          ],
          work: [
            r`$\text{Rh}^{3+}$: $[\text{Kr}]\,4d^6$; Kr core is all paired.`,
            r`Five 4d orbitals, six electrons: one in each (5), then the sixth pairs: $\uparrow\downarrow\ \uparrow\ \uparrow\ \uparrow\ \uparrow$.`,
            r`4 unpaired electrons, so $\text{Rh}^{3+}$ is paramagnetic.`,
          ],
          explanation: r`$\text{Rh}^{3+}$ is $[\text{Kr}]\,4d^6$. By Hund's rule the six 4d electrons occupy the five orbitals as $\uparrow\downarrow\ \uparrow\ \uparrow\ \uparrow\ \uparrow$, leaving **4 unpaired electrons**, so the free ion is **paramagnetic** (attracted into a magnetic field). (Beyond the slides: in octahedral complexes with strong-field ligands, Rh³⁺ is usually low-spin $t_{2g}^6$ and diamagnetic, but the question is about the ion's ground-state configuration, which the slides treat with Hund's rule.)`,
          indo: {
            stem: r`Tentukan sifat kemagnetan pada ion $\text{Rh}^{3+}$. Jelaskan.`,
            labels: ['Sifat kemagnetan', 'Elektron tak berpasangan'],
            hints: [
              r`Gambarkan lima kotak orbital 4d untuk $4d^6$.`,
              r`Aturan Hund: isi setiap orbital dalam subkulit dengan satu elektron berspin sejajar sebelum berpasangan.`,
            ],
            work: [
              r`$\text{Rh}^{3+}$: $[\text{Kr}]\,4d^6$; inti Kr seluruhnya berpasangan.`,
              r`Lima orbital 4d, enam elektron: masing-masing satu (5), lalu elektron keenam berpasangan: $\uparrow\downarrow\ \uparrow\ \uparrow\ \uparrow\ \uparrow$.`,
              r`Ada 4 elektron tak berpasangan, jadi $\text{Rh}^{3+}$ bersifat paramagnetik.`,
            ],
            explanation: r`$\text{Rh}^{3+}$ adalah $[\text{Kr}]\,4d^6$. Menurut aturan Hund, keenam elektron 4d menempati lima orbital sebagai $\uparrow\downarrow\ \uparrow\ \uparrow\ \uparrow\ \uparrow$, sehingga ada **4 elektron tak berpasangan** dan ion bebasnya **paramagnetik**. (Di luar slide: dalam kompleks oktahedral dengan ligan medan kuat, Rh³⁺ biasanya spin rendah $t_{2g}^6$ dan diamagnetik, tetapi soal ini menanyakan konfigurasi keadaan dasar ion.)`,
          },
        },
        {
          id: 'u25s1-1e', lecture: 'L7', topic: 'Periodic trends', source: 'past', difficulty: 3,
          past: { paper: P, label: '1E', points: 3 },
          kind: 'short',
          stem: r`Calculate the effective nuclear charge felt by the outermost (4d) electron of the $\text{Rh}^{3+}$ ion.`,
          blanks: [
            { label: 'Z_eff', type: 'number', accept: ['7.25', '9'], tol: { abs: 0.05 }, wrong: [{ match: '45', msg: 'That is the full nuclear charge Z. Subtract the shielding by the other electrons.' }] },
          ],
          hints: [
            r`$Z_{\text{eff}} = Z - S$, where $S$ is the shielding by the other electrons (beyond the slides: Slater's rules).`,
            r`Slater's rules for a d electron: each other electron in the same (4d) group shields 0.35; every electron in lower groups shields 1.00.`,
          ],
          work: [
            r`$\text{Rh}^{3+}$: $Z = 45$, configuration $[\text{Kr}]\,4d^6$, i.e. 36 inner electrons + 6 in 4d.`,
            r`Slater shielding for one 4d electron: $S = 5 \times 0.35 + 36 \times 1.00 = 1.75 + 36 = 37.75$.`,
            r`$Z_{\text{eff}} = 45 - 37.75 = 7.25$.`,
            r`(Rough estimate used on this site: $Z_{\text{eff}} \approx Z - \text{core } e^- = 45 - 36 = 9$.)`,
          ],
          explanation: r`(Beyond the slides: the slides treat $Z_{\text{eff}}$ only qualitatively; a number needs a shielding model.)

**Slater's rules.** Group the electrons as $(1s)(2s,2p)(3s,3p)(3d)(4s,4p)(4d)$. For a 4d electron, each of the other five 4d electrons shields 0.35 and every electron in the groups to its left (the 36 electrons of the Kr core) shields 1.00:
$$S = 5(0.35) + 36(1.00) = 37.75,\qquad Z_{\text{eff}} = 45 - 37.75 = \mathbf{7.25}.$$
**Rough model** (the one in this site's L7 notes): core electrons shield fully and valence electrons not at all, $Z_{\text{eff}} \approx 45 - 36 = 9$. The student answer key uses this rough model and gives 9; both are accepted here, but Slater's value is the better estimate because electrons in the same subshell do shield each other partly.`,
          indo: {
            stem: r`Hitung muatan inti efektif pada ion $\text{Rh}^{3+}$.`,
            labels: ['Z_eff'],
            hints: [
              r`$Z_{\text{eff}} = Z - S$, dengan $S$ adalah perisaian oleh elektron lain (di luar slide: aturan Slater).`,
              r`Aturan Slater untuk elektron d: tiap elektron lain dalam kelompok yang sama (4d) memerisai 0,35; setiap elektron di kelompok lebih dalam memerisai 1,00.`,
            ],
            work: [
              r`$\text{Rh}^{3+}$: $Z = 45$, konfigurasi $[\text{Kr}]\,4d^6$, yaitu 36 elektron dalam + 6 elektron 4d.`,
              r`Perisaian Slater untuk satu elektron 4d: $S = 5 \times 0{,}35 + 36 \times 1{,}00 = 37{,}75$.`,
              r`$Z_{\text{eff}} = 45 - 37{,}75 = 7{,}25$.`,
              r`(Perkiraan kasar di situs ini: $Z_{\text{eff}} \approx Z - e^-_{\text{inti}} = 45 - 36 = 9$.)`,
            ],
            explanation: r`(Di luar slide: slide hanya membahas $Z_{\text{eff}}$ secara kualitatif.)

**Aturan Slater.** Kelompokkan elektron sebagai $(1s)(2s,2p)(3s,3p)(3d)(4s,4p)(4d)$. Untuk elektron 4d, kelima elektron 4d lain masing-masing memerisai 0,35 dan 36 elektron inti Kr memerisai 1,00:
$$S = 5(0{,}35) + 36(1{,}00) = 37{,}75,\qquad Z_{\text{eff}} = 45 - 37{,}75 = \mathbf{7{,}25}.$$
**Model kasar**: elektron inti memerisai penuh, elektron valensi tidak memerisai, $Z_{\text{eff}} \approx 45 - 36 = 9$. Kunci jawaban mahasiswa memakai model kasar ini (9); keduanya diterima di sini, tetapi nilai Slater lebih baik karena elektron dalam subkulit yang sama saling memerisai sebagian.`,
          },
        },
        {
          id: 'u25s1-1f', lecture: 'L7', topic: 'Quantum numbers', source: 'past', difficulty: 1,
          past: { paper: P, label: '1F', points: 2 },
          kind: 'mcq',
          stem: r`Circle one orbital occupied by an electron at the highest energy level of the $\text{Rh}^{3+}$ ion. The figure shows four orbitals, left to right: (1) a sphere; (2) two lobes along the z axis; (3) two lobes along z with a ring (torus) around the middle; (4) two lobes along z with two rings above and below the xy plane.`,
          options: [r`(1) sphere: an s orbital`, r`(2) two lobes along z: a $p_z$ orbital`, r`(3) two lobes + a ring: the $d_{z^2}$ orbital`, r`(4) lobes + two rings: an f orbital ($f_{z^3}$)`],
          answer: [2],
          hints: [
            r`Which subshell holds the highest-energy electrons of $\text{Rh}^{3+}$? Use your answer to (C).`,
            r`Recall the shapes: s spherical, p dumbbell, d four-leaf or "dumbbell + doughnut", f more complex.`,
          ],
          work: [
            r`$\text{Rh}^{3+}$ is $[\text{Kr}]\,4d^6$: the highest-energy electrons are in 4d ($l = 2$).`,
            r`Of the pictures, only (3), two lobes on z plus a torus, is a d orbital: $d_{z^2}$.`,
          ],
          explanation: r`The highest occupied subshell of $\text{Rh}^{3+}$ ($[\text{Kr}]4d^6$) is **4d**. Picture (1) is s, (2) is $p_z$, (3) is **$d_{z^2}$** (lobes along z with a doughnut in the xy plane) and (4), with two rings, is an f orbital. So circle **(3)**.`,
          indo: {
            stem: r`Lingkari satu orbital yang ditempati oleh elektron pada tingkat energi tertinggi dari ion $\text{Rh}^{3+}$. (Gambar, kiri ke kanan: (1) bola; (2) dua cuping sepanjang sumbu z; (3) dua cuping sepanjang z dengan cincin di tengah; (4) dua cuping sepanjang z dengan dua cincin.)`,
            options: [r`(1) bola: orbital s`, r`(2) dua cuping sepanjang z: orbital $p_z$`, r`(3) dua cuping + satu cincin: orbital $d_{z^2}$`, r`(4) cuping + dua cincin: orbital f ($f_{z^3}$)`],
            hints: [
              r`Subkulit mana yang berisi elektron berenergi tertinggi pada $\text{Rh}^{3+}$? Gunakan jawaban (C).`,
              r`Ingat bentuknya: s bola, p dumbel, d daun semanggi atau "dumbel + donat", f lebih rumit.`,
            ],
            work: [
              r`$\text{Rh}^{3+}$ adalah $[\text{Kr}]\,4d^6$: elektron berenergi tertinggi ada di 4d ($l = 2$).`,
              r`Dari gambar, hanya (3), dua cuping di z plus donat, yang merupakan orbital d: $d_{z^2}$.`,
            ],
            explanation: r`Subkulit terisi tertinggi pada $\text{Rh}^{3+}$ ($[\text{Kr}]4d^6$) adalah **4d**. Gambar (1) orbital s, (2) $p_z$, (3) **$d_{z^2}$** dan (4), dengan dua cincin, orbital f. Jadi lingkari **(3)**.`,
          },
        },
      ],
    },

    /* ======================= SOAL 2 ======================= */
    {
      n: 2, points: 14,
      intro: r`Methylamine (CH₃NH₂) and dimethyl ether (CH₃OCH₃) are important compounds, widely used as starting materials for medicines, pesticides and many industrial chemicals.`,
      introId: r`Metilamina (CH₃NH₂) dan dimetil eter (CH₃OCH₃) merupakan senyawa penting yang banyak digunakan sebagai bahan dasar dalam pembuatan obat-obatan, pestisida, dan berbagai produk kimia industri.`,
      parts: [
        {
          id: 'u25s1-2a', lecture: 'L9', topic: 'Lewis structures', source: 'past', difficulty: 1,
          past: { paper: P, label: '2A', points: 3 },
          kind: 'open',
          stem: r`Draw the Lewis structure of CH₃NH₂.`,
          answer: r`C bonded to three H and to N; N bonded to two H and carrying **one lone pair**:

$$\text{H}_3\text{C}-\ddot{\text{N}}\text{H}_2$$

i.e. H–C(H)(H)–N(H)–H with one lone pair on N. 14 valence electrons: 6 single bonds (12 e⁻) + 1 lone pair (2 e⁻); all formal charges 0.`,
          rubric: [
            'Counts 14 valence electrons (4 + 5 + 5 × 1)',
            'C has 4 single bonds (3 C–H + C–N)',
            'N has 3 single bonds (C–N + 2 N–H) and one lone pair',
            'All formal charges are zero; C and N obey the octet, H has 2 e⁻',
          ],
          hints: [
            r`Count the valence electrons: C (group 14), N (group 15), five H.`,
            r`C and N are the central atoms, bonded to each other; H atoms are terminal.`,
            r`After the single bonds, place the remaining electrons to complete N's octet.`,
          ],
          work: [
            r`Valence electrons: $4 + 5 + 5(1) = 14$.`,
            r`Skeleton: C–N, three H on C, two H on N: 6 single bonds use 12 e⁻.`,
            r`The last 2 e⁻ go on N as a lone pair, giving N an octet (3 bonds + 1 lone pair). Formal charges all 0.`,
          ],
          explanation: r`Methylamine has $4 + 5 + 5 = 14$ valence electrons. Join C to N and attach three H to C and two H to N (6 bonds = 12 e⁻). The remaining 2 e⁻ form a lone pair on N. C has four bonds and N has three bonds plus one lone pair, so both have octets and every formal charge is zero: $\text{H}_3\text{C}-\ddot{\text{N}}\text{H}_2$.`,
          indo: {
            stem: r`Gambarkan struktur Lewis CH₃NH₂.`,
            answer: r`C berikatan dengan tiga H dan dengan N; N berikatan dengan dua H dan memiliki **satu pasangan elektron bebas**: $\text{H}_3\text{C}-\ddot{\text{N}}\text{H}_2$. 14 elektron valensi: 6 ikatan tunggal (12 e⁻) + 1 PEB (2 e⁻); semua muatan formal 0.`,
            rubric: [
              'Menghitung 14 elektron valensi (4 + 5 + 5 × 1)',
              'C memiliki 4 ikatan tunggal (3 C–H + C–N)',
              'N memiliki 3 ikatan tunggal (C–N + 2 N–H) dan satu PEB',
              'Semua muatan formal nol; C dan N oktet, H memiliki 2 e⁻',
            ],
            hints: [
              r`Hitung elektron valensi: C (golongan 14), N (golongan 15), lima H.`,
              r`C dan N adalah atom pusat yang saling berikatan; atom H di ujung.`,
              r`Setelah ikatan tunggal, tempatkan sisa elektron untuk melengkapi oktet N.`,
            ],
            work: [
              r`Elektron valensi: $4 + 5 + 5(1) = 14$.`,
              r`Kerangka: C–N, tiga H pada C, dua H pada N: 6 ikatan tunggal memakai 12 e⁻.`,
              r`2 e⁻ terakhir menjadi PEB pada N, sehingga N oktet (3 ikatan + 1 PEB). Semua muatan formal 0.`,
            ],
            explanation: r`Metilamina memiliki $4 + 5 + 5 = 14$ elektron valensi. Hubungkan C dengan N, tiga H pada C dan dua H pada N (6 ikatan = 12 e⁻). Sisa 2 e⁻ menjadi PEB pada N. C memiliki empat ikatan dan N tiga ikatan plus satu PEB, sehingga keduanya oktet dan semua muatan formal nol.`,
          },
        },
        {
          id: 'u25s1-2b', lecture: 'L8', topic: 'Electronegativity & polarity', source: 'past', difficulty: 1,
          past: { paper: P, label: '2B', points: 3 },
          kind: 'mcq',
          stem: r`Which bond is more polar, C–N or C–O? Explain.`,
          options: [r`C–N`, r`C–O`, r`They are equally polar`],
          answer: [1],
          hints: [
            r`Bond polarity depends on the electronegativity difference $\Delta\chi$ between the two atoms.`,
            r`Look up the slide EN values of C, N and O (EN increases across period 2).`,
          ],
          work: [
            r`Slide EN values: C 2.5, N 3.1, O 3.5.`,
            r`$\Delta\chi(\text{C–N}) = 0.6$; $\Delta\chi(\text{C–O}) = 1.0$.`,
            r`Larger $\Delta\chi$ gives a more polar bond: C–O.`,
          ],
          explanation: r`Polarity grows with the electronegativity difference (L8). O is more electronegative than N (EN rises across a period as $Z_{\text{eff}}$ rises): C 2.5, N 3.1, O 3.5 on the slide scale. $\Delta\chi$ is $0.6$ for C–N but $1.0$ for C–O, so the bonding electrons are pulled more strongly towards O and **C–O is the more polar bond**.`,
          indo: {
            stem: r`Di antara ikatan C−N dan C−O, manakah yang lebih polar? Jelaskan.`,
            options: [r`C–N`, r`C–O`, r`Keduanya sama polar`],
            hints: [
              r`Kepolaran ikatan bergantung pada selisih keelektronegatifan $\Delta\chi$ kedua atom.`,
              r`Lihat nilai EN C, N dan O pada slide (EN naik sepanjang periode 2).`,
            ],
            work: [
              r`Nilai EN slide: C 2,5; N 3,1; O 3,5.`,
              r`$\Delta\chi(\text{C–N}) = 0{,}6$; $\Delta\chi(\text{C–O}) = 1{,}0$.`,
              r`$\Delta\chi$ lebih besar berarti ikatan lebih polar: C–O.`,
            ],
            explanation: r`Kepolaran naik seiring selisih keelektronegatifan. O lebih elektronegatif daripada N (EN naik sepanjang periode karena $Z_{\text{eff}}$ naik): C 2,5; N 3,1; O 3,5. $\Delta\chi$ untuk C–N adalah $0{,}6$, untuk C–O $1{,}0$, sehingga elektron ikatan lebih tertarik ke O dan **ikatan C–O lebih polar**.`,
          },
        },
        {
          id: 'u25s1-2c', lecture: 'L9', topic: 'Bond properties', source: 'past', difficulty: 2,
          past: { paper: P, label: '2C', points: 4 },
          kind: 'short',
          stem: r`The standard enthalpy of formation ($\Delta H_f^\circ$) is the enthalpy change for forming 1 mol of a compound from its elements in their standard states. With bond energies, $\Delta H_f^\circ$ can be estimated from the atomisation energies of the elements and the energy released when the bonds in the compound form:
$$\tfrac12\text{N}_2(g) + \text{C}(s) + \tfrac52\text{H}_2(g) \longrightarrow \text{CH}_3\text{NH}_2(g)$$
Data: $\text{H}_2(g)\to2\text{H}(g)$ $\Delta H^\circ = +218$ kJ/mol; $\text{C}(s)\to\text{C}(g)$ $\Delta H^\circ = +716$ kJ/mol; $\text{N}_2(g)\to2\text{N}(g)$ $\Delta H^\circ = +946$ kJ/mol. Average bond energies: C–H 413, N–H 391, C–N 305 kJ/mol.

Use the data to calculate $\Delta H_f^\circ$ of CH₃NH₂(g).`,
          blanks: [
            { label: 'Atomisation of the elements (kJ/mol)', type: 'number', accept: ['1734', '2279'], tol: { abs: 3 } },
            { label: 'Bonds formed in CH₃NH₂ (kJ/mol)', type: 'number', accept: ['2326'], tol: { abs: 3 }, wrong: [{ match: '2021', msg: 'Count the bonds again: three C–H, two N–H and one C–N.' }] },
            { label: 'ΔH°f (kJ/mol)', type: 'number', accept: ['-592', '-47'], tol: { abs: 3 }, wrong: [{ match: '592', msg: 'Sign: bonds formed release energy, so ΔH°f = (atomisation) − (bonds formed).' }] },
          ],
          hints: [
            r`Build a cycle: break the elements into gaseous atoms (atomisation), then form the bonds of CH₃NH₂ (releases the bond energies).`,
            r`Scale each atomisation step by the coefficient in the formation equation ($\tfrac12$ N₂, 1 C, $\tfrac52$ H₂).`,
            r`$\Delta H_f^\circ = \sum(\text{atomisation}) - \sum D(\text{bonds formed})$. CH₃NH₂ has 3 C–H, 2 N–H and 1 C–N.`,
          ],
          work: [
            r`Atomisation, using the data as printed: $\tfrac52 \times 218 + 716 + \tfrac12 \times 946 = 545 + 716 + 473 = 1734$ kJ.`,
            r`Bonds formed: $3(413) + 2(391) + 305 = 1239 + 782 + 305 = 2326$ kJ.`,
            r`$\Delta H_f^\circ = 1734 - 2326 = -592$ kJ/mol.`,
            r`Caveat: 218 kJ/mol is really the enthalpy per mole of **H atoms** (H–H = 436 kJ/mol, L9 s10). Then $5 \times 218 = 1090$, atomisation $= 2279$ kJ and $\Delta H_f^\circ = -47$ kJ/mol. Both are accepted.`,
          ],
          explanation: r`(Beyond the slides: the slides give $\Delta H_{rxn} = \sum D(\text{broken}) - \sum D(\text{formed})$ (L9 s10); here it is applied to a formation reaction with atomisation enthalpies.)

**Step 1, atomise the elements** (coefficients from the equation):
- $\tfrac12\text{N}_2 \to \text{N}$: $\tfrac12(946) = 473$ kJ
- $\text{C}(s)\to\text{C}(g)$: $716$ kJ
- $\tfrac52\text{H}_2 \to 5\text{H}$: $\tfrac52(218) = 545$ kJ, taking the paper's "H₂ → 2H, +218" literally

Total $= 1734$ kJ.

**Step 2, form the bonds** of CH₃NH₂: $3(\text{C–H}) + 2(\text{N–H}) + \text{C–N} = 3(413) + 2(391) + 305 = 2326$ kJ released.

$$\Delta H_f^\circ = 1734 - 2326 = \mathbf{-592\ kJ/mol}\ \text{(paper's data as printed; this is also the student key's answer)}$$

**Note on the data.** $+218$ kJ/mol is the standard enthalpy of formation of H(g) per mole of **atoms**; breaking one mole of H₂ into 2H costs 436 kJ (the H–H bond energy on L9 s10). With that reading, atomising $\tfrac52$ H₂ costs $5 \times 218 = 1090$ kJ, the total is $2279$ kJ and $\Delta H_f^\circ = 2279 - 2326 = -47$ kJ/mol, much closer to the experimental value (about $-23$ kJ/mol). The checker accepts both $-592$ (as printed) and $-47$ (physically consistent).`,
          indo: {
            stem: r`$\Delta H^\circ$ pembentukan standar ($\Delta H_f^\circ$) merupakan perubahan entalpi yang menyertai pembentukan 1 mol suatu senyawa dari unsur-unsurnya pada keadaan standar. Dalam pendekatan energi ikatan, $\Delta H_f^\circ$ dapat diestimasi dari energi atomisasi unsur-unsurnya dan energi yang dilepaskan saat ikatan-ikatan dalam senyawa terbentuk.
$$\tfrac12\text{N}_2(g) + \text{C}(s) + \tfrac52\text{H}_2(g) \longrightarrow \text{CH}_3\text{NH}_2(g)$$
Diketahui data-data sebagai berikut: $\text{H}_2(g)\to2\text{H}(g)$ $\Delta H^\circ = +218$ kJ·mol⁻¹; $\text{C}(s)\to\text{C}(g)$ $\Delta H^\circ = +716$ kJ·mol⁻¹; $\text{N}_2(g)\to2\text{N}(g)$ $\Delta H^\circ = +946$ kJ·mol⁻¹. Energi ikatan rata-rata: C–H = 413, N–H = 391, C–N = 305 kJ·mol⁻¹.

Gunakan data yang telah diberikan untuk menghitung entalpi pembentukan standar ($\Delta H_f^\circ$) dari CH₃NH₂(g) sesuai persamaan reaksi di atas.`,
            labels: ['Atomisasi unsur (kJ/mol)', 'Ikatan terbentuk dalam CH₃NH₂ (kJ/mol)', 'ΔH°f (kJ/mol)'],
            hints: [
              r`Buat siklus: uraikan unsur menjadi atom gas (atomisasi), lalu bentuk ikatan-ikatan CH₃NH₂ (melepas energi ikatan).`,
              r`Kalikan setiap tahap atomisasi dengan koefisien pada persamaan pembentukan ($\tfrac12$ N₂, 1 C, $\tfrac52$ H₂).`,
              r`$\Delta H_f^\circ = \sum(\text{atomisasi}) - \sum D(\text{ikatan terbentuk})$. CH₃NH₂ memiliki 3 C–H, 2 N–H dan 1 C–N.`,
            ],
            work: [
              r`Atomisasi, memakai data seperti tertulis: $\tfrac52 \times 218 + 716 + \tfrac12 \times 946 = 545 + 716 + 473 = 1734$ kJ.`,
              r`Ikatan terbentuk: $3(413) + 2(391) + 305 = 2326$ kJ.`,
              r`$\Delta H_f^\circ = 1734 - 2326 = -592$ kJ/mol.`,
              r`Catatan: 218 kJ/mol sebenarnya entalpi per mol **atom H** (H–H = 436 kJ/mol, L9 s10). Maka $5 \times 218 = 1090$, atomisasi $= 2279$ kJ dan $\Delta H_f^\circ = -47$ kJ/mol. Keduanya diterima.`,
            ],
            explanation: r`(Di luar slide: slide memberi $\Delta H_{rxn} = \sum D(\text{putus}) - \sum D(\text{terbentuk})$ (L9 s10); di sini diterapkan pada reaksi pembentukan dengan entalpi atomisasi.)

**Tahap 1, atomisasi unsur:** $\tfrac12(946) + 716 + \tfrac52(218) = 473 + 716 + 545 = 1734$ kJ (data "H₂ → 2H, +218" dipakai apa adanya).

**Tahap 2, pembentukan ikatan** CH₃NH₂: $3(413) + 2(391) + 305 = 2326$ kJ dilepas.

$$\Delta H_f^\circ = 1734 - 2326 = \mathbf{-592\ kJ/mol}\ \text{(sesuai data soal; juga jawaban kunci mahasiswa)}$$

**Catatan data.** $+218$ kJ/mol adalah entalpi pembentukan H(g) per mol **atom**; memutus satu mol H₂ menjadi 2H memerlukan 436 kJ (energi ikatan H–H, L9 s10). Dengan pembacaan ini atomisasi $\tfrac52$ H₂ = $5 \times 218 = 1090$ kJ, total $2279$ kJ dan $\Delta H_f^\circ = -47$ kJ/mol, lebih dekat ke nilai eksperimen (sekitar $-23$ kJ/mol). Pemeriksa menerima $-592$ maupun $-47$.`,
          },
        },
        {
          id: 'u25s1-2d', lecture: 'L9', topic: 'Resonance & delocalisation', source: 'past', difficulty: 2,
          past: { paper: P, label: '2D', points: 4 },
          kind: 'open',
          stem: r`Methylamine (CH₃NH₂) reacts with formyl chloride (HCOCl) to give N-methylformamide (HCONHCH₃). Using the skeleton below, draw **all** resonance structures of N-methylformamide. The skeleton shows H–C–N–C–H in a row, with O above the first C, H above the second C, and one H below N and one below the second C (so the carbonyl C carries H and O; N carries H and the CH₃ group).`,
          answer: r`24 valence electrons. Two resonance structures:

1. **Neutral form:** $\text{H–C(=O)–N(H)–CH}_3$: C=O double bond, two lone pairs on O, one lone pair on N, all formal charges 0.
2. **Charge-separated form:** $\text{H–C(–O}^-\text{)=N}^+\text{(H)–CH}_3$: the N lone pair moves into a C=N π bond while the C=O π pair moves onto O; O has three lone pairs (formal charge −1), N has no lone pair and four bonds (formal charge +1).

Double-headed arrow between them; structure 1 is the major contributor (no charge separation), but structure 2 explains the partial C=N double-bond character of the amide C–N bond.`,
          rubric: [
            'Structure 1: C=O double bond, N–H and N–CH₃ single bonds, one lone pair on N, two on O, all formal charges 0',
            'Structure 2: C=N double bond and C–O single bond',
            'Structure 2 shows formal charges O −1 (three lone pairs) and N +1 (no lone pair)',
            'Structures joined by a resonance (double-headed) arrow; atom positions unchanged',
          ],
          hints: [
            r`Count valence electrons: 2 C, 1 N, 1 O and 5 H.`,
            r`Draw the ordinary amide first: C=O, single C–N. Is there a lone pair next to a π bond?`,
            r`Move the N lone pair into the C–N bond and the C=O π electrons onto O. Assign formal charges.`,
          ],
          work: [
            r`Valence electrons: $2(4) + 5 + 6 + 5(1) = 24$.`,
            r`Structure 1: H–C(=O)–N(H)–CH₃, O with 2 lone pairs, N with 1 lone pair: all atoms octet, all FC 0.`,
            r`The N lone pair is adjacent to the C=O π bond, so it can delocalise.`,
            r`Structure 2: H–C(–O⁻)=N⁺(H)–CH₃: O has 3 lone pairs (FC $6-6-1 = -1$), N has 4 bonds and no lone pair (FC $5-0-4 = +1$).`,
          ],
          explanation: r`N-methylformamide has $2(4)+5+6+5 = 24$ valence electrons. In the usual structure the carbonyl carbon bears H and =O, and is singly bonded to N, which carries H, CH₃ and one lone pair. That lone pair sits next to the C=O π bond, so it can delocalise:

- **Structure 1:** H–C(=O)–N(H)–CH₃, all formal charges 0 (major contributor).
- **Structure 2:** H–C(–O⁻)=N⁺(H)–CH₃, O with three lone pairs (FC −1), N with four bonds (FC +1).

Only the electrons move, not the atoms. The real molecule is a hybrid, which is why the amide C–N bond is shorter than a normal C–N single bond and the C–N–H unit is planar (L9 resonance).`,
          indo: {
            stem: r`Metilamina (CH₃NH₂) bereaksi dengan formil klorida (HCOCl) menghasilkan N-metil formamida (HCONHCH₃). Berdasarkan kerangka di bawah ini, **gambarkan semua struktur resonansi dari N-metil formamida**.`,
            answer: r`24 elektron valensi. Dua struktur resonansi:

1. **Bentuk netral:** $\text{H–C(=O)–N(H)–CH}_3$: ikatan rangkap C=O, dua PEB pada O, satu PEB pada N, semua muatan formal 0.
2. **Bentuk bermuatan:** $\text{H–C(–O}^-\text{)=N}^+\text{(H)–CH}_3$: PEB N menjadi ikatan π C=N dan elektron π C=O berpindah ke O; O memiliki tiga PEB (muatan formal −1), N tanpa PEB dan empat ikatan (muatan formal +1).

Panah dua arah di antara keduanya; struktur 1 kontributor utama.`,
            rubric: [
              'Struktur 1: rangkap C=O, ikatan tunggal N–H dan N–CH₃, satu PEB pada N, dua pada O, semua muatan formal 0',
              'Struktur 2: rangkap C=N dan tunggal C–O',
              'Struktur 2 menunjukkan muatan formal O −1 (tiga PEB) dan N +1 (tanpa PEB)',
              'Struktur dihubungkan panah resonansi (dua arah); posisi atom tidak berubah',
            ],
            hints: [
              r`Hitung elektron valensi: 2 C, 1 N, 1 O dan 5 H.`,
              r`Gambar amida biasa dahulu: C=O, C–N tunggal. Adakah PEB di sebelah ikatan π?`,
              r`Pindahkan PEB N ke ikatan C–N dan elektron π C=O ke O. Tentukan muatan formal.`,
            ],
            work: [
              r`Elektron valensi: $2(4) + 5 + 6 + 5(1) = 24$.`,
              r`Struktur 1: H–C(=O)–N(H)–CH₃, O dengan 2 PEB, N dengan 1 PEB: semua oktet, semua MF 0.`,
              r`PEB N bersebelahan dengan ikatan π C=O, sehingga dapat terdelokalisasi.`,
              r`Struktur 2: H–C(–O⁻)=N⁺(H)–CH₃: O memiliki 3 PEB (MF $6-6-1 = -1$), N 4 ikatan tanpa PEB (MF $5-0-4 = +1$).`,
            ],
            explanation: r`N-metil formamida memiliki 24 elektron valensi. Pada struktur biasa, karbon karbonil mengikat H dan =O serta berikatan tunggal dengan N yang membawa H, CH₃ dan satu PEB. PEB tersebut bersebelahan dengan ikatan π C=O sehingga dapat terdelokalisasi:

- **Struktur 1:** H–C(=O)–N(H)–CH₃, semua muatan formal 0 (kontributor utama).
- **Struktur 2:** H–C(–O⁻)=N⁺(H)–CH₃, O dengan tiga PEB (MF −1), N dengan empat ikatan (MF +1).

Hanya elektron yang berpindah, bukan atom. Molekul sebenarnya adalah hibrida, sehingga ikatan C–N amida lebih pendek daripada ikatan tunggal C–N biasa.`,
          },
        },
      ],
    },

    /* ======================= SOAL 3 ======================= */
    {
      n: 3, points: 16,
      intro: r`Hexacarbonylchromium is a chromium(0) complex in which chromium is coordinated by six carbonyl ligands, giving Cr(CO)₆.`,
      introId: r`Senyawa kompleks heksakarbonilkromium merupakan senyawa kompleks kromium(0) yang berkoordinasi dengan enam ligan karbonil membentuk Cr(CO)₆.`,
      parts: [
        {
          id: 'u25s1-3a', lecture: 'L10', topic: 'MO theory', source: 'past', difficulty: 2,
          past: { paper: P, label: '3A', points: 4 },
          kind: 'open',
          stem: r`Complete the molecular orbital diagram of CO below with the correct atom labels and electrons. The template shows two "atom …" columns: the left atom's 2s and 2p levels are drawn **higher** than the right atom's. The MOs, from bottom to top, are σ2s, σ*2s, π2px/π2py, σ2pz, π*2px/π*2py, σ*2pz.`,
          answer: r`- **Left atom = C** (less electronegative, higher-energy AOs); **right atom = O** (more electronegative, lower AOs).
- Atomic orbitals: C $2s^2\,2p^2$ (two 2p electrons unpaired, parallel); O $2s^2\,2p^4$ (one pair + two single).
- 10 valence electrons in the MOs: $(\sigma_{2s})^2(\sigma^*_{2s})^2(\pi_{2p_x})^2(\pi_{2p_y})^2(\sigma_{2p_z})^2$; $\pi^*_{2p}$ and $\sigma^*_{2p_z}$ empty.
- Bond order $= \tfrac12(8-2) = 3$; all electrons paired.`,
          rubric: [
            'Labels the left (higher-energy) atom C and the right (lower-energy) atom O',
            'Puts 4 valence electrons on C (2s² 2p²) and 6 on O (2s² 2p⁴)',
            'Fills 10 electrons into the MOs: σ2s², σ*2s², π2p⁴, σ2p² (π below σ2p as drawn)',
            'Leaves π*2p and σ*2p empty; all MO electrons paired',
          ],
          hints: [
            r`The more electronegative atom has lower-energy atomic orbitals. Which side is O?`,
            r`Count valence electrons: C has 4, O has 6. Fill MOs from the bottom, two per orbital, Hund's rule for the degenerate π pair.`,
            r`Use the order drawn: $\pi_{2p}$ below $\sigma_{2p}$ (L10 s127: C and O average to N).`,
          ],
          work: [
            r`O is more electronegative, so its AOs are lower: right atom = O, left atom = C.`,
            r`AOs: C $2s^2 2p^2$, O $2s^2 2p^4$. Total valence electrons $= 4 + 6 = 10$.`,
            r`Fill: $\sigma_{2s}^2\ \sigma_{2s}^{*2}\ \pi_{2p_x}^2\ \pi_{2p_y}^2\ \sigma_{2p_z}^2$ = 10 e⁻.`,
            r`$\pi^*$ and $\sigma^*_{2p_z}$ stay empty. Bond order $= (8-2)/2 = 3$.`,
          ],
          explanation: r`In a heteronuclear diatomic the more electronegative atom has lower-energy atomic orbitals, so the **right column is O** and the **left column is C**. C contributes $2s^2 2p^2$ and O $2s^2 2p^4$, 10 valence electrons in total. For CO the $\pi_{2p}$ pair lies below $\sigma_{2p}$ (L10 s127: C and O sit either side of N, so they behave like N₂), which matches the template. Filling from the bottom:
$$(\sigma_{2s})^2(\sigma^*_{2s})^2(\pi_{2p_x})^2(\pi_{2p_y})^2(\sigma_{2p_z})^2$$
with $\pi^*_{2p}$ and $\sigma^*_{2p_z}$ empty. Bond order $= \tfrac12(8 - 2) = 3$, consistent with :C≡O:.`,
          indo: {
            stem: r`Lengkapi diagram orbital molekul untuk CO berikut dengan label atom dan elektron yang sesuai.`,
            answer: r`- **Atom kiri = C** (kurang elektronegatif, AO lebih tinggi); **atom kanan = O** (lebih elektronegatif, AO lebih rendah).
- AO: C $2s^2\,2p^2$; O $2s^2\,2p^4$.
- 10 elektron valensi pada OM: $(\sigma_{2s})^2(\sigma^*_{2s})^2(\pi_{2p_x})^2(\pi_{2p_y})^2(\sigma_{2p_z})^2$; $\pi^*_{2p}$ dan $\sigma^*_{2p_z}$ kosong.
- Orde ikatan $= \tfrac12(8-2) = 3$; semua elektron berpasangan.`,
            rubric: [
              'Memberi label atom kiri (energi lebih tinggi) C dan atom kanan (energi lebih rendah) O',
              'Menempatkan 4 elektron valensi pada C (2s² 2p²) dan 6 pada O (2s² 2p⁴)',
              'Mengisi 10 elektron ke OM: σ2s², σ*2s², π2p⁴, σ2p² (π di bawah σ2p sesuai gambar)',
              'π*2p dan σ*2p kosong; semua elektron OM berpasangan',
            ],
            hints: [
              r`Atom yang lebih elektronegatif memiliki orbital atom berenergi lebih rendah. Sisi mana O?`,
              r`Hitung elektron valensi: C 4, O 6. Isi OM dari bawah, dua per orbital, aturan Hund untuk pasangan π yang setara.`,
              r`Gunakan urutan pada gambar: $\pi_{2p}$ di bawah $\sigma_{2p}$ (L10 s127).`,
            ],
            work: [
              r`O lebih elektronegatif, jadi AO-nya lebih rendah: atom kanan = O, atom kiri = C.`,
              r`AO: C $2s^2 2p^2$, O $2s^2 2p^4$. Total elektron valensi $= 10$.`,
              r`Isi: $\sigma_{2s}^2\ \sigma_{2s}^{*2}\ \pi_{2p_x}^2\ \pi_{2p_y}^2\ \sigma_{2p_z}^2$ = 10 e⁻.`,
              r`$\pi^*$ dan $\sigma^*_{2p_z}$ kosong. Orde ikatan $= (8-2)/2 = 3$.`,
            ],
            explanation: r`Pada diatomik heteronuklir, atom yang lebih elektronegatif memiliki orbital atom berenergi lebih rendah, jadi **kolom kanan O** dan **kolom kiri C**. C menyumbang $2s^2 2p^2$ dan O $2s^2 2p^4$, total 10 elektron valensi. Untuk CO, $\pi_{2p}$ berada di bawah $\sigma_{2p}$ (L10 s127), sesuai templat. Diisi dari bawah: $(\sigma_{2s})^2(\sigma^*_{2s})^2(\pi_{2p})^4(\sigma_{2p_z})^2$, dengan $\pi^*_{2p}$ dan $\sigma^*_{2p_z}$ kosong. Orde ikatan $= 3$.`,
          },
        },
        {
          id: 'u25s1-3b', lecture: 'L10', topic: 'MO theory', source: 'past', difficulty: 1,
          past: { paper: P, label: '3B', points: 2 },
          kind: 'mcq',
          stem: r`Based on your answer to (A), state the magnetic property of the CO molecule.`,
          options: [r`Paramagnetic`, r`Diamagnetic`],
          answer: [1],
          hints: [
            r`Look at your filled MO diagram: is any MO singly occupied?`,
          ],
          work: [
            r`CO: $(\sigma_{2s})^2(\sigma^*_{2s})^2(\pi_{2p})^4(\sigma_{2p})^2$: every occupied MO holds a pair.`,
            r`No unpaired electrons, so CO is diamagnetic.`,
          ],
          explanation: r`All 10 valence electrons of CO are paired in the MO diagram (the degenerate $\pi_{2p}$ pair holds four electrons, two in each). With no unpaired electrons, CO is **diamagnetic**.`,
          indo: {
            stem: r`Berdasarkan jawaban (A), tuliskan sifat kemagnetan molekul CO.`,
            options: [r`Paramagnetik`, r`Diamagnetik`],
            hints: [r`Lihat diagram OM yang sudah diisi: adakah OM yang terisi satu elektron?`],
            work: [
              r`CO: $(\sigma_{2s})^2(\sigma^*_{2s})^2(\pi_{2p})^4(\sigma_{2p})^2$: setiap OM terisi berisi sepasang.`,
              r`Tidak ada elektron tak berpasangan, jadi CO diamagnetik.`,
            ],
            explanation: r`Kesepuluh elektron valensi CO berpasangan pada diagram OM. Tanpa elektron tak berpasangan, CO bersifat **diamagnetik**.`,
          },
        },
        {
          id: 'u25s1-3c', lecture: 'L10', topic: 'MO theory', source: 'past', difficulty: 2,
          past: { paper: P, label: '3C', points: 3 },
          kind: 'short',
          stem: r`Based on bond order, which has the stronger bond: CO or CO⁺?`,
          blanks: [
            { label: 'Bond order of CO', type: 'number', accept: ['3'], tol: { abs: 0.01 } },
            { label: 'Bond order of CO⁺', type: 'number', accept: ['2.5'], tol: { abs: 0.01 }, wrong: [{ match: '3.5', msg: 'The electron removed from CO comes from σ2p, a bonding MO, so the bond order goes down.' }] },
            { label: 'Stronger bond', type: 'text', accept: ['CO', 'carbon monoxide', 'karbon monoksida'], wrong: [{ match: 'CO+', msg: 'Higher bond order means a stronger bond. Compare your two bond orders.' }] },
          ],
          hints: [
            r`Bond order $= \tfrac12(\text{bonding } e^- - \text{antibonding } e^-)$.`,
            r`CO⁺ has one electron fewer. Which MO is the HOMO of CO, bonding or antibonding?`,
          ],
          work: [
            r`CO: 8 bonding ($\sigma_{2s}, \pi_{2p}, \sigma_{2p}$), 2 antibonding ($\sigma^*_{2s}$): BO $= (8-2)/2 = 3$.`,
            r`CO⁺: remove the HOMO electron from $\sigma_{2p}$ (bonding): 7 bonding, 2 antibonding, BO $= 2.5$.`,
            r`Higher bond order → stronger (and shorter) bond: CO.`,
          ],
          explanation: r`CO has 8 bonding and 2 antibonding valence electrons, so BO $= \tfrac12(8-2) = 3$. Ionising CO removes the HOMO electron, which is in the **bonding** $\sigma_{2p}$ MO, so CO⁺ has BO $= \tfrac12(7-2) = 2.5$. Bond strength increases with bond order (L9 s46), so **CO has the stronger bond**.`,
          indo: {
            stem: r`Berdasarkan orde ikatannya, di antara molekul CO dan CO⁺, manakah yang memiliki ikatan yang lebih kuat?`,
            labels: ['Orde ikatan CO', 'Orde ikatan CO⁺', 'Ikatan lebih kuat'],
            hints: [
              r`Orde ikatan $= \tfrac12(e^-\ \text{ikatan} - e^-\ \text{antiikatan})$.`,
              r`CO⁺ memiliki satu elektron lebih sedikit. HOMO CO berada di OM ikatan atau antiikatan?`,
            ],
            work: [
              r`CO: 8 elektron ikatan, 2 antiikatan: OI $= (8-2)/2 = 3$.`,
              r`CO⁺: elektron HOMO dilepas dari $\sigma_{2p}$ (ikatan): 7 ikatan, 2 antiikatan, OI $= 2{,}5$.`,
              r`Orde ikatan lebih tinggi → ikatan lebih kuat: CO.`,
            ],
            explanation: r`CO memiliki 8 elektron ikatan dan 2 antiikatan, OI $= 3$. Ionisasi CO melepas elektron HOMO yang berada di OM **ikatan** $\sigma_{2p}$, sehingga CO⁺ memiliki OI $= 2{,}5$. Kekuatan ikatan naik seiring orde ikatan (L9 s46), jadi **CO memiliki ikatan lebih kuat**.`,
          },
        },
        {
          id: 'u25s1-3d', lecture: 'L9', topic: 'Coordinate covalent bonds', source: 'past', difficulty: 2,
          past: { paper: P, label: '3D', points: 3 },
          kind: 'open',
          stem: r`Draw the Lewis structure of the complex Cr(CO)₆. The donor atom of each CO ligand is carbon.`,
          answer: r`Cr at the centre with **six** CO ligands arranged octahedrally. Each ligand is $:\!\text{C}\equiv\text{O}\!:$ (C≡O triple bond, one lone pair on C, one on O), and its **carbon lone pair** forms a coordinate (dative) bond to Cr: $\text{Cr} \leftarrow :\!\text{C}\equiv\text{O}\!:$ (six arrows, or six Cr–C lines). Cr(0) supplies no electrons to these bonds; the six ligands donate 12 e⁻ (Cr: 6 own valence e⁻ + 12 = 18).`,
          rubric: [
            'Cr in the centre bonded to six CO ligands (octahedral arrangement)',
            'Each ligand bonded through C, not O',
            'Each CO drawn with a C≡O triple bond and a lone pair on O',
            'The Cr–C bonds are coordinate (dative): both electrons come from the C lone pair',
          ],
          hints: [
            r`Start from the Lewis structure of free CO: how many bonds between C and O, and where are the lone pairs?`,
            r`A coordinate covalent bond forms when one atom supplies both electrons. Which lone pair of CO is used?`,
            r`(Beyond the slides) Six ligands around one metal adopt an octahedral arrangement.`,
          ],
          work: [
            r`Free CO: 10 valence e⁻, $:\!\text{C}\equiv\text{O}\!:$ (one lone pair on each atom).`,
            r`The carbon lone pair is donated to Cr: $\text{Cr} \leftarrow \text{C}\equiv\text{O}$, a coordinate covalent bond.`,
            r`Six such ligands around Cr, at the corners of an octahedron; each O keeps its lone pair.`,
          ],
          explanation: r`(Beyond the slides: metal complexes are only touched on via coordinate covalent bonds in L9.) Each carbonyl ligand is CO with a triple bond, $:\!\text{C}\equiv\text{O}\!:$. Carbon donates its lone pair to the empty orbitals of Cr(0), forming a **coordinate covalent bond** Cr←C. Six ligands surround Cr octahedrally:
$$\text{Cr}(\leftarrow :\!\text{C}\equiv\text{O}\!:)_6$$
Electron count: Cr(0) has 6 valence electrons ($3d^5 4s^1$) and the six ligands donate 12, giving 18 around Cr. (In the student key the structure is drawn the same way, with six Cr←C≡O arrows.)`,
          indo: {
            stem: r`Gambarkan struktur Lewis senyawa kompleks Cr(CO)₆. Diketahui atom donor pada ligan CO adalah karbon.`,
            answer: r`Cr di pusat dengan **enam** ligan CO tersusun oktahedral. Tiap ligan adalah $:\!\text{C}\equiv\text{O}\!:$ (ikatan rangkap tiga, satu PEB pada C dan satu pada O), dan **PEB karbon** membentuk ikatan kovalen koordinasi ke Cr: $\text{Cr} \leftarrow :\!\text{C}\equiv\text{O}\!:$. Enam ligan menyumbang 12 e⁻ (Cr: 6 e⁻ valensi + 12 = 18).`,
            rubric: [
              'Cr di pusat berikatan dengan enam ligan CO (susunan oktahedral)',
              'Tiap ligan terikat melalui C, bukan O',
              'Tiap CO digambar dengan rangkap tiga C≡O dan PEB pada O',
              'Ikatan Cr–C adalah ikatan koordinasi: kedua elektron dari PEB C',
            ],
            hints: [
              r`Mulai dari struktur Lewis CO bebas: berapa ikatan antara C dan O, dan di mana PEB-nya?`,
              r`Ikatan kovalen koordinasi terbentuk bila satu atom menyumbang kedua elektron. PEB CO yang mana dipakai?`,
              r`(Di luar slide) Enam ligan mengelilingi satu logam dalam susunan oktahedral.`,
            ],
            work: [
              r`CO bebas: 10 e⁻ valensi, $:\!\text{C}\equiv\text{O}\!:$ (satu PEB pada tiap atom).`,
              r`PEB karbon disumbangkan ke Cr: $\text{Cr} \leftarrow \text{C}\equiv\text{O}$, ikatan kovalen koordinasi.`,
              r`Enam ligan seperti itu mengelilingi Cr pada sudut-sudut oktahedron; tiap O tetap memiliki PEB.`,
            ],
            explanation: r`(Di luar slide: kompleks logam hanya disinggung lewat ikatan kovalen koordinasi di L9.) Tiap ligan karbonil adalah CO dengan ikatan rangkap tiga. Karbon menyumbangkan PEB-nya ke orbital kosong Cr(0), membentuk **ikatan kovalen koordinasi** Cr←C. Enam ligan mengelilingi Cr secara oktahedral. Hitungan elektron: Cr(0) 6 e⁻ valensi + 12 dari ligan = 18.`,
          },
        },
        {
          id: 'u25s1-3e-i', lecture: 'L7', topic: 'Light & photons', source: 'past', difficulty: 2,
          past: { paper: P, label: '3E(i)', points: 2 },
          kind: 'mcq',
          stem: r`The complex Cr(CO)₆ is colourless and absorbs UV light, whereas $[\text{Cr(H}_2\text{O)}_6]\text{Cl}_3$ is purple. Which compound has the larger d-orbital splitting ($\Delta$)?`,
          options: [r`Cr(CO)₆`, r`$[\text{Cr(H}_2\text{O)}_6]\text{Cl}_3$`],
          answer: [0],
          hints: [
            r`(Beyond the slides) $\Delta$ equals the energy of the photon absorbed to promote a d electron.`,
            r`Use $E = hc/\lambda$: which absorbs shorter wavelengths, UV or visible?`,
          ],
          work: [
            r`Absorbed photon energy $= \Delta$, and $E = hc/\lambda$.`,
            r`Cr(CO)₆ absorbs UV (short $\lambda$, high $E$); the aqua complex absorbs visible light (longer $\lambda$, lower $E$).`,
            r`So $\Delta[\text{Cr(CO)}_6] > \Delta[\text{Cr(H}_2\text{O)}_6^{3+}]$.`,
          ],
          explanation: r`(Beyond the slides: crystal-field splitting.) In an octahedral complex the d orbitals split by $\Delta$, and a d–d transition absorbs a photon with $E = hc/\lambda = \Delta$. Cr(CO)₆ absorbs in the UV, i.e. at short wavelength and high energy, and so absorbs no visible light (colourless). $[\text{Cr(H}_2\text{O)}_6]^{3+}$ absorbs visible light (roughly yellow-green, so it looks purple), i.e. a longer wavelength and lower energy. Therefore **Cr(CO)₆ has the larger $\Delta$**, consistent with CO being a strong-field ligand and H₂O a weaker one.`,
          indo: {
            stem: r`Senyawa kompleks Cr(CO)₆ diketahui tidak berwarna (bening) dan menyerap sinar UV sedangkan $[\text{Cr(H}_2\text{O)}_6]\text{Cl}_3$ berwarna ungu. Berdasarkan data tersebut, senyawa manakah yang memiliki nilai pemisahan ($\Delta$) orbital d yang lebih besar?`,
            options: [r`Cr(CO)₆`, r`$[\text{Cr(H}_2\text{O)}_6]\text{Cl}_3$`],
            hints: [
              r`(Di luar slide) $\Delta$ sama dengan energi foton yang diserap untuk mempromosikan elektron d.`,
              r`Gunakan $E = hc/\lambda$: mana yang menyerap panjang gelombang lebih pendek, UV atau cahaya tampak?`,
            ],
            work: [
              r`Energi foton yang diserap $= \Delta$, dan $E = hc/\lambda$.`,
              r`Cr(CO)₆ menyerap UV ($\lambda$ pendek, $E$ tinggi); kompleks aqua menyerap cahaya tampak ($\lambda$ lebih panjang, $E$ lebih rendah).`,
              r`Jadi $\Delta[\text{Cr(CO)}_6] > \Delta[\text{Cr(H}_2\text{O)}_6^{3+}]$.`,
            ],
            explanation: r`(Di luar slide: pemisahan medan kristal.) Dalam kompleks oktahedral orbital d terpisah sebesar $\Delta$, dan transisi d–d menyerap foton dengan $E = hc/\lambda = \Delta$. Cr(CO)₆ menyerap UV ($\lambda$ pendek, energi tinggi) sehingga tidak menyerap cahaya tampak (tidak berwarna). $[\text{Cr(H}_2\text{O)}_6]^{3+}$ menyerap cahaya tampak (sekitar kuning-hijau, sehingga tampak ungu), yaitu energi lebih rendah. Jadi **Cr(CO)₆ memiliki $\Delta$ lebih besar**, sesuai CO sebagai ligan medan kuat.`,
          },
        },
        {
          id: 'u25s1-3e-ii', lecture: 'L7', topic: 'Light & photons', source: 'past', difficulty: 2,
          past: { paper: P, label: '3E(ii)', points: 2 },
          kind: 'open',
          stem: r`Explain your answer to 3E(i).`,
          answer: r`The colour comes from absorbing a photon whose energy equals the d-orbital splitting, $\Delta = E = hc/\lambda$. Cr(CO)₆ absorbs UV light (short $\lambda$, high energy) and no visible light, so it is colourless and its $\Delta$ is large. $[\text{Cr(H}_2\text{O)}_6]^{3+}$ absorbs visible light (yellow-green; we see the complementary purple), which has a longer $\lambda$ and lower energy, so its $\Delta$ is smaller. CO is a strong-field ligand; H₂O is weaker.`,
          rubric: [
            'States that the absorbed photon energy equals Δ',
            'Uses E = hc/λ: shorter wavelength means higher energy',
            'Cr(CO)₆ absorbs UV (high energy) → large Δ, colourless',
            'The aqua complex absorbs visible light (lower energy) → smaller Δ; purple is the complementary colour',
          ],
          hints: [
            r`Link colour to absorption: what is absorbed, and what do we see?`,
            r`Compare the photon energies of UV and visible light with $E = hc/\lambda$.`,
          ],
          work: [
            r`d–d absorption: $E_{\text{photon}} = \Delta$.`,
            r`UV has shorter $\lambda$ than visible light, so higher $E$.`,
            r`Cr(CO)₆ (UV) has the larger $\Delta$; the purple aqua complex (absorbs visible) has the smaller $\Delta$.`,
          ],
          explanation: r`(Beyond the slides: crystal-field splitting and colour.) A complex absorbs the photon whose energy matches the d-orbital gap, $\Delta = hc/\lambda$. Cr(CO)₆ absorbs only UV light, which has a shorter wavelength and so a higher energy than visible light: its $\Delta$ is large, and since nothing in the visible is absorbed, it looks colourless. $[\text{Cr(H}_2\text{O)}_6]^{3+}$ absorbs part of the visible spectrum (around yellow-green) and transmits the complementary colour, purple; visible photons carry less energy, so its $\Delta$ is smaller. This matches the spectrochemical series, in which CO is a strong-field ligand and H₂O a weaker one.`,
          indo: {
            stem: r`Jelaskan jawaban Anda pada 3E(i).`,
            answer: r`Warna berasal dari penyerapan foton yang energinya sama dengan pemisahan orbital d, $\Delta = E = hc/\lambda$. Cr(CO)₆ menyerap UV ($\lambda$ pendek, energi tinggi) dan tidak menyerap cahaya tampak, sehingga tidak berwarna dan $\Delta$-nya besar. $[\text{Cr(H}_2\text{O)}_6]^{3+}$ menyerap cahaya tampak (kuning-hijau; yang terlihat warna komplementernya, ungu), yang $\lambda$-nya lebih panjang dan energinya lebih rendah, sehingga $\Delta$-nya lebih kecil.`,
            rubric: [
              'Menyatakan energi foton yang diserap sama dengan Δ',
              'Memakai E = hc/λ: panjang gelombang lebih pendek berarti energi lebih tinggi',
              'Cr(CO)₆ menyerap UV (energi tinggi) → Δ besar, tidak berwarna',
              'Kompleks aqua menyerap cahaya tampak (energi lebih rendah) → Δ lebih kecil; ungu adalah warna komplementer',
            ],
            hints: [
              r`Hubungkan warna dengan penyerapan: apa yang diserap, dan apa yang kita lihat?`,
              r`Bandingkan energi foton UV dan cahaya tampak dengan $E = hc/\lambda$.`,
            ],
            work: [
              r`Serapan d–d: $E_{\text{foton}} = \Delta$.`,
              r`UV memiliki $\lambda$ lebih pendek daripada cahaya tampak, jadi $E$ lebih tinggi.`,
              r`Cr(CO)₆ (UV) memiliki $\Delta$ lebih besar; kompleks aqua ungu (menyerap cahaya tampak) memiliki $\Delta$ lebih kecil.`,
            ],
            explanation: r`(Di luar slide: pemisahan medan kristal dan warna.) Kompleks menyerap foton yang energinya sesuai celah orbital d, $\Delta = hc/\lambda$. Cr(CO)₆ hanya menyerap UV, yang panjang gelombangnya lebih pendek sehingga energinya lebih tinggi: $\Delta$-nya besar dan karena tidak ada cahaya tampak yang diserap, ia tampak tidak berwarna. $[\text{Cr(H}_2\text{O)}_6]^{3+}$ menyerap sebagian cahaya tampak (sekitar kuning-hijau) dan meneruskan warna komplementernya, ungu; energinya lebih rendah, jadi $\Delta$-nya lebih kecil.`,
          },
        },
      ],
    },

    /* ======================= SOAL 4 ======================= */
    {
      n: 4, points: 24,
      intro: r`Ethanol is a simple alcohol widely used as a solvent, a renewable fuel (bioethanol), an antiseptic, and an important component in the chemical, food, pharmaceutical and modern energy industries. The figure shows the structures of some simple alcohols and compounds with a molar mass similar to ethanol: **ethanol** CH₃CH₂OH, **dimethyl ether** CH₃–O–CH₃, **propane** CH₃CH₂CH₃, **tert-butanol** (CH₃)₃C–OH and **ethylene glycol** HO–CH₂–CH₂–OH. The characteristic feature of alcohols is the –OH group.`,
      introId: r`Etanol adalah senyawa alkohol sederhana yang banyak digunakan sebagai pelarut, bahan bakar terbarukan (bioetanol), antiseptik, serta komponen penting dalam industri kimia, pangan, farmasi, dan energi modern. Berikut adalah struktur beberapa senyawa turunan alkohol sederhana dan senyawa yang memiliki massa molar setara etanol (etanol CH₃CH₂OH, dimetil eter CH₃–O–CH₃, propana CH₃CH₂CH₃, tert-butanol (CH₃)₃C–OH, etilen glikol HO–CH₂–CH₂–OH). Ciri khas senyawa alkohol adalah mengandung gugus −OH.`,
      parts: [
        {
          id: 'u25s1-4a', lecture: 'L11', topic: 'Identifying & ranking IMFs', source: 'past', difficulty: 1,
          past: { paper: P, label: '4A', points: 5 },
          kind: 'short',
          stem: r`For each compound, write the main (dominant) type of intermolecular interaction between its molecules.`,
          blanks: [
            { label: 'Ethanol', type: 'text', accept: ['hydrogen bonding', 'hydrogen bond', 'hydrogen bonds', 'h-bonding', 'h-bond', 'h bond', 'ikatan hidrogen', 'hidrogen'] },
            {
              label: 'Dimethyl ether', type: 'text', accept: ['dipole-dipole', 'dipole–dipole', 'dipole dipole', 'dipole-dipole forces', 'dipole-dipole attraction', 'dipol-dipol', 'dipol dipol', 'gaya dipol-dipol', 'interaksi dipol-dipol'],
              wrong: [{ match: 'hydrogen bonding', msg: 'Dimethyl ether has no O–H (or N–H, F–H) bond, so it cannot H-bond with itself. What is left for a polar molecule?' }, { match: 'ikatan hidrogen', msg: 'Dimetil eter tidak memiliki ikatan O–H, jadi tidak dapat membentuk ikatan hidrogen antar sesamanya.' }],
            },
            {
              label: 'Propane', type: 'text', accept: ['london', 'london dispersion', 'london dispersion forces', 'london forces', 'dispersion', 'dispersion forces', 'gaya london', 'dispersi london', 'gaya dispersi london', 'gaya dispersi'],
              wrong: [{ match: 'dipole-dipole', msg: 'Propane is a nonpolar hydrocarbon: C–H bonds are almost nonpolar.' }],
            },
            { label: 'tert-Butanol', type: 'text', accept: ['hydrogen bonding', 'hydrogen bond', 'hydrogen bonds', 'h-bonding', 'h-bond', 'h bond', 'ikatan hidrogen', 'hidrogen'] },
            { label: 'Ethylene glycol', type: 'text', accept: ['hydrogen bonding', 'hydrogen bond', 'hydrogen bonds', 'h-bonding', 'h-bond', 'h bond', 'ikatan hidrogen', 'hidrogen'] },
          ],
          hints: [
            r`Check each molecule for an H bonded directly to O, N or F: that allows hydrogen bonding.`,
            r`No such H? Then ask whether the molecule is polar (dipole–dipole) or nonpolar (London only).`,
          ],
          work: [
            r`Ethanol, tert-butanol and ethylene glycol all have O–H groups: hydrogen bonding.`,
            r`Dimethyl ether is polar (bent C–O–C) but has no O–H: dipole–dipole.`,
            r`Propane is a nonpolar hydrocarbon: London dispersion forces only.`,
          ],
          explanation: r`Hydrogen bonding needs an H on O, N or F (L11 s14). **Ethanol, tert-butanol and ethylene glycol** each have –OH, so their dominant interaction is **hydrogen bonding** (ethylene glycol has two –OH per molecule). **Dimethyl ether** has a polar, bent C–O–C unit but all its H are on carbon, so it cannot H-bond with itself: **dipole–dipole**. **Propane** is a nonpolar hydrocarbon: **London dispersion forces**. (All molecules also have London forces; the question asks for the dominant, characteristic one.)`,
          indo: {
            stem: r`Di dalam tabel berikut, tuliskan jenis interaksi antarmolekul utama/dominan yang dimiliki masing-masing senyawa.`,
            labels: ['Etanol', 'Dimetil eter', 'Propana', 'tert-Butanol', 'Etilen glikol'],
            hints: [
              r`Periksa apakah ada H yang terikat langsung pada O, N atau F: itu memungkinkan ikatan hidrogen.`,
              r`Tidak ada? Tanyakan apakah molekulnya polar (dipol–dipol) atau nonpolar (hanya London).`,
            ],
            work: [
              r`Etanol, tert-butanol dan etilen glikol memiliki gugus O–H: ikatan hidrogen.`,
              r`Dimetil eter polar (C–O–C bengkok) tetapi tanpa O–H: dipol–dipol.`,
              r`Propana hidrokarbon nonpolar: hanya gaya dispersi London.`,
            ],
            explanation: r`Ikatan hidrogen memerlukan H pada O, N atau F (L11 s14). **Etanol, tert-butanol dan etilen glikol** memiliki –OH, jadi interaksi dominannya **ikatan hidrogen**. **Dimetil eter** memiliki C–O–C yang polar dan bengkok, tetapi semua H-nya pada karbon, jadi tidak dapat berikatan hidrogen dengan sesamanya: **dipol–dipol**. **Propana** hidrokarbon nonpolar: **gaya dispersi London**.`,
          },
        },
        {
          id: 'u25s1-4b-i', lecture: 'L11', topic: 'Viscosity & solubility', source: 'past', difficulty: 1,
          past: { paper: P, label: '4B(i)', points: 2 },
          kind: 'order',
          stem: r`Rank the solubility in water of ethanol, dimethyl ether and propane, starting from the most soluble.`,
          items: ['ethanol', 'dimethyl ether', 'propane'], answer: [0, 1, 2], ends: ['most soluble', 'least soluble'],
          hints: [
            r`"Like dissolves like": water is polar and forms hydrogen bonds.`,
            r`Which compound can both donate and accept H-bonds with water? Which can only accept? Which can do neither?`,
          ],
          work: [
            r`Ethanol: O–H, donates and accepts H-bonds with water: most soluble (miscible).`,
            r`Dimethyl ether: polar, its O can accept H-bonds from water but it has no O–H: intermediate.`,
            r`Propane: nonpolar, only London forces: least soluble.`,
          ],
          explanation: r`Water is polar and hydrogen-bonded, so solutes that interact with it similarly dissolve best ("like dissolves like", L11 s51). **Ethanol > dimethyl ether > propane.** Ethanol forms H-bonds with water as donor and acceptor; dimethyl ether is polar and its O lone pairs accept H-bonds from water, but it cannot donate; propane is nonpolar and can only offer London forces, which cannot replace water's hydrogen bonds.`,
          indo: {
            stem: r`Urutkan kelarutan senyawa etanol, dimetil eter, dan propana di dalam air, mulai dari yang paling larut.`,
            items: ['etanol', 'dimetil eter', 'propana'],
            ends: ['paling larut', 'paling sukar larut'],
            hints: [
              r`"Like dissolves like": air bersifat polar dan membentuk ikatan hidrogen.`,
              r`Senyawa mana yang bisa menjadi donor dan akseptor ikatan hidrogen dengan air? Mana yang hanya akseptor? Mana yang tidak keduanya?`,
            ],
            work: [
              r`Etanol: O–H, donor dan akseptor ikatan hidrogen dengan air: paling larut.`,
              r`Dimetil eter: polar, O-nya dapat menerima ikatan hidrogen dari air tetapi tanpa O–H: menengah.`,
              r`Propana: nonpolar, hanya gaya London: paling sukar larut.`,
            ],
            explanation: r`Air polar dan berikatan hidrogen, sehingga zat terlarut yang berinteraksi serupa paling mudah larut (L11 s51). **Etanol > dimetil eter > propana.** Etanol membentuk ikatan hidrogen dengan air sebagai donor dan akseptor; dimetil eter polar dan O-nya menerima ikatan hidrogen dari air, tetapi tidak dapat menjadi donor; propana nonpolar dan hanya memiliki gaya London.`,
          },
        },
        {
          id: 'u25s1-4b-ii', lecture: 'L11', topic: 'Viscosity & solubility', source: 'past', difficulty: 1,
          past: { paper: P, label: '4B(ii)', points: 1 },
          kind: 'open',
          stem: r`Explain the reason for your ranking in 4B(i).`,
          answer: r`"Like dissolves like." Water is polar and hydrogen-bonded. Ethanol (O–H) forms hydrogen bonds with water as both donor and acceptor, so it is the most soluble. Dimethyl ether is polar and its O accepts H-bonds from water, but it has no O–H, so it is less soluble. Propane is nonpolar (London forces only) and cannot interact strongly with water, so it is the least soluble.`,
          rubric: [
            'Uses "like dissolves like": water is polar / hydrogen-bonded',
            'Ethanol forms hydrogen bonds with water (donor and acceptor)',
            'Dimethyl ether is polar and only accepts H-bonds (no O–H)',
            'Propane is nonpolar (London forces only), so it is least soluble',
          ],
          hints: [
            r`Compare the strongest interaction each compound can form **with water**.`,
          ],
          work: [
            r`Water: polar, H-bonded.`,
            r`Ethanol H-bonds fully with water; dimethyl ether only accepts H-bonds; propane only has London forces.`,
            r`Stronger solute–water attractions → higher solubility.`,
          ],
          explanation: r`See 4B(i). Solubility in water follows how well a solute can replace the water–water hydrogen bonds it disrupts: ethanol (H-bond donor and acceptor) > dimethyl ether (polar, H-bond acceptor only) > propane (nonpolar, London only). The student key gives the same order, explained by polarity and H-bonding.`,
          indo: {
            stem: r`Jelaskan alasan urutan Anda pada 4B(i).`,
            answer: r`"Like dissolves like." Air polar dan berikatan hidrogen. Etanol (O–H) membentuk ikatan hidrogen dengan air sebagai donor dan akseptor, sehingga paling larut. Dimetil eter polar dan O-nya menerima ikatan hidrogen dari air, tetapi tanpa O–H, sehingga kurang larut. Propana nonpolar (hanya gaya London), sehingga paling sukar larut.`,
            rubric: [
              'Memakai "like dissolves like": air polar / berikatan hidrogen',
              'Etanol membentuk ikatan hidrogen dengan air (donor dan akseptor)',
              'Dimetil eter polar dan hanya akseptor ikatan hidrogen (tanpa O–H)',
              'Propana nonpolar (hanya gaya London), sehingga paling sukar larut',
            ],
            hints: [r`Bandingkan interaksi terkuat yang dapat dibentuk setiap senyawa **dengan air**.`],
            work: [
              r`Air: polar, berikatan hidrogen.`,
              r`Etanol berikatan hidrogen penuh dengan air; dimetil eter hanya akseptor; propana hanya gaya London.`,
              r`Tarikan zat terlarut–air makin kuat → kelarutan makin tinggi.`,
            ],
            explanation: r`Lihat 4B(i). Kelarutan dalam air bergantung pada seberapa baik zat terlarut menggantikan ikatan hidrogen air–air yang terganggu: etanol (donor dan akseptor) > dimetil eter (polar, hanya akseptor) > propana (nonpolar, hanya London).`,
          },
        },
        {
          id: 'u25s1-4c', lecture: 'L11', topic: 'Viscosity & solubility', source: 'past', difficulty: 2,
          past: { paper: P, label: '4C', points: 3 },
          kind: 'short',
          stem: r`Of the **three alcohols** in the figure, match each compound to its viscosity (mPa·s at 25 °C and 1 atm): 1.1, 6.4 and 16.1.`,
          blanks: [
            {
              label: '1.1 mPa·s', type: 'text', accept: ['ethanol', 'etanol'],
              wrong: [{ match: 'propane', msg: 'Propane is not an alcohol (and is a gas at 25 °C). Use only the three –OH compounds.' }, { match: 'propana', msg: 'Propana bukan alkohol (dan berwujud gas pada 25 °C). Gunakan hanya tiga senyawa ber-OH.' }],
            },
            {
              label: '6.4 mPa·s', type: 'text', accept: ['tert-butanol', 'tert butanol', 'tertbutanol', 't-butanol', 't-butyl alcohol', 'tert-butyl alcohol', '2-methyl-2-propanol', '2-methylpropan-2-ol', '2-metil-2-propanol', 'tersier butanol', 'tert-butil alkohol'],
              wrong: [{ match: 'dimethyl ether', msg: 'Dimethyl ether is not an alcohol. Use only the three –OH compounds.' }, { match: 'dimetil eter', msg: 'Dimetil eter bukan alkohol. Gunakan hanya tiga senyawa ber-OH.' }],
            },
            { label: '16.1 mPa·s', type: 'text', accept: ['ethylene glycol', 'etilen glikol', 'etilena glikol', 'ethane-1,2-diol', '1,2-ethanediol', 'ethanediol', 'glycol', 'glikol'] },
          ],
          hints: [
            r`The three alcohols are ethanol, tert-butanol and ethylene glycol. Viscosity rises with stronger intermolecular forces and with molecular size/entanglement (L11 s47–49).`,
            r`Count –OH groups per molecule, then compare molecular size for the two with one –OH.`,
          ],
          work: [
            r`Ethylene glycol has two –OH groups per molecule: the most H-bonds, highest viscosity: 16.1.`,
            r`tert-Butanol and ethanol each have one –OH; tert-butanol is larger and bulkier (more London forces, harder to slide past), so 6.4.`,
            r`Ethanol, the smallest, is 1.1.`,
          ],
          explanation: r`Viscosity increases with the strength of intermolecular forces and with molecular size (L11 s49). The three **alcohols** in the figure are ethanol, tert-butanol and ethylene glycol:
- **16.1 mPa·s: ethylene glycol**, two –OH groups per molecule, so an extensive H-bond network.
- **6.4 mPa·s: tert-butanol**, one –OH but a larger molecule (more electrons, stronger London forces, bulky shape).
- **1.1 mPa·s: ethanol**, one –OH and the smallest molecule.

**Note:** the student answer key gives propane (1.1), dimethyl ether (6.4) and ethylene glycol (16.1). That is wrong: the question asks about the three *alcohols*; propane and dimethyl ether are not alcohols, and propane is a gas at 25 °C and 1 atm (viscosity about 0.008 mPa·s).`,
          indo: {
            stem: r`Dari ketiga senyawa alkohol pada gambar, lengkapi tabel berikut dengan nama senyawa yang bersesuaian dengan masing-masing nilai viskositas (mPa·s pada 25 °C dan 1 atm): 1,1; 6,4; 16,1.`,
            labels: ['1,1 mPa·s', '6,4 mPa·s', '16,1 mPa·s'],
            hints: [
              r`Ketiga alkohol adalah etanol, tert-butanol dan etilen glikol. Viskositas naik dengan gaya antarmolekul yang lebih kuat dan ukuran molekul (L11 s47–49).`,
              r`Hitung gugus –OH per molekul, lalu bandingkan ukuran molekul untuk dua senyawa yang memiliki satu –OH.`,
            ],
            work: [
              r`Etilen glikol memiliki dua –OH per molekul: ikatan hidrogen terbanyak, viskositas tertinggi: 16,1.`,
              r`tert-Butanol dan etanol masing-masing satu –OH; tert-butanol lebih besar dan meruah (gaya London lebih besar), jadi 6,4.`,
              r`Etanol, yang terkecil, 1,1.`,
            ],
            explanation: r`Viskositas naik seiring kekuatan gaya antarmolekul dan ukuran molekul (L11 s49). Tiga **alkohol** pada gambar: etanol, tert-butanol dan etilen glikol:
- **16,1 mPa·s: etilen glikol** (dua –OH, jaringan ikatan hidrogen luas).
- **6,4 mPa·s: tert-butanol** (satu –OH, molekul lebih besar).
- **1,1 mPa·s: etanol** (satu –OH, molekul terkecil).

**Catatan:** kunci jawaban mahasiswa memberi propana (1,1), dimetil eter (6,4) dan etilen glikol (16,1). Itu keliru: soal menanyakan tiga senyawa *alkohol*; propana dan dimetil eter bukan alkohol, dan propana berwujud gas pada 25 °C, 1 atm.`,
          },
        },
        {
          id: 'u25s1-4d', lecture: 'L12', topic: 'Phase diagrams & supercritical fluids', source: 'past', difficulty: 2,
          past: { paper: P, label: '4D', points: 3 },
          kind: 'open',
          stem: r`On the empty axes provided (P in atm vertical, T in °C horizontal), sketch the phase diagram of ethanol using: critical point 240.8 °C, 61.5 atm; triple point −123 °C, 4.3 × 10⁻⁷ atm; normal melting point −114 °C; normal boiling point 78.4 °C.`,
          answer: r`- **Triple point** at $(-123\ ^\circ\text{C},\ 4.3\times10^{-7}\ \text{atm})$, low on the left.
- **Solid–vapour (sublimation) curve**: from low T and P rising to the triple point.
- **Solid–liquid (melting) line**: from the triple point going almost vertically upward, leaning slightly **to the right** (positive slope), passing through $(-114\ ^\circ\text{C},\ 1\ \text{atm})$.
- **Liquid–vapour (vaporisation) curve**: from the triple point rising to the right through $(78.4\ ^\circ\text{C},\ 1\ \text{atm})$ and **ending at the critical point** $(240.8\ ^\circ\text{C},\ 61.5\ \text{atm})$.
- Mark 1 atm, 61.5 atm, 4.3×10⁻⁷ atm and −123, −114, 78.4, 240.8 °C on the axes. The axes are not to scale.`,
          rubric: [
            'Triple point placed at −123 °C, 4.3 × 10⁻⁷ atm, where all three curves meet',
            'Melting line rises steeply from the triple point with positive slope, through −114 °C at 1 atm',
            'Vaporisation curve from the triple point through 78.4 °C at 1 atm, ending at the critical point 240.8 °C, 61.5 atm',
            'Sublimation curve drawn below the triple point',
          ],
          hints: [
            r`Plot the four given points first. The triple point is where all three boundary lines meet.`,
            r`Normal melting and boiling points both lie on the 1 atm line. Which boundaries do they belong to?`,
            r`Is −114 °C to the left or right of −123 °C? That fixes the slope of the melting line.`,
          ],
          work: [
            r`Mark the triple point B (−123 °C, 4.3×10⁻⁷ atm) and the critical point A (240.8 °C, 61.5 atm).`,
            r`Draw the liquid–vapour curve from B to A, passing through (78.4 °C, 1 atm).`,
            r`Draw the solid–liquid line from B upwards, through (−114 °C, 1 atm): it leans right (positive slope, like most substances, unlike water).`,
            r`Draw the solid–vapour curve from the lower left up to B.`,
          ],
          explanation: r`A phase diagram plots $P$ against $T$; boundary lines are two-phase equilibria, and they meet at the triple point (L12 s47–48). For ethanol:
- The **triple point** (−123 °C, 4.3×10⁻⁷ atm) is the meeting point.
- The **normal melting point** (−114 °C, 1 atm) lies on the solid–liquid line. Since −114 °C is higher than −123 °C, the melting line slopes **to the right** (positive slope): solid ethanol is denser than liquid, unlike ice (L12 s49).
- The **normal boiling point** (78.4 °C, 1 atm) lies on the liquid–vapour curve, which ends at the **critical point** (240.8 °C, 61.5 atm).
- The solid–vapour curve lies below the triple point.

The pressure range ($10^{-7}$ to 61.5 atm) means the sketch cannot be to scale; mark the values on the axes.`,
          indo: {
            stem: r`Lengkapi gambar di bawah ini dengan sketsa diagram fasa etanol menggunakan data berikut: Titik kritis pada 240,8 °C pada 61,5 atm; titik tripel pada −123 °C pada 4,3 × 10⁻⁷ atm; titik leleh normal etanol pada −114 °C; dan titik didih normal etanol pada 78,4 °C.`,
            answer: r`- **Titik tripel** pada $(-123\ ^\circ\text{C},\ 4{,}3\times10^{-7}\ \text{atm})$.
- **Kurva padat–gas (sublimasi)**: dari T dan P rendah naik ke titik tripel.
- **Garis padat–cair (leleh)**: dari titik tripel naik hampir vertikal, sedikit miring **ke kanan** (kemiringan positif), melalui $(-114\ ^\circ\text{C},\ 1\ \text{atm})$.
- **Kurva cair–gas (penguapan)**: dari titik tripel naik ke kanan melalui $(78{,}4\ ^\circ\text{C},\ 1\ \text{atm})$ dan **berakhir di titik kritis** $(240{,}8\ ^\circ\text{C},\ 61{,}5\ \text{atm})$.
- Sumbu tidak berskala.`,
            rubric: [
              'Titik tripel pada −123 °C, 4,3 × 10⁻⁷ atm, tempat ketiga kurva bertemu',
              'Garis leleh naik curam dari titik tripel dengan kemiringan positif, melalui −114 °C pada 1 atm',
              'Kurva penguapan dari titik tripel melalui 78,4 °C pada 1 atm, berakhir di titik kritis 240,8 °C, 61,5 atm',
              'Kurva sublimasi digambar di bawah titik tripel',
            ],
            hints: [
              r`Plot keempat titik dahulu. Titik tripel adalah tempat ketiga garis batas bertemu.`,
              r`Titik leleh dan titik didih normal sama-sama pada garis 1 atm. Masing-masing termasuk batas yang mana?`,
              r`Apakah −114 °C di kiri atau kanan −123 °C? Itu menentukan kemiringan garis leleh.`,
            ],
            work: [
              r`Tandai titik tripel B (−123 °C; 4,3×10⁻⁷ atm) dan titik kritis A (240,8 °C; 61,5 atm).`,
              r`Gambar kurva cair–gas dari B ke A, melalui (78,4 °C; 1 atm).`,
              r`Gambar garis padat–cair dari B ke atas melalui (−114 °C; 1 atm): miring ke kanan (kemiringan positif, berbeda dengan air).`,
              r`Gambar kurva padat–gas dari kiri bawah ke B.`,
            ],
            explanation: r`Diagram fasa memplot $P$ terhadap $T$; garis batas adalah kesetimbangan dua fasa yang bertemu di titik tripel (L12 s47–48). Titik leleh normal (−114 °C, 1 atm) berada di garis padat–cair; karena −114 °C lebih tinggi dari −123 °C, garis ini miring **ke kanan** (padatan etanol lebih rapat daripada cairannya, berbeda dengan es). Titik didih normal (78,4 °C, 1 atm) berada di kurva cair–gas yang berakhir di titik kritis (240,8 °C, 61,5 atm). Kurva sublimasi berada di bawah titik tripel. Diagram tidak berskala.`,
          },
        },
        {
          id: 'u25s1-4d-i', lecture: 'L12', topic: 'Phase diagrams & supercritical fluids', source: 'past', difficulty: 1,
          past: { paper: P, label: '4D(i)', points: 2 },
          kind: 'open',
          stem: r`Write directly on your phase diagram: the phases of ethanol (solid, liquid, gas, supercritical fluid), and the critical point (label it A) and the triple point (label it B).`,
          answer: r`- **Solid**: the region on the left (low T, high P), left of the melting line.
- **Liquid**: the region between the melting line and the liquid–vapour curve, above the curve.
- **Gas**: the region at low P / high T, below the sublimation and vaporisation curves.
- **Supercritical fluid**: the region where both $T > 240.8\ ^\circ\text{C}$ and $P > 61.5$ atm (upper right of A).
- **A** at the end of the liquid–vapour curve (240.8 °C, 61.5 atm); **B** where the three curves meet (−123 °C, 4.3×10⁻⁷ atm).`,
          rubric: [
            'Solid region on the left/upper left, liquid in the middle above the vaporisation curve, gas at the bottom/right',
            'Supercritical fluid region above 240.8 °C and above 61.5 atm',
            'A at the end of the liquid–vapour curve (critical point)',
            'B where all three curves meet (triple point)',
          ],
          hints: [
            r`High pressure and low temperature favour the most compact phase (L12 s48).`,
            r`The supercritical region needs both T above $T_c$ and P above $P_c$.`,
          ],
          work: [
            r`Low T, high P (left): solid. Middle, above the vaporisation curve: liquid. Low P, high T: gas.`,
            r`Beyond the critical point in both T and P: supercritical fluid.`,
            r`A = end of the liquid–vapour curve; B = meeting point of the three curves.`,
          ],
          explanation: r`Raising P at constant T favours the more compact phase and raising T at constant P favours the gas (L12 s48). So: solid at the left (low T), liquid in the middle above the liquid–vapour curve, gas at low P / high T. The **critical point A** (240.8 °C, 61.5 atm) ends the liquid–vapour curve; beyond it, with $T > T_c$ **and** $P > P_c$, is the **supercritical fluid** (L12 s52). The **triple point B** (−123 °C, 4.3×10⁻⁷ atm) is where solid, liquid and gas coexist.`,
          indo: {
            stem: r`Tuliskan langsung pada diagram fasa di atas: wujud etanol (padat, cair, gas, fluida superkritis); titik kritis (beri lambang A) dan titik tripel etanol (beri lambang B).`,
            answer: r`- **Padat**: daerah kiri (T rendah, P tinggi), di kiri garis leleh.
- **Cair**: daerah antara garis leleh dan kurva cair–gas, di atas kurva.
- **Gas**: daerah P rendah / T tinggi, di bawah kurva sublimasi dan penguapan.
- **Fluida superkritis**: daerah dengan $T > 240{,}8\ ^\circ\text{C}$ dan $P > 61{,}5$ atm.
- **A** di ujung kurva cair–gas; **B** tempat ketiga kurva bertemu.`,
            rubric: [
              'Daerah padat di kiri, cair di tengah di atas kurva penguapan, gas di bawah/kanan',
              'Daerah fluida superkritis di atas 240,8 °C dan di atas 61,5 atm',
              'A di ujung kurva cair–gas (titik kritis)',
              'B tempat ketiga kurva bertemu (titik tripel)',
            ],
            hints: [
              r`Tekanan tinggi dan suhu rendah mendukung fasa paling rapat (L12 s48).`,
              r`Daerah superkritis memerlukan T di atas $T_c$ dan P di atas $P_c$.`,
            ],
            work: [
              r`T rendah, P tinggi (kiri): padat. Tengah, di atas kurva penguapan: cair. P rendah, T tinggi: gas.`,
              r`Melewati titik kritis dalam T dan P: fluida superkritis.`,
              r`A = ujung kurva cair–gas; B = titik pertemuan tiga kurva.`,
            ],
            explanation: r`Menaikkan P pada T tetap mendukung fasa yang lebih rapat, menaikkan T pada P tetap mendukung gas (L12 s48). Jadi padat di kiri, cair di tengah, gas pada P rendah / T tinggi. **Titik kritis A** (240,8 °C; 61,5 atm) mengakhiri kurva cair–gas; di atasnya ($T > T_c$ **dan** $P > P_c$) adalah **fluida superkritis** (L12 s52). **Titik tripel B** (−123 °C; 4,3×10⁻⁷ atm) adalah tempat padat, cair dan gas berada bersama.`,
          },
        },
        {
          id: 'u25s1-4d-ii', lecture: 'L12', topic: 'Phase diagrams & supercritical fluids', source: 'past', difficulty: 2,
          past: { paper: P, label: '4D(ii)', points: 2 },
          kind: 'mcq',
          stem: r`Ethanol at −150 °C and 20 atm is heated to 250 °C at constant pressure. Which sequence lists all the phase changes that occur?`,
          options: [
            r`solid → liquid (melting), then liquid → gas (vaporisation)`,
            r`solid → liquid → gas → supercritical fluid`,
            r`solid → gas (sublimation) only`,
            r`solid → liquid → supercritical fluid (no boiling)`,
          ],
          answer: [0],
          hints: [
            r`Draw a horizontal line at 20 atm on your diagram, from −150 °C to 250 °C.`,
            r`Compare 20 atm with the triple-point pressure and with the critical pressure (61.5 atm).`,
          ],
          work: [
            r`At −150 °C (below the triple-point temperature) and 20 atm, ethanol is solid.`,
            r`20 atm is above the triple point, so heating first crosses the melting line (near −114 °C): solid → liquid.`,
            r`20 atm < 61.5 atm, so the line then crosses the liquid–vapour curve (roughly 180 °C): liquid → gas.`,
            r`At 250 °C, T > T_c but P < P_c: still gas, not supercritical.`,
          ],
          explanation: r`Follow the horizontal line $P = 20$ atm. It starts in the solid region and, being above the triple-point pressure, first crosses the solid–liquid line: **melting**. Because 20 atm is below the critical pressure (61.5 atm), it then crosses the liquid–vapour curve: **vaporisation** (boiling; Clausius–Clapeyron with the data in (iii) puts this near 180 °C). At 250 °C the temperature exceeds $T_c$ but the pressure is below $P_c$, so the sample is a gas, not a supercritical fluid, which needs both $T > T_c$ and $P > P_c$. The student key agrees: solid → liquid → gas.`,
          indo: {
            stem: r`Tuliskan semua perubahan fase yang terjadi ketika etanol pada −150 °C dan tekanan 20 atm dinaikkan suhunya hingga 250 °C pada tekanan tetap.`,
            options: [
              r`padat → cair (meleleh), lalu cair → gas (menguap)`,
              r`padat → cair → gas → fluida superkritis`,
              r`padat → gas (menyublim) saja`,
              r`padat → cair → fluida superkritis (tanpa mendidih)`,
            ],
            hints: [
              r`Gambar garis horizontal pada 20 atm di diagram Anda, dari −150 °C ke 250 °C.`,
              r`Bandingkan 20 atm dengan tekanan titik tripel dan tekanan kritis (61,5 atm).`,
            ],
            work: [
              r`Pada −150 °C (di bawah suhu titik tripel) dan 20 atm, etanol padat.`,
              r`20 atm di atas titik tripel, jadi pemanasan memotong garis leleh dahulu (sekitar −114 °C): padat → cair.`,
              r`20 atm < 61,5 atm, jadi garis lalu memotong kurva cair–gas (sekitar 180 °C): cair → gas.`,
              r`Pada 250 °C, T > T_c tetapi P < P_c: tetap gas, bukan superkritis.`,
            ],
            explanation: r`Ikuti garis horizontal $P = 20$ atm. Garis dimulai di daerah padat dan, karena di atas tekanan titik tripel, memotong garis padat–cair: **meleleh**. Karena 20 atm di bawah tekanan kritis (61,5 atm), garis kemudian memotong kurva cair–gas: **menguap** (sekitar 180 °C). Pada 250 °C suhu melebihi $T_c$ tetapi tekanan di bawah $P_c$, sehingga sampel berupa gas, bukan fluida superkritis.`,
          },
        },
        {
          id: 'u25s1-4d-iii', lecture: 'L12', topic: 'Vapor pressure of solids & boiling point', source: 'past', difficulty: 2,
          past: { paper: P, label: '4D(iii)', points: 4 },
          kind: 'numeric', answer: 26.2, unit: '°C', tol: { abs: 0.6 },
          steps: [
            { prompt: r`$T_1$ (normal boiling point) in K`, answer: 351.55, unit: 'K', tol: { abs: 0.5 } },
            { prompt: r`$1/T_2$ in K$^{-1}$`, answer: 3.3405e-3, unit: 'K⁻¹', tol: { rel: 0.002 } },
            { prompt: r`$T_2$ in K`, answer: 299.4, unit: 'K', tol: { abs: 0.6 } },
          ],
          stem: r`Using the normal boiling point of ethanol and its standard enthalpy of vaporisation, $\Delta H^\circ_v = 38.6$ kJ/mol, find the boiling point of ethanol at 0.1 atm (in °C). Assume $\Delta H_v$ does not depend on temperature.`,
          hints: [
            r`The normal boiling point is where the vapour pressure is 1 atm (L12 s38): that is your $(P_1, T_1)$.`,
            r`At the new boiling point the vapour pressure equals 0.1 atm. Use the Clausius–Clapeyron equation on the paper with $T$ in kelvin and $\Delta H$ in J/mol.`,
            r`Solve for $1/T_2$: $\dfrac1{T_2} = \dfrac1{T_1} - \dfrac{R}{\Delta H_v}\ln\dfrac{P_2}{P_1}$.`,
          ],
          work: [
            r`$P_1 = 1$ atm, $T_1 = 78.4 + 273.15 = 351.55$ K; $P_2 = 0.1$ atm.`,
            r`$\ln(0.1/1) = -2.3026 = \dfrac{38600}{8.314}\left(\dfrac1{351.55} - \dfrac1{T_2}\right)$.`,
            r`$\dfrac1{351.55} - \dfrac1{T_2} = -2.3026 \times \dfrac{8.314}{38600} = -4.960\times10^{-4}$.`,
            r`$\dfrac1{T_2} = 2.8446\times10^{-3} + 4.960\times10^{-4} = 3.3405\times10^{-3}\ \text{K}^{-1}$, so $T_2 = 299.4$ K.`,
            r`$T_2 = 299.4 - 273.15 \approx 26.2\ ^\circ\text{C}$.`,
          ],
          explanation: r`A liquid boils when its vapour pressure equals the external pressure (L12 s38). The normal boiling point gives $P_1 = 1$ atm at $T_1 = 351.55$ K. At $P_2 = 0.1$ atm:
$$\ln\frac{0.1}{1} = \frac{38600}{8.314}\left(\frac{1}{351.55} - \frac{1}{T_2}\right)$$
$$\frac1{T_2} = \frac1{351.55} + \frac{2.3026 \times 8.314}{38600} = 2.8446\times10^{-3} + 4.960\times10^{-4} = 3.3405\times10^{-3}\ \text{K}^{-1}$$
$T_2 = 299.4$ K $=$ **26.2 °C**. Lower external pressure means a lower boiling point. (With 273 instead of 273.15 the answer is 26.24 °C, as in the student key.)`,
          indo: {
            stem: r`Berdasarkan titik didih normal etanol dan entalpi penguapan standar etanol, $\Delta H^\circ_v = 38{,}6$ kJ·mol⁻¹, tentukan titik didih etanol pada tekanan 0,1 atm (dalam satuan °C). Asumsi nilai entalpi penguapan tidak bergantung pada suhu.`,
            hints: [
              r`Titik didih normal adalah suhu saat tekanan uap 1 atm (L12 s38): itulah $(P_1, T_1)$.`,
              r`Pada titik didih baru, tekanan uap sama dengan 0,1 atm. Gunakan persamaan Clausius–Clapeyron dengan $T$ dalam kelvin dan $\Delta H$ dalam J/mol.`,
              r`Selesaikan untuk $1/T_2$: $\dfrac1{T_2} = \dfrac1{T_1} - \dfrac{R}{\Delta H_v}\ln\dfrac{P_2}{P_1}$.`,
            ],
            work: [
              r`$P_1 = 1$ atm, $T_1 = 78{,}4 + 273{,}15 = 351{,}55$ K; $P_2 = 0{,}1$ atm.`,
              r`$\ln(0{,}1) = -2{,}3026 = \dfrac{38600}{8{,}314}\left(\dfrac1{351{,}55} - \dfrac1{T_2}\right)$.`,
              r`$\dfrac1{351{,}55} - \dfrac1{T_2} = -4{,}960\times10^{-4}$.`,
              r`$\dfrac1{T_2} = 3{,}3405\times10^{-3}\ \text{K}^{-1}$, jadi $T_2 = 299{,}4$ K.`,
              r`$T_2 \approx 26{,}2\ ^\circ\text{C}$.`,
            ],
            explanation: r`Cairan mendidih bila tekanan uapnya sama dengan tekanan luar (L12 s38). Titik didih normal memberi $P_1 = 1$ atm pada $T_1 = 351{,}55$ K. Pada $P_2 = 0{,}1$ atm:
$$\frac1{T_2} = \frac1{351{,}55} + \frac{2{,}3026 \times 8{,}314}{38600} = 3{,}3405\times10^{-3}\ \text{K}^{-1}$$
$T_2 = 299{,}4$ K $=$ **26,2 °C**. Tekanan luar lebih rendah berarti titik didih lebih rendah.`,
          },
        },
        {
          id: 'u25s1-4e', lecture: 'L11', topic: 'Viscosity & solubility', source: 'past', difficulty: 2,
          past: { paper: P, label: '4E', points: 2 },
          kind: 'open',
          stem: r`Petrol (2,2,4-trimethylpentane) blended with ethanol separates into two phases if it is contaminated with water. Explain this using solubility principles. (The figure shows 2,2,4-trimethylpentane: a branched C₈H₁₈ hydrocarbon, (CH₃)₃C–CH₂–CH(CH₃)₂.)`,
          answer: r`2,2,4-Trimethylpentane is a nonpolar hydrocarbon (London forces only). Ethanol mixes with it through its ethyl part (London forces), but ethanol's –OH makes it far more attracted to water: ethanol and water form strong hydrogen bonds with each other ("like dissolves like"). When water gets in, ethanol leaves the petrol and dissolves in the water, and the polar, H-bonded water–ethanol layer cannot mix with the nonpolar hydrocarbon. Two layers form: a nonpolar petrol layer on top and a denser water–ethanol layer below.`,
          rubric: [
            '2,2,4-trimethylpentane is nonpolar (London forces only)',
            'Water and ethanol are polar and hydrogen-bond strongly with each other',
            'Ethanol is drawn out of the petrol into the water ("like dissolves like")',
            'The polar water–ethanol phase is immiscible with the nonpolar hydrocarbon, so two phases form',
          ],
          hints: [
            r`Classify each of the three components: polar or nonpolar, which IMFs?`,
            r`Ethanol can interact with both. With which partner are its interactions strongest?`,
          ],
          work: [
            r`Isooctane: nonpolar, London forces only.`,
            r`Ethanol: small nonpolar part + –OH; water: strongly polar, H-bonding.`,
            r`Ethanol–water hydrogen bonds are much stronger than ethanol–isooctane London forces, so ethanol moves into the water.`,
            r`The polar aqueous–ethanol phase and the nonpolar hydrocarbon do not mix: two layers.`,
          ],
          explanation: r`Solubility follows "like dissolves like" (L11 s51). 2,2,4-trimethylpentane is a symmetric, nonpolar hydrocarbon held together only by London forces. Ethanol dissolves in it because ethanol also has a nonpolar ethyl group. Water, however, is strongly polar, and ethanol's –OH forms strong hydrogen bonds with water, much stronger than its London interactions with the hydrocarbon. When water is present, ethanol is extracted into the water, and the resulting polar, H-bonded water–ethanol mixture cannot mix with the nonpolar petrol, so the fuel separates into two phases.`,
          indo: {
            stem: r`Bahan bakar bensin (2,2,4-trimetil pentana) yang ditambahkan etanol akan mengalami pemisahan menjadi dua fase jika terkontaminasi air. Jelaskan fenomena tersebut berdasarkan prinsip kelarutan.`,
            answer: r`2,2,4-Trimetil pentana adalah hidrokarbon nonpolar (hanya gaya London). Etanol bercampur dengannya melalui bagian etilnya, tetapi gugus –OH membuat etanol jauh lebih tertarik ke air: etanol dan air membentuk ikatan hidrogen kuat ("like dissolves like"). Ketika ada air, etanol berpindah dari bensin ke air, dan lapisan air–etanol yang polar tidak dapat bercampur dengan hidrokarbon nonpolar. Terbentuk dua lapisan.`,
            rubric: [
              '2,2,4-trimetil pentana nonpolar (hanya gaya London)',
              'Air dan etanol polar dan saling membentuk ikatan hidrogen kuat',
              'Etanol tertarik keluar dari bensin ke air ("like dissolves like")',
              'Fasa air–etanol yang polar tidak bercampur dengan hidrokarbon nonpolar, sehingga terbentuk dua fasa',
            ],
            hints: [
              r`Klasifikasikan ketiga komponen: polar atau nonpolar, gaya antarmolekul apa?`,
              r`Etanol dapat berinteraksi dengan keduanya. Dengan pasangan mana interaksinya paling kuat?`,
            ],
            work: [
              r`Isooktana: nonpolar, hanya gaya London.`,
              r`Etanol: bagian nonpolar kecil + –OH; air: sangat polar, berikatan hidrogen.`,
              r`Ikatan hidrogen etanol–air jauh lebih kuat daripada gaya London etanol–isooktana, jadi etanol pindah ke air.`,
              r`Fasa air–etanol yang polar dan hidrokarbon nonpolar tidak bercampur: dua lapisan.`,
            ],
            explanation: r`Kelarutan mengikuti "like dissolves like" (L11 s51). 2,2,4-trimetil pentana hidrokarbon nonpolar dengan gaya London saja. Etanol larut di dalamnya karena memiliki gugus etil nonpolar. Namun air sangat polar, dan –OH etanol membentuk ikatan hidrogen kuat dengan air, jauh lebih kuat daripada interaksi London dengan hidrokarbon. Bila ada air, etanol terekstraksi ke air, dan campuran air–etanol yang polar tidak bercampur dengan bensin nonpolar, sehingga terbentuk dua fasa.`,
          },
        },
      ],
    },

    /* ======================= SOAL 5 ======================= */
    {
      n: 5, points: 17,
      intro: r`A metal sample was extracted from rock, and a series of analyses was carried out to identify it. The metal has a **cubic crystal structure with coordination number 8**. First-order X-ray diffraction with wavelength 0.15406 nm gives a peak at $2\theta = 64.60^\circ$. The metal's atomic radius is 124.9 pm. The figure for (B) shows three unit cells: **A** has atoms at the corners and the face centres (8 + 6), **B** at the corners and the body centre (8 + 1), **C** at the corners only; next to them are tick boxes "simple cubic", "body-centred cubic" and "face-centred cubic".`,
      introId: r`Ekstrak batuan menghasilkan suatu cuplikan logam. Serangkaian analisis dilakukan untuk mengetahui identitas padatan logam tersebut. Berdasarkan data yang diperoleh, logam tersebut memiliki struktur kristal kubus dengan bilangan koordinasi 8. Pengukuran difraksi sinar-X orde pertama menggunakan panjang gelombang 0,15406 nm menghasilkan puncak pada sudut 2θ sebesar 64,60°. Diketahui jari-jari logam tersebut adalah 124,9 pm. (Gambar untuk (B): sel **A** atom di sudut dan pusat muka, **B** di sudut dan pusat badan, **C** hanya di sudut; serta kotak centang "Kubus sederhana", "Kubus berpusat badan", "Kubus berpusat muka".)`,
      parts: [
        {
          id: 'u25s1-5a', lecture: 'L12', topic: 'X-ray diffraction & Bragg equation', source: 'past', difficulty: 1,
          past: { paper: P, label: '5A', points: 3 },
          kind: 'numeric', answer: 144.2, unit: 'pm', tol: { rel: 0.005 },
          steps: [
            { prompt: r`$\theta$ in degrees`, answer: 32.30, unit: '°', tol: { abs: 0.01 } },
            { prompt: r`$\sin\theta$`, answer: 0.5344, tol: { rel: 0.002 } },
          ],
          stem: r`Calculate the interplanar spacing $d$ in pm.`,
          hints: [
            r`The instrument reports $2\theta$; Bragg's law uses $\theta$.`,
            r`$n\lambda = 2d\sin\theta$ with $n = 1$; convert $\lambda$ to pm first ($1\ \text{nm} = 1000\ \text{pm}$). Calculator in degree mode.`,
          ],
          work: [
            r`$\theta = 64.60^\circ / 2 = 32.30^\circ$; $\sin 32.30^\circ = 0.5344$.`,
            r`$\lambda = 0.15406\ \text{nm} = 154.06\ \text{pm}$, $n = 1$.`,
            r`$d = \dfrac{n\lambda}{2\sin\theta} = \dfrac{154.06}{2 \times 0.5344} = 144.2\ \text{pm}$.`,
          ],
          explanation: r`Bragg's law (L12 s21–23): $n\lambda = 2d\sin\theta$. The peak is at $2\theta = 64.60^\circ$, so $\theta = 32.30^\circ$ and $\sin\theta = 0.5344$. With $n = 1$ and $\lambda = 154.06$ pm:
$$d = \frac{154.06}{2(0.5344)} = \mathbf{144.2\ pm}$$
(Use degree mode; the slide example on L12 s23 was computed in radians by mistake.)`,
          indo: {
            stem: r`Hitung jarak antar bidang ($d$) dalam pm.`,
            hints: [
              r`Alat melaporkan $2\theta$; hukum Bragg memakai $\theta$.`,
              r`$n\lambda = 2d\sin\theta$ dengan $n = 1$; ubah $\lambda$ ke pm dahulu ($1\ \text{nm} = 1000\ \text{pm}$). Kalkulator dalam mode derajat.`,
            ],
            work: [
              r`$\theta = 64{,}60^\circ / 2 = 32{,}30^\circ$; $\sin 32{,}30^\circ = 0{,}5344$.`,
              r`$\lambda = 0{,}15406\ \text{nm} = 154{,}06\ \text{pm}$, $n = 1$.`,
              r`$d = \dfrac{154{,}06}{2 \times 0{,}5344} = 144{,}2\ \text{pm}$.`,
            ],
            explanation: r`Hukum Bragg (L12 s21–23): $n\lambda = 2d\sin\theta$. Puncak pada $2\theta = 64{,}60^\circ$, jadi $\theta = 32{,}30^\circ$ dan $\sin\theta = 0{,}5344$. Dengan $n = 1$ dan $\lambda = 154{,}06$ pm: $d = 154{,}06 / (2 \times 0{,}5344) = \mathbf{144{,}2\ pm}$.`,
          },
        },
        {
          id: 'u25s1-5b', lecture: 'L12', topic: 'Cubic unit cells', source: 'past', difficulty: 1,
          past: { paper: P, label: '5B', points: 4 },
          kind: 'short',
          stem: r`Circle the unit cell in the figure (A, B or C) that matches the information in this problem, and tick the correct name for it.`,
          blanks: [
            { label: 'Unit cell (A, B or C)', type: 'text', accept: ['B', 'cell B', 'figure B', 'gambar B', 'sel B'], wrong: [{ match: 'A', msg: 'Cell A is face-centred cubic: coordination number 12, not 8.' }, { match: 'C', msg: 'Cell C is simple cubic: coordination number 6, not 8.' }] },
            { label: 'Name', type: 'text', accept: ['body-centred cubic', 'body-centered cubic', 'body centred cubic', 'body centered cubic', 'bcc', 'kubus berpusat badan', 'kubus pusat badan'], wrong: [{ match: 'face-centred cubic', msg: 'Face-centred cubic has coordination number 12.' }, { match: 'simple cubic', msg: 'Simple cubic has coordination number 6.' }] },
          ],
          hints: [
            r`Coordination number = number of nearest neighbours of each atom.`,
            r`Simple cubic: 6; body-centred cubic: 8; face-centred cubic: 12.`,
          ],
          work: [
            r`The body-centre atom of a bcc cell touches the 8 corner atoms: CN = 8.`,
            r`Cell B has atoms at the corners and the body centre: body-centred cubic.`,
          ],
          explanation: r`The coordination numbers of the cubic cells are simple cubic 6, body-centred cubic 8, face-centred cubic 12 (L12 s8–9). CN = 8 means **body-centred cubic**, which is **cell B** (corner atoms plus one atom in the body centre). Cell A (corners + face centres) is fcc and cell C (corners only) is simple cubic.`,
          indo: {
            stem: r`Lingkari salah satu tipe sel satuan dari gambar yang disediakan di bawah sesuai dengan informasi pada soal ini dan pilih (centang) nama yang tepat untuk sel satuan yang anda pilih.`,
            labels: ['Sel satuan (A, B atau C)', 'Nama'],
            hints: [
              r`Bilangan koordinasi = jumlah tetangga terdekat setiap atom.`,
              r`Kubus sederhana: 6; kubus berpusat badan: 8; kubus berpusat muka: 12.`,
            ],
            work: [
              r`Atom pusat badan sel bcc menyentuh 8 atom sudut: BK = 8.`,
              r`Sel B memiliki atom di sudut dan pusat badan: kubus berpusat badan.`,
            ],
            explanation: r`Bilangan koordinasi sel kubus: sederhana 6, berpusat badan 8, berpusat muka 12 (L12 s8–9). BK = 8 berarti **kubus berpusat badan**, yaitu **sel B**. Sel A (sudut + pusat muka) adalah fcc dan sel C (hanya sudut) kubus sederhana.`,
          },
        },
        {
          id: 'u25s1-5c', lecture: 'L12', topic: 'Atomic radius & density from unit cells', source: 'past', difficulty: 2,
          past: { paper: P, label: '5C', points: 3 },
          kind: 'numeric', answer: 288.4, unit: 'pm', tol: { rel: 0.005 },
          steps: [{ prompt: r`Body diagonal $4r$ in pm`, answer: 499.6, unit: 'pm', tol: { rel: 0.002 } }],
          stem: r`Calculate the edge length of the unit cell (in pm).`,
          hints: [
            r`In a bcc cell, along which line do the atoms touch?`,
            r`The body diagonal of a cube of edge $a$ is $a\sqrt3$, and it spans $4r$ (corner radius + centre diameter + corner radius).`,
          ],
          work: [
            r`In bcc, atoms touch along the body diagonal: $4r = a\sqrt3$.`,
            r`$4r = 4 \times 124.9 = 499.6$ pm.`,
            r`$a = 499.6 / \sqrt3 = 288.4$ pm.`,
          ],
          explanation: r`In a body-centred cubic cell the corner atoms do not touch each other; the centre atom touches the corner atoms along the body diagonal. The diagonal length is $a\sqrt3$ and holds $r + 2r + r = 4r$:
$$a = \frac{4r}{\sqrt3} = \frac{4(124.9)}{1.732} = \mathbf{288.4\ pm}$$`,
          indo: {
            stem: r`Hitung panjang rusuk sel satuan (dalam pm).`,
            hints: [
              r`Pada sel bcc, atom-atom bersentuhan sepanjang garis apa?`,
              r`Diagonal ruang kubus berusuk $a$ adalah $a\sqrt3$, dan panjangnya $4r$.`,
            ],
            work: [
              r`Pada bcc, atom bersentuhan sepanjang diagonal ruang: $4r = a\sqrt3$.`,
              r`$4r = 4 \times 124{,}9 = 499{,}6$ pm.`,
              r`$a = 499{,}6 / \sqrt3 = 288{,}4$ pm.`,
            ],
            explanation: r`Pada sel kubus berpusat badan, atom pusat menyentuh atom sudut sepanjang diagonal ruang, yang panjangnya $a\sqrt3 = 4r$. Jadi $a = 4(124{,}9)/1{,}732 = \mathbf{288{,}4\ pm}$.`,
          },
        },
        {
          id: 'u25s1-5d', lecture: 'L12', topic: 'Atomic radius & density from unit cells', source: 'past', difficulty: 2,
          past: { paper: P, label: '5D', points: 3 },
          kind: 'numeric', answer: 68.0, unit: '%', tol: { abs: 0.3 },
          steps: [
            { prompt: r`Atoms per unit cell`, answer: 2, tol: { abs: 0 } },
            { prompt: r`Volume of atoms in the cell, in $10^{6}$ pm³`, answer: 16.32, unit: '× 10⁶ pm³', tol: { rel: 0.01 } },
            { prompt: r`Cell volume $a^3$, in $10^{6}$ pm³`, answer: 24.00, unit: '× 10⁶ pm³', tol: { rel: 0.01 } },
          ],
          stem: r`Find the percentage of the cell volume occupied by atoms (% packing efficiency).`,
          hints: [
            r`Count the atoms per bcc cell: corners count $\tfrac18$ each, the body centre counts 1.`,
            r`Packing efficiency $= \dfrac{N \times \tfrac43\pi r^3}{a^3} \times 100\%$.`,
          ],
          work: [
            r`Atoms per cell: $8 \times \tfrac18 + 1 = 2$.`,
            r`Volume of atoms: $2 \times \tfrac43\pi(124.9)^3 = 2 \times 8.162\times10^{6} = 1.632\times10^{7}\ \text{pm}^3$.`,
            r`Cell volume: $a^3 = (288.4)^3 = 2.400\times10^{7}\ \text{pm}^3$.`,
            r`Packing $= 1.632/2.400 \times 100\% = 68.0\%$.`,
          ],
          explanation: r`(Beyond the slides: the slides do not compute packing efficiency, but it uses only $V = \tfrac43\pi r^3$ from the paper and atom counting, L12 s14.) A bcc cell holds $8\times\tfrac18 + 1 = 2$ atoms.
$$\%\ \text{packing} = \frac{2 \times \tfrac43\pi(124.9)^3}{(288.4)^3}\times100\% = \frac{1.632\times10^{7}}{2.400\times10^{7}}\times100\% = \mathbf{68.0\%}$$
This is the general bcc result $\pi\sqrt3/8 = 0.680$, independent of $r$.`,
          indo: {
            stem: r`Tentukan persentase volume yang terisi oleh atom (% packing efficiency).`,
            hints: [
              r`Hitung atom per sel bcc: sudut masing-masing $\tfrac18$, pusat badan 1.`,
              r`Efisiensi kemasan $= \dfrac{N \times \tfrac43\pi r^3}{a^3} \times 100\%$.`,
            ],
            work: [
              r`Atom per sel: $8 \times \tfrac18 + 1 = 2$.`,
              r`Volume atom: $2 \times \tfrac43\pi(124{,}9)^3 = 1{,}632\times10^{7}\ \text{pm}^3$.`,
              r`Volume sel: $a^3 = (288{,}4)^3 = 2{,}400\times10^{7}\ \text{pm}^3$.`,
              r`Kemasan $= 1{,}632/2{,}400 \times 100\% = 68{,}0\%$.`,
            ],
            explanation: r`(Di luar slide: efisiensi kemasan tidak dihitung di slide, tetapi hanya memakai $V = \tfrac43\pi r^3$ dan penghitungan atom, L12 s14.) Sel bcc berisi 2 atom. $\% = 2 \times \tfrac43\pi(124{,}9)^3 / (288{,}4)^3 \times 100\% = \mathbf{68{,}0\%}$, sama dengan hasil umum bcc $\pi\sqrt3/8 = 0{,}680$.`,
          },
        },
        {
          id: 'u25s1-5e-i', lecture: 'L12', topic: 'Atomic radius & density from unit cells', source: 'past', difficulty: 2,
          past: { paper: P, label: '5E(i)', points: 3 },
          kind: 'numeric', answer: 51.95, unit: 'g/mol', tol: { rel: 0.01 },
          steps: [
            { prompt: r`Cell volume $a^3$ in cm³ (×10⁻²³)`, answer: 2.400, unit: '× 10⁻²³ cm³', tol: { rel: 0.01 } },
            { prompt: r`Mass of one unit cell in g (×10⁻²²)`, answer: 1.7255, unit: '× 10⁻²² g', tol: { rel: 0.01 } },
          ],
          stem: r`The density of the crystalline solid is 7.19 g/cm³. Find the molar mass of the metal ($N_A = 6.022\times10^{23}$).`,
          hints: [
            r`Density = mass of one unit cell / volume of one unit cell.`,
            r`Mass of the cell $= \dfrac{2 \times M}{N_A}$ (2 atoms per bcc cell). Convert $a$ to cm: $1\ \text{pm} = 10^{-10}\ \text{cm}$.`,
          ],
          work: [
            r`$a = 288.4\ \text{pm} = 2.884\times10^{-8}$ cm, so $a^3 = 2.400\times10^{-23}\ \text{cm}^3$.`,
            r`Cell mass $= \rho a^3 = 7.19 \times 2.400\times10^{-23} = 1.7255\times10^{-22}$ g.`,
            r`$M = \dfrac{\rho a^3 N_A}{2} = \dfrac{1.7255\times10^{-22} \times 6.022\times10^{23}}{2} = 51.95$ g/mol.`,
          ],
          explanation: r`$$\rho = \frac{2M/N_A}{a^3}\ \Rightarrow\ M = \frac{\rho\, a^3 N_A}{2}$$
With $a = 2.884\times10^{-8}$ cm, $a^3 = 2.400\times10^{-23}$ cm³:
$$M = \frac{7.19 \times 2.400\times10^{-23} \times 6.022\times10^{23}}{2} = \mathbf{52.0\ g/mol}$$
(L12 s24–26: density from unit-cell data.)`,
          indo: {
            stem: r`Diketahui massa jenis padatan kristal tersebut adalah 7,19 g/cm³, tentukan massa molar logam tersebut. (diketahui $N_A = 6{,}022\times10^{23}$)`,
            hints: [
              r`Massa jenis = massa satu sel satuan / volume satu sel satuan.`,
              r`Massa sel $= \dfrac{2 \times M}{N_A}$ (2 atom per sel bcc). Ubah $a$ ke cm: $1\ \text{pm} = 10^{-10}\ \text{cm}$.`,
            ],
            work: [
              r`$a = 288{,}4\ \text{pm} = 2{,}884\times10^{-8}$ cm, jadi $a^3 = 2{,}400\times10^{-23}\ \text{cm}^3$.`,
              r`Massa sel $= \rho a^3 = 7{,}19 \times 2{,}400\times10^{-23} = 1{,}7255\times10^{-22}$ g.`,
              r`$M = \dfrac{\rho a^3 N_A}{2} = 51{,}95$ g/mol.`,
            ],
            explanation: r`$M = \rho a^3 N_A / 2 = 7{,}19 \times 2{,}400\times10^{-23} \times 6{,}022\times10^{23} / 2 = \mathbf{52{,}0\ g/mol}$ (L12 s24–26).`,
          },
        },
        {
          id: 'u25s1-5e-ii', lecture: 'L12', topic: 'Atomic radius & density from unit cells', source: 'past', difficulty: 1,
          past: { paper: P, label: '5E(ii)', points: 1 },
          kind: 'short',
          stem: r`Give the symbol of the element.`,
          blanks: [{ label: 'Element', type: 'text', accept: ['Cr', 'chromium', 'kromium', 'krom'], wrong: [{ match: 'Mn', msg: 'Mn is 54.94 g/mol. Which element in the table is closest to 52.0?' }, { match: 'V', msg: 'V is 50.94 g/mol. Which element in the table is closest to 52.0?' }] }],
          hints: [r`Look for the atomic mass closest to your molar mass in the periodic table on the paper.`],
          work: [r`$M \approx 52.0$ g/mol matches Cr (52.00), a bcc metal.`],
          explanation: r`The molar mass 52.0 g/mol matches **chromium, Cr** (52.00 g/mol), which indeed crystallises in a bcc lattice with $r \approx 125$ pm.`,
          indo: {
            stem: r`Tentukan simbol unsurnya.`,
            labels: ['Unsur'],
            hints: [r`Cari massa atom yang paling dekat dengan massa molar Anda pada tabel periodik.`],
            work: [r`$M \approx 52{,}0$ g/mol sesuai dengan Cr (52,00), logam bcc.`],
            explanation: r`Massa molar 52,0 g/mol sesuai dengan **kromium, Cr** (52,00 g/mol), yang memang berstruktur bcc dengan $r \approx 125$ pm.`,
          },
        },
      ],
    },

    /* ======================= SOAL 6 ======================= */
    {
      n: 6, points: 10,
      intro: r`A binary solid $\text{M}_a\text{X}_b$ has a cubic crystal structure. The X ions sit at **all corners and all face centres** of the cube; the M ions sit at **all edge midpoints and the body centre**. Under standard conditions X is a diatomic gas.

| Ionisation energy of M | 1st | 2nd | 3rd | 4th | 5th | 6th | 7th | 8th |
|---|---|---|---|---|---|---|---|---|
| kJ/mol | 737.7 | 1450.7 | 7732.7 | 10542.5 | 13630 | 18020 | 21711 | 25661 |

Electron affinities of X: $EA_1 = -141$ kJ/mol, $EA_2 = +844$ kJ/mol.
$\Delta H^\circ_{\text{sublimation}}(\text{M}) = +148$ kJ/mol; $\Delta H^\circ_{\text{atomisation}}(\text{X}) = +249.8$ kJ/mol; $\Delta H_f^\circ[\text{M}_a\text{X}_b(s)] = -601$ kJ/mol.`,
      introId: r`Suatu padatan biner $\text{M}_a\text{X}_b$ memiliki struktur kristal kubus. Posisi ion X berada pada semua titik sudut dan pusat muka kubus, sedangkan posisi ion M berada pada semua tengah rusuk dan pusat badan. Tentukan energi kisi (dalam kJ.mol⁻¹) dari padatan ini. Pada keadaan standar, X ditemukan sebagai molekul gas diatom.

| Energi ionisasi ke- | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| kJ.mol⁻¹ | 737,7 | 1450,7 | 7732,7 | 10542,5 | 13630 | 18020 | 21711 | 25661 |

Afinitas elektron X: AE-1 = −141 kJ.mol⁻¹; AE-2 = +844 kJ.mol⁻¹.
$\Delta H^\circ_{\text{sublimasi}}$ M = +148 kJ.mol⁻¹; $\Delta H^\circ_{\text{atomisasi}}$ X = +249,8 kJ.mol⁻¹; $\Delta H_f^\circ\ \text{M}_a\text{X}_b(s)$ = −601 kJ.mol⁻¹.`,
      parts: [
        {
          id: 'u25s1-6', lecture: 'L8', topic: 'Born–Haber energetics', source: 'past', difficulty: 3,
          past: { paper: P, label: '6', points: 10 },
          kind: 'numeric', answer: -3890, unit: 'kJ/mol', tol: { rel: 0.003 },
          steps: [
            { prompt: r`M ions per unit cell`, answer: 4, tol: { abs: 0 } },
            { prompt: r`X ions per unit cell`, answer: 4, tol: { abs: 0 } },
            { prompt: r`Energy to form M²⁺(g) from M(g): $IE_1 + IE_2$`, answer: 2188.4, unit: 'kJ/mol', tol: { abs: 1 } },
            { prompt: r`Energy to form X²⁻(g) from X(g): $EA_1 + EA_2$`, answer: 703, unit: 'kJ/mol', tol: { abs: 1 } },
            { prompt: r`Sum of all steps from M(s) + ½X₂(g) to M²⁺(g) + X²⁻(g)`, answer: 3289.2, unit: 'kJ/mol', tol: { abs: 2 } },
          ],
          stem: r`Determine the lattice energy (in kJ/mol) of this solid.`,
          hints: [
            r`First find the formula: count the ions per cell (corner $\tfrac18$, face $\tfrac12$, edge $\tfrac14$, body centre 1).`,
            r`Find the charge of M from the ionisation energies: where is the huge jump? The charge of X must then balance it.`,
            r`Born–Haber: $\Delta H_f = \Delta H_{sub} + \tfrac12 D(\text{X}_2) + \sum IE + \sum EA + U_{\text{lattice}}$. Use the atomisation energy as given (per mole of X atoms).`,
          ],
          work: [
            r`X: $8\times\tfrac18 + 6\times\tfrac12 = 4$; M: $12\times\tfrac14 + 1 = 4$. So M : X = 1 : 1, formula MX (rock-salt structure).`,
            r`IEs: the jump from $IE_2$ (1450.7) to $IE_3$ (7732.7) shows M has 2 valence electrons, so M²⁺; neutrality gives X²⁻.`,
            r`Steps: $148 + 249.8 + (737.7 + 1450.7) + (-141 + 844) = 148 + 249.8 + 2188.4 + 703 = 3289.2$ kJ.`,
            r`$-601 = 3289.2 + U \Rightarrow U = -601 - 3289.2 = -3890.2$ kJ/mol.`,
          ],
          explanation: r`**Formula from the unit cell (L12 s14).** X at 8 corners and 6 face centres: $8(\tfrac18) + 6(\tfrac12) = 4$. M at 12 edge midpoints and the body centre: $12(\tfrac14) + 1 = 4$. So $a = b = 1$: **MX**, the NaCl-type lattice.

**Charges.** The ionisation energies jump about 5-fold between $IE_2$ and $IE_3$, so M loses 2 electrons (group 2): **M²⁺**. Only the first two IEs enter the cycle. Charge balance in MX makes X **X²⁻**, so both $EA_1$ and $EA_2$ are used. (The data match Mg and O: this is MgO.)

**Born–Haber cycle (L8):**
| Step | kJ/mol |
|---|---|
| M(s) → M(g) | +148 |
| ½X₂(g) → X(g) | +249.8 |
| M(g) → M²⁺(g) + 2e⁻ ($IE_1 + IE_2$) | +2188.4 |
| X(g) + 2e⁻ → X²⁻(g) ($EA_1 + EA_2$) | +703 |
| M²⁺(g) + X²⁻(g) → MX(s) | $U$ |
| **Overall: M(s) + ½X₂(g) → MX(s)** | **−601** |

$$U = -601 - (148 + 249.8 + 2188.4 + 703) = -601 - 3289.2 = \mathbf{-3890\ kJ/mol}$$
(as the energy released when the gaseous ions form the solid; the lattice energy is 3890 kJ/mol in magnitude). The student key reaches the same value, $-3890.2$ kJ/mol.`,
          indo: {
            stem: r`Tentukan energi kisi (dalam kJ.mol⁻¹) dari padatan ini.`,
            hints: [
              r`Tentukan rumus dahulu: hitung ion per sel (sudut $\tfrac18$, muka $\tfrac12$, rusuk $\tfrac14$, pusat badan 1).`,
              r`Tentukan muatan M dari energi ionisasi: di mana lonjakan besarnya? Muatan X harus menyeimbangkannya.`,
              r`Born–Haber: $\Delta H_f = \Delta H_{sub} + \tfrac12 D(\text{X}_2) + \sum EI + \sum AE + U_{\text{kisi}}$. Gunakan energi atomisasi apa adanya (per mol atom X).`,
            ],
            work: [
              r`X: $8\times\tfrac18 + 6\times\tfrac12 = 4$; M: $12\times\tfrac14 + 1 = 4$. Jadi M : X = 1 : 1, rumus MX (struktur garam dapur).`,
              r`EI: lonjakan dari $EI_2$ (1450,7) ke $EI_3$ (7732,7) menunjukkan M memiliki 2 elektron valensi, jadi M²⁺; kenetralan memberi X²⁻.`,
              r`Tahap: $148 + 249{,}8 + (737{,}7 + 1450{,}7) + (-141 + 844) = 3289{,}2$ kJ.`,
              r`$-601 = 3289{,}2 + U \Rightarrow U = -3890{,}2$ kJ/mol.`,
            ],
            explanation: r`**Rumus dari sel satuan (L12 s14).** X di 8 sudut dan 6 pusat muka: $8(\tfrac18) + 6(\tfrac12) = 4$. M di 12 tengah rusuk dan pusat badan: $12(\tfrac14) + 1 = 4$. Jadi **MX**, kisi tipe NaCl.

**Muatan.** Energi ionisasi melonjak sekitar 5 kali antara $EI_2$ dan $EI_3$, jadi M melepas 2 elektron: **M²⁺**; hanya $EI_1$ dan $EI_2$ yang dipakai. Kenetralan MX membuat X menjadi **X²⁻**, sehingga $AE_1$ dan $AE_2$ dipakai. (Data ini sesuai Mg dan O: MgO.)

**Siklus Born–Haber:** $148 + 249{,}8 + 2188{,}4 + 703 = 3289{,}2$ kJ, sehingga
$$U = -601 - 3289{,}2 = \mathbf{-3890\ kJ/mol}$$
Kunci jawaban mahasiswa memperoleh nilai yang sama, $-3890{,}2$ kJ/mol.`,
          },
        },
      ],
    },
  ],
}
