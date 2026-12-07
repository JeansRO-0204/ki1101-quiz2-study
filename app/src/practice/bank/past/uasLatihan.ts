import type { Blank, PastPaper } from '../../../types'
const r = String.raw

const P = 'uas-2026-latihan'

/* ---------- accept lists ---------- */
const LONDON = ['london', 'london dispersion', 'london dispersion force', 'london dispersion forces', 'london force', 'london forces', 'dispersion', 'dispersion force', 'dispersion forces', 'gaya london', 'gaya dispersi', 'gaya dispersi london', 'dispersi', 'dispersi london', 'induced dipole', 'instantaneous dipole-induced dipole', 'dipol sesaat']
const DIPOLE = ['dipole-dipole', 'dipole–dipole', 'dipole dipole', 'dipole-dipole force', 'dipole-dipole forces', 'dipole-dipole interaction', 'dipole-dipole attraction', 'dipol-dipol', 'dipol–dipol', 'dipol dipol', 'gaya dipol-dipol', 'interaksi dipol-dipol', 'permanent dipole']
const HBOND = ['hydrogen bond', 'hydrogen bonds', 'hydrogen bonding', 'h-bond', 'h-bonding', 'h bond', 'h bonding', 'ikatan hidrogen', 'hidrogen', 'hydrogen']

const TBP = ['trigonal bipyramidal', 'trigonal bipyramid', 'trigonal-bipyramidal', 'trigonal bipyramide', 'trigonal bipiramida', 'trigonal bipiramidal', 'bipiramida trigonal', 'bipiramidal trigonal', 'tbp']
const OCT = ['octahedral', 'octahedron', 'oktahedral', 'oktahedron', 'oktahedra', 'octahedra']
const TET = ['tetrahedral', 'tetrahedron', 'tetrahedra', 'tetrahedral geometry']
const POLAR = ['polar', 'polar molecule', 'polar ion', 'molekul polar', 'ion polar']
const NONPOLAR = ['nonpolar', 'non-polar', 'non polar', 'nonpolar molecule', 'nonpolar ion', 'tidak polar', 'molekul nonpolar', 'ion nonpolar']
const PARA = ['paramagnetic', 'paramagnetik', 'para', 'paramagnetism']
const DIA = ['diamagnetic', 'diamagnetik', 'dia', 'diamagnetism']
const IMPOSSIBLE = ['impossible', 'not possible', 'not allowed', 'forbidden', 'invalid', 'none', 'no', 'x', '-', 'tidak mungkin', 'tidak boleh', 'tidak ada', 'mustahil', 'tidak']

const ve = (n: number, wrong?: Blank['wrong']): Blank => ({ label: 'Valence e⁻', type: 'number', accept: [String(n)], tol: { abs: 0 }, wrong })
const VSEPR_LABELS_ID = ['e⁻ valensi', 'Geometri PE', 'Bentuk', 'Hibridisasi', 'Polar / nonpolar']
const para = (wrong?: Blank['wrong']) => ({ type: 'text' as const, accept: PARA, wrong })
const dia = (wrong?: Blank['wrong']) => ({ type: 'text' as const, accept: DIA, wrong })
const int = (n: number, wrong?: Blank['wrong']) => ({ type: 'number' as const, accept: [String(n)], tol: { abs: 0 }, wrong })
const bo = (n: number, wrong?: Blank['wrong']) => ({ type: 'number' as const, accept: [String(n)], tol: { abs: 0.01 }, wrong })

export const paper: PastPaper = {
  id: P, year: 2026, title: 'Practice final (UAS) · predicted questions', titleId: 'Latihan UAS (prediksi soal)', date: 'Practice set', minutes: 120,
  constants: r`**Data (page 1)**

- $R = 0.082\ \text{L·atm·mol}^{-1}\text{K}^{-1} = 8.314\ \text{J·mol}^{-1}\text{K}^{-1}$; $R_H = 109678\ \text{cm}^{-1}$; $c = 3.0\times10^{8}\ \text{m·s}^{-1}$; $h = 6.63\times10^{-34}\ \text{J·s}$; $N_A = 6.022\times10^{23}$; $m_e = 9.11\times10^{-31}\ \text{kg}$
- $\dfrac1\lambda = R_H Z^2\left(\dfrac1{n_1^2} - \dfrac1{n_2^2}\right)$; $\;E = \dfrac{hc}{\lambda}$; $\;n\lambda = 2d\sin\theta$; $\;\ln\dfrac{P_2}{P_1} = \dfrac{\Delta H_{vap}}{R}\left(\dfrac1{T_1} - \dfrac1{T_2}\right)$; $\;V = \tfrac43\pi r^3$; $\;1\ \text{nm} = 10^{3}\ \text{pm}$
- Relative atomic masses: H 1.008; Li 6.94; C 12.01; N 14.01; O 16.00; F 19.00; S 32.06; Cl 35.45; Fe 55.85; Cs 132.91; W 183.84.

**Instructions.** Six problems, 100 points, 120 minutes. Show every step of each calculation; a numerical answer without working counts as wrong. Calculators are allowed. Bond-energy questions are deliberately left out (they were covered in the KBF and are not expected again in the UAS).`,
  constantsId: r`**Data (halaman 1)**

- $R = 0{,}082\ \text{L·atm·mol}^{-1}\text{K}^{-1} = 8{,}314\ \text{J·mol}^{-1}\text{K}^{-1}$; $R_H = 109678\ \text{cm}^{-1}$; $c = 3{,}0\times10^{8}\ \text{m·s}^{-1}$; $h = 6{,}63\times10^{-34}\ \text{J·s}$; $N_A = 6{,}022\times10^{23}$; $m_e = 9{,}11\times10^{-31}\ \text{kg}$
- $\dfrac1\lambda = R_H Z^2\left(\dfrac1{n_1^2} - \dfrac1{n_2^2}\right)$; $\;E = \dfrac{hc}{\lambda}$; $\;n\lambda = 2d\sin\theta$; $\;\ln\dfrac{P_2}{P_1} = \dfrac{\Delta H_{vap}}{R}\left(\dfrac1{T_1} - \dfrac1{T_2}\right)$; $\;V = \tfrac43\pi r^3$; $\;1\ \text{nm} = 10^{3}\ \text{pm}$
- Massa atom relatif: H 1,008; Li 6,94; C 12,01; N 14,01; O 16,00; F 19,00; S 32,06; Cl 35,45; Fe 55,85; Cs 132,91; W 183,84.

**Petunjuk.** Enam soal, total 100 poin, waktu 120 menit. Kerjakan di ruang yang disediakan dan tunjukkan semua langkah perhitungan; jawaban numerik tanpa perhitungan dianggap salah. Kalkulator boleh dipakai. Soal energi ikatan tidak dimasukkan (menurut bocoran sudah dibahas di KBF dan tidak muncul lagi).`,
  note: 'A predicted-questions practice set written from the kisi-kisi, not an official ITB paper. The answer key is the set’s own; it was checked for this site, and the point weights are estimates.',
  problems: [
    /* ───────────────────────── Problem 1 ───────────────────────── */
    {
      n: 1, points: 16,
      intro: r`**Lewis structures and molecular shape.** For each species: count the total valence electrons, draw the complete Lewis structure (with lone pairs), then give the electron-pair geometry, the molecular shape (VSEPR), the hybridisation of the central atom, and whether it is polar or nonpolar.`,
      introId: r`**Struktur Lewis dan Bentuk Molekul.** Untuk setiap spesi: hitung elektron valensi total, gambarkan struktur Lewis lengkap (dengan pasangan elektron bebas), lalu tentukan geometri pasangan elektron, bentuk molekul (VSEPR), hibridisasi atom pusat, dan polar/nonpolar.`,
      parts: [
        {
          id: 'ul26-1a', lecture: 'L10', topic: 'VSEPR shapes', source: 'past', difficulty: 1,
          past: { paper: P, label: '1A', points: 4 },
          kind: 'short',
          stem: r`$\text{SF}_4$. Give the valence electrons, electron-pair geometry, shape, hybridisation of S, and polarity. (Draw the Lewis structure on paper.)`,
          blanks: [
            ve(34, [{ match: '32', msg: 'F has 7 valence electrons, S has 6: 6 + 4×7.' }]),
            { label: 'Electron-pair geometry', type: 'text', accept: TBP, wrong: [{ match: 'tetrahedral', msg: 'Count the lone pair on S too: 4 bonds + 1 lone pair = 5 domains.' }] },
            { label: 'Shape', type: 'text', accept: ['seesaw', 'see-saw', 'see saw', 'sawhorse', 'saw-horse', 'distorted tetrahedron', 'distorted tetrahedral', 'jungkat-jungkit', 'jungkat jungkit', 'jungkit', 'tetrahedral terdistorsi', 'tetrahedron terdistorsi', 'tetrahedral terdistorsi'], wrong: [{ match: 'tetrahedral', msg: 'SF₄ has 5 domains, not 4: the lone pair sits in an equatorial position and the four F form a seesaw.' }, { match: 'trigonal bipyramidal', msg: 'That is the electron-pair geometry. The shape names only the positions of the atoms.' }, { match: 'square planar', msg: 'Square planar needs 6 domains (4 bonds + 2 lone pairs, like XeF₄). SF₄ has 5.' }] },
            { label: 'Hybridisation', type: 'text', accept: ['sp3d', 'dsp3', 'sp3 d'], wrong: [{ match: 'sp3', msg: 'sp³ gives 4 hybrid orbitals; SF₄ needs 5 (4 bonds + 1 lone pair).' }] },
            { label: 'Polar / nonpolar', type: 'text', accept: POLAR, wrong: [{ match: 'nonpolar', msg: 'The seesaw is not symmetric: the S–F bond dipoles do not cancel.' }] },
          ],
          hints: [
            r`Valence electrons: S is in group 16, F in group 17. After the four S–F bonds and the F lone pairs, are any electrons left for S?`,
            r`Count electron domains on S (bonds + lone pairs). Where does a lone pair go in a trigonal bipyramid (L10 s21)?`,
            r`Number of domains → number of hybrid orbitals. A shape with a lone pair is rarely symmetric.`,
          ],
          work: [
            r`Valence e⁻: $6 + 4(7) = 34$.`,
            r`Four S–F bonds (8 e⁻) + three lone pairs on each F (24 e⁻) = 32; the last 2 e⁻ are a lone pair on S (expanded octet, 10 e⁻ on S).`,
            r`S has 5 domains (4 bonding + 1 lone pair) → trigonal bipyramidal electron-pair geometry; the lone pair is equatorial → **seesaw** shape.`,
            r`5 domains → $sp^3d$. The seesaw is asymmetric, so the S–F dipoles do not cancel → **polar**.`,
          ],
          explanation: r`**Lewis structure.** $6 + 4\times7 = 34$ valence electrons. S is central with four S–F single bonds; each F has three lone pairs; the remaining pair sits on S (S has 10 electrons, an expanded octet). All formal charges are 0.

**VSEPR.** S has 5 electron domains (4 bonding, 1 nonbonding): electron-pair geometry **trigonal bipyramidal**. The lone pair takes an equatorial position (more room, L10 s21), so the shape is the **seesaw** (also called sawhorse / distorted tetrahedron, L10 s20), with axial–equatorial angles a little under 90°.

**Hybridisation** $sp^3d$ (5 domains). **Polar**: the seesaw has no symmetry that cancels the four S–F bond dipoles.`,
          indo: {
            stem: r`$\text{SF}_4$. Tentukan e⁻ valensi, geometri PE, bentuk, hibridisasi S, dan polar/nonpolar. (Gambar struktur Lewis di kertas.)`,
            labels: VSEPR_LABELS_ID,
            hints: [
              r`Elektron valensi: S golongan 16, F golongan 17. Setelah empat ikatan S–F dan PEB pada F, masih adakah elektron tersisa untuk S?`,
              r`Hitung domain elektron pada S (ikatan + PEB). Di mana PEB ditempatkan pada trigonal bipiramida (L10 s21)?`,
              r`Jumlah domain → jumlah orbital hibrida. Bentuk dengan PEB jarang simetris.`,
            ],
            work: [
              r`e⁻ valensi: $6 + 4(7) = 34$.`,
              r`Empat ikatan S–F (8 e⁻) + tiga PEB pada tiap F (24 e⁻) = 32; 2 e⁻ terakhir menjadi PEB pada S (oktet diperluas, 10 e⁻ pada S).`,
              r`S punya 5 domain (4 ikatan + 1 PEB) → geometri PE trigonal bipiramida; PEB di posisi ekuatorial → bentuk **jungkat-jungkit** (seesaw).`,
              r`5 domain → $sp^3d$. Jungkat-jungkit tidak simetris, dipol S–F tidak saling meniadakan → **polar**.`,
            ],
            explanation: r`**Struktur Lewis.** $6 + 4\times7 = 34$ elektron valensi. S di pusat dengan empat ikatan tunggal S–F; tiap F punya tiga PEB; satu pasangan sisa berada pada S (S memiliki 10 elektron, oktet diperluas). Semua muatan formal 0.

**VSEPR.** S punya 5 domain elektron (4 ikatan, 1 PEB): geometri PE **trigonal bipiramida**. PEB menempati posisi ekuatorial (ruang lebih lega, L10 s21), sehingga bentuknya **jungkat-jungkit** (seesaw / sawhorse / tetrahedral terdistorsi, L10 s20), dengan sudut aksial–ekuatorial sedikit di bawah 90°.

**Hibridisasi** $sp^3d$ (5 domain). **Polar**: bentuk jungkat-jungkit tidak memiliki simetri yang meniadakan keempat dipol ikatan S–F.`,
          },
        },
        {
          id: 'ul26-1b', lecture: 'L10', topic: 'VSEPR shapes', source: 'past', difficulty: 1,
          past: { paper: P, label: '1B', points: 4 },
          kind: 'short',
          stem: r`$\text{XeF}_4$. Give the valence electrons, electron-pair geometry, shape, hybridisation of Xe, and polarity. (Draw the Lewis structure on paper.)`,
          blanks: [
            ve(36, [{ match: '28', msg: 'Xe is a noble gas with 8 valence electrons: 8 + 4×7.' }]),
            { label: 'Electron-pair geometry', type: 'text', accept: OCT, wrong: [{ match: 'tetrahedral', msg: 'Count the two lone pairs on Xe too: 4 bonds + 2 lone pairs = 6 domains.' }] },
            { label: 'Shape', type: 'text', accept: ['square planar', 'square-planar', 'squareplanar', 'segi empat planar', 'segiempat planar', 'segi empat datar', 'bujur sangkar planar', 'bujursangkar planar', 'persegi planar', 'planar segi empat', 'planar bujur sangkar'], wrong: [{ match: 'tetrahedral', msg: 'XeF₄ has 6 domains: the two lone pairs sit opposite each other (axial), leaving the four F in one plane.' }, { match: 'octahedral', msg: 'That is the electron-pair geometry. The shape names only the positions of the atoms.' }, { match: 'seesaw', msg: 'Seesaw is 5 domains with 1 lone pair (SF₄). XeF₄ has 6 domains with 2 lone pairs.' }] },
            { label: 'Hybridisation', type: 'text', accept: ['sp3d2', 'd2sp3', 'sp3 d2'], wrong: [{ match: 'sp3', msg: 'sp³ gives only 4 hybrid orbitals; Xe needs 6 (4 bonds + 2 lone pairs).' }, { match: 'sp3d', msg: 'sp³d gives 5 hybrid orbitals; Xe has 6 domains.' }] },
            { label: 'Polar / nonpolar', type: 'text', accept: NONPOLAR, wrong: [{ match: 'polar', msg: 'Lone pairs alone do not make it polar: square planar is symmetric, so the four Xe–F dipoles cancel.' }] },
          ],
          hints: [
            r`Xe is a noble gas: how many valence electrons does it bring?`,
            r`After four Xe–F bonds and the F lone pairs, how many electrons are left on Xe? Count the domains.`,
            r`With 6 domains and 2 lone pairs, where do the lone pairs go to be as far apart as possible?`,
          ],
          work: [
            r`Valence e⁻: $8 + 4(7) = 36$.`,
            r`Four Xe–F bonds (8) + F lone pairs (24) = 32; 4 e⁻ remain → two lone pairs on Xe.`,
            r`6 domains → octahedral electron-pair geometry; the lone pairs are trans (opposite, "axial") → **square planar**.`,
            r`6 domains → $sp^3d^2$. Square planar is symmetric, the Xe–F dipoles cancel → **nonpolar**.`,
          ],
          explanation: r`**Lewis structure.** $8 + 4\times7 = 36$ valence electrons. Xe is central with four Xe–F single bonds, three lone pairs on each F, and **two lone pairs on Xe** (12 electrons on Xe, expanded octet). All formal charges are 0.

**VSEPR.** 6 domains (4 bonding, 2 nonbonding): electron-pair geometry **octahedral**. The two lone pairs go opposite each other (180° apart) to minimise repulsion, so the four F atoms lie in one plane: **square planar** (L10 s24, the slide's own example).

**Hybridisation** $sp^3d^2$. **Nonpolar**: the four Xe–F bond dipoles cancel in the square, and the two opposite lone pairs cancel too.`,
          indo: {
            stem: r`$\text{XeF}_4$. Tentukan e⁻ valensi, geometri PE, bentuk, hibridisasi Xe, dan polar/nonpolar. (Gambar struktur Lewis di kertas.)`,
            labels: VSEPR_LABELS_ID,
            hints: [
              r`Xe adalah gas mulia: berapa elektron valensinya?`,
              r`Setelah empat ikatan Xe–F dan PEB pada F, berapa elektron tersisa pada Xe? Hitung domainnya.`,
              r`Dengan 6 domain dan 2 PEB, di mana PEB ditempatkan agar sejauh mungkin?`,
            ],
            work: [
              r`e⁻ valensi: $8 + 4(7) = 36$.`,
              r`Empat ikatan Xe–F (8) + PEB pada F (24) = 32; sisa 4 e⁻ → dua PEB pada Xe.`,
              r`6 domain → geometri PE oktahedral; PEB saling berseberangan (aksial) → **segi empat planar**.`,
              r`6 domain → $sp^3d^2$. Segi empat planar simetris, dipol Xe–F saling meniadakan → **nonpolar**.`,
            ],
            explanation: r`**Struktur Lewis.** $8 + 4\times7 = 36$ elektron valensi. Xe di pusat dengan empat ikatan tunggal Xe–F, tiga PEB pada tiap F, dan **dua PEB pada Xe** (12 elektron pada Xe, oktet diperluas). Semua muatan formal 0.

**VSEPR.** 6 domain (4 ikatan, 2 PEB): geometri PE **oktahedral**. Kedua PEB saling berseberangan (180°) untuk meminimalkan tolakan, sehingga keempat F berada dalam satu bidang: **segi empat planar** (L10 s24, contoh pada slide).

**Hibridisasi** $sp^3d^2$. **Nonpolar**: keempat dipol Xe–F saling meniadakan, begitu pula kedua PEB yang berseberangan.`,
          },
        },
        {
          id: 'ul26-1c', lecture: 'L10', topic: 'VSEPR shapes', source: 'past', difficulty: 2,
          past: { paper: P, label: '1C', points: 4 },
          kind: 'short',
          stem: r`$\text{ClO}_3^-$. Give the valence electrons, electron-pair geometry, shape, hybridisation of Cl, and polarity. (Draw the Lewis structure on paper.)`,
          blanks: [
            ve(26, [{ match: '25', msg: 'Add one electron for the 1− charge.' }, { match: '24', msg: 'Cl has 7 valence electrons, not 6; and add one for the charge.' }]),
            { label: 'Electron-pair geometry', type: 'text', accept: TET, wrong: [{ match: 'trigonal planar', msg: 'Cl also has a lone pair: 3 bonded O + 1 lone pair = 4 domains.' }] },
            { label: 'Shape', type: 'text', accept: ['trigonal pyramidal', 'trigonal pyramid', 'pyramidal', 'triangular pyramidal', 'piramida trigonal', 'piramidal trigonal', 'trigonal piramidal', 'trigonal piramida', 'piramida segitiga', 'limas segitiga'], wrong: [{ match: 'trigonal planar', msg: 'You missed the lone pair on Cl: with 4 domains the three O atoms are pushed into a pyramid.' }, { match: 'tetrahedral', msg: 'That is the electron-pair geometry. With one lone pair, the atoms form a trigonal pyramid.' }, { match: 't-shaped', msg: 'T-shaped needs 5 domains (3 bonds + 2 lone pairs). Cl in ClO₃⁻ has 4.' }] },
            { label: 'Hybridisation', type: 'text', accept: ['sp3'], wrong: [{ match: 'sp2', msg: 'sp² would be 3 domains. Count the lone pair on Cl: 4 domains.' }, { match: 'sp3d', msg: 'Double bonds count as one domain each. Cl has 3 bonded O + 1 lone pair = 4 domains.' }] },
            { label: 'Polar / nonpolar', type: 'text', accept: POLAR, wrong: [{ match: 'nonpolar', msg: 'A trigonal pyramid is not symmetric: the Cl–O dipoles add up to a net dipole along the axis.' }] },
          ],
          hints: [
            r`Valence electrons: Cl 7, each O 6, plus one for the negative charge.`,
            r`After placing three Cl–O bonds and filling the O octets, how many electrons are left for Cl? A double bond still counts as one domain.`,
            r`Compare with NH₃: same number of bonded atoms and lone pairs on the central atom.`,
          ],
          work: [
            r`Valence e⁻: $7 + 3(6) + 1 = 26$.`,
            r`Three Cl–O bonds (6) + three lone pairs on each O (18) = 24; 2 e⁻ left → one lone pair on Cl.`,
            r`Cl: 3 bonded O + 1 lone pair = 4 domains → tetrahedral electron-pair geometry; shape **trigonal pyramidal**.`,
            r`4 domains → $sp^3$; the pyramid is asymmetric → **polar** (it has a net dipole).`,
          ],
          explanation: r`**Lewis structure.** $7 + 3\times6 + 1 = 26$ valence electrons. The all-single-bond octet structure has Cl bonded to three O, one lone pair on Cl, three lone pairs on each O; it gives FC(Cl) = $7 - (2 + 3) = +2$ and −1 on each O. Following the slides' formal-charge rule (as for HClO₄, L9 s72), the preferred structure turns two O lone pairs into **Cl=O double bonds**: two Cl=O, one Cl–O⁻, and one lone pair on Cl (FC(Cl) = 0, Cl expanded to 12 e⁻). The printed key describes Cl as "3 bonds + 1 lone pair"; either way the domain count is the same, because a double bond counts as one domain.

**VSEPR.** Cl has 4 domains (3 bonded O + 1 lone pair): electron-pair geometry **tetrahedral**, shape **trigonal pyramidal** (like NH₃, L10 s18). **Hybridisation** $sp^3$. **Polar**: the pyramid has a net dipole (for an ion, "polar" means its charge distribution is not symmetric).`,
          indo: {
            stem: r`$\text{ClO}_3^-$. Tentukan e⁻ valensi, geometri PE, bentuk, hibridisasi Cl, dan polar/nonpolar. (Gambar struktur Lewis di kertas.)`,
            labels: VSEPR_LABELS_ID,
            hints: [
              r`Elektron valensi: Cl 7, tiap O 6, ditambah satu untuk muatan negatif.`,
              r`Setelah tiga ikatan Cl–O dan oktet O terpenuhi, berapa elektron tersisa untuk Cl? Ikatan rangkap tetap dihitung satu domain.`,
              r`Bandingkan dengan NH₃: jumlah atom terikat dan PEB pada atom pusat sama.`,
            ],
            work: [
              r`e⁻ valensi: $7 + 3(6) + 1 = 26$.`,
              r`Tiga ikatan Cl–O (6) + tiga PEB pada tiap O (18) = 24; sisa 2 e⁻ → satu PEB pada Cl.`,
              r`Cl: 3 O terikat + 1 PEB = 4 domain → geometri PE tetrahedral; bentuk **piramida trigonal**.`,
              r`4 domain → $sp^3$; piramida tidak simetris → **polar** (ada dipol bersih).`,
            ],
            explanation: r`**Struktur Lewis.** $7 + 3\times6 + 1 = 26$ elektron valensi. Struktur oktet dengan ikatan tunggal semua: Cl mengikat tiga O, satu PEB pada Cl, tiga PEB pada tiap O; MF(Cl) = $7 - (2 + 3) = +2$ dan −1 pada tiap O. Mengikuti aturan muatan formal di slide (seperti HClO₄, L9 s72), struktur yang lebih disukai mengubah dua PEB O menjadi **ikatan rangkap Cl=O**: dua Cl=O, satu Cl–O⁻, dan satu PEB pada Cl (MF(Cl) = 0, Cl diperluas menjadi 12 e⁻). Kunci menulis Cl "3 ikatan + 1 PEB"; jumlah domainnya sama saja, karena ikatan rangkap dihitung satu domain.

**VSEPR.** Cl punya 4 domain (3 O terikat + 1 PEB): geometri PE **tetrahedral**, bentuk **piramida trigonal** (seperti NH₃, L10 s18). **Hibridisasi** $sp^3$. **Polar**: piramida memiliki dipol bersih (untuk ion, "polar" berarti distribusi muatannya tidak simetris).`,
          },
        },
        {
          id: 'ul26-1d', lecture: 'L10', topic: 'VSEPR shapes', source: 'past', difficulty: 2,
          past: { paper: P, label: '1D', points: 4 },
          kind: 'short',
          stem: r`$\text{ICl}_2^-$. Give the valence electrons, electron-pair geometry, shape, hybridisation of I, and polarity. (Draw the Lewis structure on paper.)`,
          blanks: [
            ve(22, [{ match: '21', msg: 'Add one electron for the 1− charge.' }]),
            { label: 'Electron-pair geometry', type: 'text', accept: TBP, wrong: [{ match: 'linear', msg: 'Linear is the shape. Count the lone pairs on I too: 2 bonds + 3 lone pairs = 5 domains.' }] },
            { label: 'Shape', type: 'text', accept: ['linear', 'linier', 'lurus', 'garis lurus'], wrong: [{ match: 'bent', msg: 'With 5 domains the three lone pairs take all three equatorial positions, leaving the two Cl axial at 180°.' }, { match: 't-shaped', msg: 'T-shaped is 3 bonds + 2 lone pairs. ICl₂⁻ has 2 bonds + 3 lone pairs.' }, { match: 'trigonal bipyramidal', msg: 'That is the electron-pair geometry. The shape names only the positions of the atoms.' }] },
            { label: 'Hybridisation', type: 'text', accept: ['sp3d', 'dsp3', 'sp3 d'], wrong: [{ match: 'sp', msg: 'The shape is linear, but hybridisation follows the domain count: I has 5 domains (2 bonds + 3 lone pairs).' }] },
            { label: 'Polar / nonpolar', type: 'text', accept: NONPOLAR, wrong: [{ match: 'polar', msg: 'Cl–I–Cl is linear and symmetric; the three equatorial lone pairs are symmetric too: no net dipole.' }] },
          ],
          hints: [
            r`Valence electrons: I 7, each Cl 7, plus one for the charge.`,
            r`After two I–Cl bonds and the Cl lone pairs, how many lone pairs are left on I? Count the domains.`,
            r`Lone pairs prefer equatorial positions in a trigonal bipyramid. What is left for the two Cl atoms? Compare with I₃⁻ (L10 s22).`,
          ],
          work: [
            r`Valence e⁻: $7 + 2(7) + 1 = 22$.`,
            r`Two I–Cl bonds (4) + Cl lone pairs (12) = 16; 6 e⁻ left → three lone pairs on I.`,
            r`I: 5 domains (2 bonding + 3 lone pairs) → trigonal bipyramidal; the three lone pairs are equatorial → **linear** Cl–I–Cl.`,
            r`5 domains → $sp^3d$; symmetric → **nonpolar**.`,
          ],
          explanation: r`**Lewis structure.** $7 + 2\times7 + 1 = 22$ valence electrons. I is central with two I–Cl single bonds, three lone pairs on each Cl, and **three lone pairs on I** (10 electrons on I). FC(I) = $7 - (2 + 6) = -1$, Cl 0: the charge sits on I.

**VSEPR.** 5 domains (2 bonding, 3 nonbonding): electron-pair geometry **trigonal bipyramidal**. The three lone pairs take the three equatorial positions, so the two Cl atoms are axial at 180°: **linear**, exactly like the slide example I₃⁻ (L10 s22).

**Hybridisation** $sp^3d$ (not $sp$: hybridisation counts all 5 domains). **Nonpolar**: the two I–Cl dipoles point in opposite directions and cancel, and the equatorial lone pairs are arranged symmetrically.`,
          indo: {
            stem: r`$\text{ICl}_2^-$. Tentukan e⁻ valensi, geometri PE, bentuk, hibridisasi I, dan polar/nonpolar. (Gambar struktur Lewis di kertas.)`,
            labels: VSEPR_LABELS_ID,
            hints: [
              r`Elektron valensi: I 7, tiap Cl 7, ditambah satu untuk muatan.`,
              r`Setelah dua ikatan I–Cl dan PEB pada Cl, berapa PEB tersisa pada I? Hitung domainnya.`,
              r`PEB memilih posisi ekuatorial pada trigonal bipiramida. Posisi apa yang tersisa untuk kedua Cl? Bandingkan dengan I₃⁻ (L10 s22).`,
            ],
            work: [
              r`e⁻ valensi: $7 + 2(7) + 1 = 22$.`,
              r`Dua ikatan I–Cl (4) + PEB pada Cl (12) = 16; sisa 6 e⁻ → tiga PEB pada I.`,
              r`I: 5 domain (2 ikatan + 3 PEB) → trigonal bipiramida; tiga PEB ekuatorial → **linear** Cl–I–Cl.`,
              r`5 domain → $sp^3d$; simetris → **nonpolar**.`,
            ],
            explanation: r`**Struktur Lewis.** $7 + 2\times7 + 1 = 22$ elektron valensi. I di pusat dengan dua ikatan tunggal I–Cl, tiga PEB pada tiap Cl, dan **tiga PEB pada I** (10 elektron pada I). MF(I) = $7 - (2 + 6) = -1$, Cl 0: muatan berada pada I.

**VSEPR.** 5 domain (2 ikatan, 3 PEB): geometri PE **trigonal bipiramida**. Ketiga PEB menempati tiga posisi ekuatorial, sehingga kedua Cl berada di posisi aksial dengan sudut 180°: **linear**, persis seperti contoh slide I₃⁻ (L10 s22).

**Hibridisasi** $sp^3d$ (bukan $sp$: hibridisasi menghitung kelima domain). **Nonpolar**: dua dipol I–Cl berlawanan arah dan saling meniadakan, dan PEB ekuatorial tersusun simetris.`,
          },
        },
      ],
    },
    /* ───────────────────────── Problem 2 ───────────────────────── */
    {
      n: 2, points: 20,
      intro: r`**Intermolecular forces, Clausius–Clapeyron, phase diagrams.**`,
      introId: r`**Gaya Antarmolekul, Clausius–Clapeyron, Diagram Fasa.**`,
      parts: [
        {
          id: 'ul26-2a', lecture: 'L11', topic: 'Identifying & ranking IMFs', source: 'past', difficulty: 1,
          past: { paper: P, label: '2A', points: 5 },
          kind: 'short',
          stem: r`Write the dominant type of intermolecular interaction between molecules of each compound: $\text{SF}_6$, HF, $\text{CH}_3\text{Cl}$, $\text{CO}_2$, $\text{CH}_3\text{CH}_2\text{OH}$.`,
          blanks: [
            { label: 'SF₆', type: 'text', accept: LONDON, wrong: [{ match: 'dipole-dipole', msg: 'The S–F bonds are polar, but SF₆ is a symmetric octahedron: the six bond dipoles cancel.' }] },
            { label: 'HF', type: 'text', accept: HBOND, wrong: [{ match: 'dipole-dipole', msg: 'HF has H bonded directly to F: look for the strongest force it can form.' }] },
            { label: 'CH₃Cl', type: 'text', accept: DIPOLE, wrong: [{ match: 'hydrogen bond', msg: 'The H atoms in CH₃Cl are bonded to C, not to N, O or F, so it cannot hydrogen-bond.' }, { match: 'london', msg: 'London forces are present, but the polar C–Cl bond gives CH₃Cl a net dipole: the characteristic force is dipole–dipole.' }] },
            { label: 'CO₂', type: 'text', accept: LONDON, wrong: [{ match: 'dipole-dipole', msg: 'The C=O bonds are polar, but CO₂ is linear, so the two bond dipoles cancel: no net dipole.' }] },
            { label: 'CH₃CH₂OH', type: 'text', accept: HBOND, wrong: [{ match: 'dipole-dipole', msg: 'Ethanol has an O–H group: look for the strongest force it can form.' }] },
          ],
          hints: [
            r`Ask in order: is there H bonded to N, O or F? If not, does the molecule have a net dipole? If not, only London forces are left.`,
            r`For SF₆ and CO₂, look at the shape: do the bond dipoles cancel?`,
          ],
          work: [
            r`SF₆: octahedral, bond dipoles cancel, nonpolar → London dispersion.`,
            r`HF: H on F → hydrogen bonding.`,
            r`CH₃Cl: tetrahedral but with one polar C–Cl, net dipole, no N/O/F–H → dipole–dipole.`,
            r`CO₂: linear, dipoles cancel → London dispersion.`,
            r`Ethanol: O–H group → hydrogen bonding.`,
          ],
          explanation: r`Decision sequence (L11 s33–35): H bonded to N/O/F → hydrogen bonding; otherwise a net dipole → dipole–dipole; otherwise only London dispersion.

| Compound | Dominant force | Reason |
|---|---|---|
| SF₆ | **London dispersion** | octahedral, the six S–F dipoles cancel |
| HF | **Hydrogen bonding** | H bonded to F |
| CH₃Cl | **Dipole–dipole** | polar C–Cl, net dipole; no H on N/O/F |
| CO₂ | **London dispersion** | linear, the two C=O dipoles cancel |
| CH₃CH₂OH | **Hydrogen bonding** | O–H group |

London forces act between all molecules; the table lists the characteristic, strongest type.`,
          indo: {
            stem: r`Tuliskan jenis interaksi antarmolekul dominan sesama molekul untuk setiap senyawa berikut: $\text{SF}_6$, HF, $\text{CH}_3\text{Cl}$, $\text{CO}_2$, $\text{CH}_3\text{CH}_2\text{OH}$.`,
            labels: ['SF₆', 'HF', 'CH₃Cl', 'CO₂', 'CH₃CH₂OH'],
            hints: [
              r`Tanyakan berurutan: adakah H yang terikat pada N, O atau F? Jika tidak, adakah dipol bersih? Jika tidak, tinggal gaya London.`,
              r`Untuk SF₆ dan CO₂, perhatikan bentuknya: apakah dipol ikatan saling meniadakan?`,
            ],
            work: [
              r`SF₆: oktahedral, dipol ikatan saling meniadakan, nonpolar → gaya London.`,
              r`HF: H terikat pada F → ikatan hidrogen.`,
              r`CH₃Cl: tetrahedral dengan satu C–Cl polar, ada dipol bersih, tanpa H pada N/O/F → dipol–dipol.`,
              r`CO₂: linear, dipol saling meniadakan → gaya London.`,
              r`Etanol: gugus O–H → ikatan hidrogen.`,
            ],
            explanation: r`Urutan keputusan (L11 s33–35): H terikat pada N/O/F → ikatan hidrogen; jika tidak, ada dipol bersih → dipol–dipol; jika tidak, hanya gaya London.

| Senyawa | Interaksi dominan | Alasan |
|---|---|---|
| SF₆ | **Gaya London** | oktahedral, enam dipol S–F saling meniadakan |
| HF | **Ikatan hidrogen** | H terikat pada F |
| CH₃Cl | **Dipol–dipol** | C–Cl polar, ada dipol bersih; tidak ada H pada N/O/F |
| CO₂ | **Gaya London** | linear, dua dipol C=O saling meniadakan |
| CH₃CH₂OH | **Ikatan hidrogen** | gugus O–H |

Gaya London ada pada semua molekul; tabel mencantumkan jenis yang khas dan terkuat.`,
          },
        },
        {
          id: 'ul26-2b', lecture: 'L11', topic: 'Identifying & ranking IMFs', source: 'past', difficulty: 2,
          past: { paper: P, label: '2B', points: 3 },
          kind: 'open',
          stem: r`$\text{SF}_6$ ($M = 146$ g/mol) sublimes at −64 °C (1 atm), whereas $\text{H}_2\text{O}$ ($M = 18$ g/mol) boils at 100 °C. Explain the difference in terms of the type and strength of the intermolecular forces.`,
          answer: r`SF₆ is a symmetric octahedral, **nonpolar** molecule, so it has **only London dispersion forces**. Although its large molar mass makes these fairly strong for a nonpolar molecule, they are still weak, so SF₆ escapes to the gas easily (sublimes at −64 °C). H₂O is small but forms a **network of hydrogen bonds** (each molecule has two O–H donors and two lone-pair acceptors), which are much stronger. More energy is needed to separate the molecules, so its boiling point is high. Molar mass alone does not decide: the type of IMF matters more here.`,
          rubric: [
            'SF₆ is nonpolar (octahedral, dipoles cancel), so only London forces act',
            'H₂O forms hydrogen bonds (O–H with lone pairs on O), an extended network',
            'Hydrogen bonds are much stronger than London forces, so more energy is needed to separate H₂O molecules',
            'Larger molar mass (stronger London) does not outweigh the H-bonding: the type of IMF dominates',
          ],
          hints: [
            r`Name the strongest IMF each compound can form. Is SF₆ polar?`,
            r`Molar mass increases London forces. Why is that not enough here?`,
          ],
          work: [
            r`SF₆: octahedral, nonpolar → London forces only.`,
            r`H₂O: O–H bonds and two lone pairs on O → hydrogen-bond network.`,
            r`H-bonds ≫ London forces (even for a heavy molecule), so H₂O needs far more energy to enter the gas phase: b.p. 100 °C vs sublimation at −64 °C.`,
          ],
          explanation: r`The temperature at which a substance escapes to the gas reflects how strongly its molecules attract each other (L11 s37–38).

- **SF₆** is octahedral; the six polar S–F bonds cancel, so the molecule is **nonpolar** and has **only London dispersion forces**. Its 70 electrons make these London forces fairly large for a nonpolar molecule, but they are still weak compared with hydrogen bonds, so SF₆ goes straight to gas at −64 °C at 1 atm.
- **H₂O** is small (18 g/mol, weak London forces) but it **hydrogen-bonds**: each molecule can donate two H and accept two through its O lone pairs, building a 3-D network (L11 s14–17). Breaking these strong attractions requires much more energy, so water boils only at 100 °C.

So, despite having eight times the molar mass, SF₆ is far more volatile: the **type** of IMF outweighs the size effect here.`,
          indo: {
            stem: r`$\text{SF}_6$ ($M = 146$ g/mol) menyublim pada −64 °C (1 atm), sedangkan $\text{H}_2\text{O}$ ($M = 18$ g/mol) mendidih pada 100 °C. Jelaskan perbedaan ini berdasarkan jenis dan kekuatan gaya antarmolekul.`,
            answer: r`SF₆ berbentuk oktahedral simetris dan **nonpolar**, sehingga **hanya memiliki gaya London**. Meskipun massa molarnya besar sehingga gaya London-nya relatif kuat untuk molekul nonpolar, gaya ini tetap lemah, sehingga SF₆ mudah menjadi gas (menyublim pada −64 °C). H₂O kecil tetapi membentuk **jaringan ikatan hidrogen** (tiap molekul punya dua donor O–H dan dua PEB akseptor) yang jauh lebih kuat. Diperlukan energi lebih besar untuk memisahkan molekulnya, sehingga titik didihnya tinggi. Massa molar saja tidak menentukan: jenis GAM lebih berpengaruh di sini.`,
            rubric: [
              'SF₆ nonpolar (oktahedral, dipol saling meniadakan), sehingga hanya ada gaya London',
              'H₂O membentuk ikatan hidrogen (O–H dengan PEB pada O), berupa jaringan',
              'Ikatan hidrogen jauh lebih kuat daripada gaya London, sehingga perlu energi lebih besar untuk memisahkan molekul H₂O',
              'Massa molar lebih besar (London lebih kuat) tidak mengalahkan ikatan hidrogen: jenis GAM yang dominan',
            ],
            hints: [
              r`Sebutkan GAM terkuat yang dapat dibentuk tiap senyawa. Apakah SF₆ polar?`,
              r`Massa molar memperbesar gaya London. Mengapa itu tidak cukup di sini?`,
            ],
            work: [
              r`SF₆: oktahedral, nonpolar → hanya gaya London.`,
              r`H₂O: ikatan O–H dan dua PEB pada O → jaringan ikatan hidrogen.`,
              r`Ikatan H ≫ gaya London (bahkan untuk molekul berat), sehingga H₂O perlu energi jauh lebih besar untuk menjadi gas: t.d. 100 °C vs menyublim pada −64 °C.`,
            ],
            explanation: r`Suhu ketika suatu zat lepas menjadi gas mencerminkan seberapa kuat tarik-menarik antarmolekulnya (L11 s37–38).

- **SF₆** oktahedral; enam ikatan S–F yang polar saling meniadakan, jadi molekulnya **nonpolar** dan **hanya memiliki gaya London**. 70 elektronnya membuat gaya London cukup besar untuk molekul nonpolar, tetapi tetap lemah dibanding ikatan hidrogen, sehingga SF₆ langsung menjadi gas pada −64 °C dan 1 atm.
- **H₂O** kecil (18 g/mol, gaya London lemah) tetapi **berikatan hidrogen**: tiap molekul dapat mendonorkan dua H dan menerima dua melalui PEB O, membentuk jaringan 3-D (L11 s14–17). Memutus tarikan kuat ini memerlukan energi jauh lebih besar, sehingga air baru mendidih pada 100 °C.

Jadi, walaupun massa molarnya delapan kali lipat, SF₆ jauh lebih mudah menguap: **jenis** GAM lebih menentukan daripada efek ukuran.`,
          },
        },
        {
          id: 'ul26-2c', lecture: 'L11', topic: 'Identifying & ranking IMFs', source: 'past', difficulty: 1,
          past: { paper: P, label: '2C', points: 2 },
          kind: 'open',
          stem: r`The normal boiling point of HF (19.5 °C) is much higher than that of HCl (−85 °C), even though HCl has the larger molar mass. Explain.`,
          answer: r`HF forms **hydrogen bonds**: H is bonded to F, which is small and very electronegative, so the H carries a large δ+ and approaches a lone pair on F of a neighbouring molecule closely. HCl **cannot** hydrogen-bond (Cl is too large and less electronegative); it has only dipole–dipole and London forces. Hydrogen bonds are much stronger than the slightly larger London forces of HCl, so HF boils far higher.`,
          rubric: [
            'HF forms hydrogen bonds (H bonded to small, highly electronegative F)',
            'HCl has only dipole–dipole + London forces (no hydrogen bonding)',
            'H-bonding outweighs HCl’s larger London forces, so HF has the higher b.p.',
          ],
          hints: [
            r`Which of the two has H bonded to N, O or F?`,
            r`Compare the strength of a hydrogen bond with the extra London force that a heavier molecule gets.`,
          ],
          work: [
            r`HF: H–F → hydrogen bonding (F small, very electronegative).`,
            r`HCl: polar but Cl is not N/O/F → dipole–dipole + London only.`,
            r`Hydrogen bonds ≫ the extra London force from HCl's larger mass → b.p. HF ≫ HCl.`,
          ],
          explanation: r`On the hydride boiling-point graph (L11 s16) HF, H₂O and NH₃ stand far above the trend of their heavier analogues. The reason is **hydrogen bonding**: in HF the H is attached to F, the smallest and most electronegative atom, so it carries a large δ+ and can get very close to a lone pair on a neighbouring F (L11 s14–15). HCl is polar but Cl is larger and less electronegative, so HCl has only **dipole–dipole and London forces**. HCl's larger molar mass gives it slightly stronger London forces, but that is far smaller than the extra attraction of hydrogen bonds, so HF (19.5 °C) boils much higher than HCl (−85 °C).`,
          indo: {
            stem: r`Titik didih normal HF (19,5 °C) jauh lebih tinggi daripada HCl (−85 °C), padahal massa molar HCl lebih besar. Jelaskan.`,
            answer: r`HF membentuk **ikatan hidrogen**: H terikat pada F yang kecil dan sangat elektronegatif, sehingga H bermuatan δ+ besar dan dapat mendekati PEB F molekul tetangga. HCl **tidak** membentuk ikatan hidrogen (Cl lebih besar dan kurang elektronegatif); hanya ada dipol–dipol dan gaya London. Ikatan hidrogen jauh lebih kuat daripada gaya London HCl yang sedikit lebih besar, sehingga titik didih HF jauh lebih tinggi.`,
            rubric: [
              'HF membentuk ikatan hidrogen (H terikat pada F yang kecil dan sangat elektronegatif)',
              'HCl hanya memiliki dipol–dipol + gaya London (tanpa ikatan hidrogen)',
              'Ikatan hidrogen mengalahkan gaya London HCl yang lebih besar, sehingga t.d. HF lebih tinggi',
            ],
            hints: [
              r`Mana di antara keduanya yang punya H terikat pada N, O atau F?`,
              r`Bandingkan kekuatan ikatan hidrogen dengan tambahan gaya London pada molekul yang lebih berat.`,
            ],
            work: [
              r`HF: H–F → ikatan hidrogen (F kecil, sangat elektronegatif).`,
              r`HCl: polar tetapi Cl bukan N/O/F → hanya dipol–dipol + London.`,
              r`Ikatan hidrogen ≫ tambahan gaya London dari massa HCl → t.d. HF ≫ HCl.`,
            ],
            explanation: r`Pada grafik titik didih hidrida (L11 s16), HF, H₂O dan NH₃ jauh di atas tren analog yang lebih berat. Penyebabnya **ikatan hidrogen**: pada HF, H terikat pada F, atom terkecil dan paling elektronegatif, sehingga H bermuatan δ+ besar dan dapat sangat dekat dengan PEB F tetangga (L11 s14–15). HCl polar tetapi Cl lebih besar dan kurang elektronegatif, jadi HCl hanya memiliki **dipol–dipol dan gaya London**. Massa molar HCl yang lebih besar memberi gaya London sedikit lebih kuat, tetapi jauh lebih kecil daripada tambahan tarikan ikatan hidrogen, sehingga HF (19,5 °C) mendidih jauh lebih tinggi daripada HCl (−85 °C).`,
          },
        },
        {
          id: 'ul26-2d', lecture: 'L12', topic: 'Vapor pressure of solids & boiling point', source: 'past', difficulty: 2,
          past: { paper: P, label: '2D', points: 3 },
          kind: 'numeric', answer: 35.9, unit: '°C', tol: { abs: 0.3 },
          steps: [
            { prompt: r`$T_1$, the normal boiling point in kelvin`, answer: 329.25, unit: 'K', tol: { abs: 0.2 } },
            { prompt: r`$1/T_2$`, answer: 3.2352e-3, unit: 'K⁻¹', tol: { rel: 0.002 } },
            { prompt: r`$T_2$ in kelvin`, answer: 309.1, unit: 'K', tol: { abs: 0.3 } },
          ],
          stem: r`Acetone boils at 56.1 °C (1 atm) with $\Delta H_{vap} = 29.1$ kJ/mol (assume constant with temperature). Find the boiling point of acetone at 0.5 atm (in °C).`,
          hints: [
            r`(The slides treat this only qualitatively, L12 s38; the Clausius–Clapeyron equation is printed on the paper.) The normal boiling point is where the vapour pressure is 1 atm: that is $(P_1, T_1)$.`,
            r`Use kelvin and J/mol: $T_1 = 56.1 + 273.15$, $\Delta H = 29100$ J/mol, $R = 8.314$ J/(mol·K).`,
            r`Rearrange: $\dfrac1{T_2} = \dfrac1{T_1} - \dfrac{R\ln(P_2/P_1)}{\Delta H}$. With $P_2 < P_1$ the log is negative, so $1/T_2$ gets larger.`,
          ],
          work: [
            r`$P_1 = 1$ atm, $T_1 = 329.25$ K; $P_2 = 0.5$ atm; $\ln 0.5 = -0.6931$.`,
            r`$\dfrac{R\ln(P_2/P_1)}{\Delta H} = \dfrac{8.314\times(-0.6931)}{29100} = -1.980\times10^{-4}\ \text{K}^{-1}$.`,
            r`$\dfrac1{T_2} = 3.0372\times10^{-3} + 1.980\times10^{-4} = 3.2352\times10^{-3}\ \text{K}^{-1}$.`,
            r`$T_2 = 309.1$ K $= 35.9$ °C.`,
          ],
          explanation: r`At the normal boiling point the vapour pressure is 1 atm: $P_1 = 1$ atm at $T_1 = 56.1 + 273.15 = 329.25$ K. At 0.5 atm the liquid boils when its vapour pressure has fallen to 0.5 atm:

$$\ln 0.5 = \frac{29100}{8.314}\left(\frac1{329.25} - \frac1{T_2}\right)$$

$$\frac1{T_2} = \frac1{329.25} - \frac{8.314\ln 0.5}{29100} = 3.0372\times10^{-3} + 1.980\times10^{-4} = 3.2352\times10^{-3}\ \text{K}^{-1}$$

$$T_2 = 309.1\ \text{K} = \mathbf{35.9\ °C}.$$

Check: lower external pressure lowers the boiling point (L12 s38), and 35.9 °C < 56.1 °C. ✓`,
          indo: {
            stem: r`Aseton mendidih pada 56,1 °C (1 atm) dengan $\Delta H_{vap} = 29{,}1$ kJ·mol⁻¹ (anggap tetap terhadap suhu). Tentukan titik didih aseton pada tekanan 0,5 atm (°C).`,
            hints: [
              r`(Slide membahasnya secara kualitatif, L12 s38; persamaan Clausius–Clapeyron tercetak di soal.) Titik didih normal adalah saat tekanan uap 1 atm: itulah $(P_1, T_1)$.`,
              r`Gunakan kelvin dan J/mol: $T_1 = 56{,}1 + 273{,}15$, $\Delta H = 29100$ J/mol, $R = 8{,}314$ J/(mol·K).`,
              r`Susun ulang: $\dfrac1{T_2} = \dfrac1{T_1} - \dfrac{R\ln(P_2/P_1)}{\Delta H}$. Karena $P_2 < P_1$, ln-nya negatif, jadi $1/T_2$ membesar.`,
            ],
            work: [
              r`$P_1 = 1$ atm, $T_1 = 329{,}25$ K; $P_2 = 0{,}5$ atm; $\ln 0{,}5 = -0{,}6931$.`,
              r`$\dfrac{R\ln(P_2/P_1)}{\Delta H} = \dfrac{8{,}314\times(-0{,}6931)}{29100} = -1{,}980\times10^{-4}\ \text{K}^{-1}$.`,
              r`$\dfrac1{T_2} = 3{,}0372\times10^{-3} + 1{,}980\times10^{-4} = 3{,}2352\times10^{-3}\ \text{K}^{-1}$.`,
              r`$T_2 = 309{,}1$ K $= 35{,}9$ °C.`,
            ],
            explanation: r`Pada titik didih normal tekanan uap 1 atm: $P_1 = 1$ atm pada $T_1 = 56{,}1 + 273{,}15 = 329{,}25$ K. Pada 0,5 atm, cairan mendidih saat tekanan uapnya turun ke 0,5 atm:

$$\ln 0{,}5 = \frac{29100}{8{,}314}\left(\frac1{329{,}25} - \frac1{T_2}\right)$$

$$\frac1{T_2} = 3{,}0372\times10^{-3} + 1{,}980\times10^{-4} = 3{,}2352\times10^{-3}\ \text{K}^{-1}$$

$$T_2 = 309{,}1\ \text{K} = \mathbf{35{,}9\ °C}.$$

Cek: tekanan luar lebih rendah menurunkan titik didih (L12 s38), dan 35,9 °C < 56,1 °C. ✓`,
          },
        },
        {
          id: 'ul26-2e', lecture: 'L12', topic: 'Vapor pressure of solids & boiling point', source: 'past', difficulty: 2,
          past: { paper: P, label: '2E', points: 2 },
          kind: 'numeric', answer: 1.95, unit: 'atm', tol: { rel: 0.02 },
          steps: [
            { prompt: r`$\ln(P_2/P_1)$`, answer: 0.6674, tol: { rel: 0.01 } },
          ],
          stem: r`Water has $\Delta H_{vap} = 40.7$ kJ/mol and boils at 100 °C (1 atm). Calculate the vapour pressure of water at 120 °C.`,
          hints: [
            r`The normal boiling point gives $(P_1, T_1) = (1\ \text{atm}, 373.15\ \text{K})$.`,
            r`Put $T_2 = 393.15$ K into the printed Clausius–Clapeyron equation and solve for $\ln(P_2/P_1)$, then take $e^x$.`,
          ],
          work: [
            r`$\dfrac{\Delta H}{R} = \dfrac{40700}{8.314} = 4895.4$ K.`,
            r`$\dfrac1{373.15} - \dfrac1{393.15} = 1.3633\times10^{-4}\ \text{K}^{-1}$.`,
            r`$\ln(P_2/1) = 4895.4 \times 1.3633\times10^{-4} = 0.667$.`,
            r`$P_2 = e^{0.667} = 1.95$ atm.`,
          ],
          explanation: r`With $P_1 = 1$ atm at $T_1 = 373.15$ K and $T_2 = 120 + 273.15 = 393.15$ K:

$$\ln\frac{P_2}{1\ \text{atm}} = \frac{40700}{8.314}\left(\frac1{373.15} - \frac1{393.15}\right) = 4895.4 \times 1.3633\times10^{-4} = 0.667$$

$$P_2 = e^{0.667} = \mathbf{1.95\ atm}.$$

Above the normal boiling point the vapour pressure exceeds 1 atm, as expected (this is why a pressure cooker can hold water liquid above 100 °C).`,
          indo: {
            stem: r`Air memiliki $\Delta H_{vap} = 40{,}7$ kJ·mol⁻¹ dan mendidih pada 100 °C (1 atm). Hitung tekanan uap air pada 120 °C.`,
            hints: [
              r`Titik didih normal memberi $(P_1, T_1) = (1\ \text{atm}, 373{,}15\ \text{K})$.`,
              r`Masukkan $T_2 = 393{,}15$ K ke persamaan Clausius–Clapeyron di soal, cari $\ln(P_2/P_1)$, lalu hitung $e^x$.`,
            ],
            work: [
              r`$\dfrac{\Delta H}{R} = \dfrac{40700}{8{,}314} = 4895{,}4$ K.`,
              r`$\dfrac1{373{,}15} - \dfrac1{393{,}15} = 1{,}3633\times10^{-4}\ \text{K}^{-1}$.`,
              r`$\ln(P_2/1) = 4895{,}4 \times 1{,}3633\times10^{-4} = 0{,}667$.`,
              r`$P_2 = e^{0{,}667} = 1{,}95$ atm.`,
            ],
            explanation: r`Dengan $P_1 = 1$ atm pada $T_1 = 373{,}15$ K dan $T_2 = 120 + 273{,}15 = 393{,}15$ K:

$$\ln\frac{P_2}{1\ \text{atm}} = \frac{40700}{8{,}314}\left(\frac1{373{,}15} - \frac1{393{,}15}\right) = 4895{,}4 \times 1{,}3633\times10^{-4} = 0{,}667$$

$$P_2 = e^{0{,}667} = \mathbf{1{,}95\ atm}.$$

Di atas titik didih normal, tekanan uap melebihi 1 atm, sesuai harapan (itulah sebabnya panci presto dapat menjaga air tetap cair di atas 100 °C).`,
          },
        },
        {
          id: 'ul26-2f-i', lecture: 'L12', topic: 'Phase diagrams & supercritical fluids', source: 'past', difficulty: 2,
          past: { paper: P, label: '2F(i)', points: 3 },
          kind: 'open',
          stem: r`Approximate data for $\text{SF}_6$: triple point −50 °C at 2.3 atm; critical point 45.6 °C at 37 atm; sublimes at −64 °C (1 atm).

Sketch the P–T phase diagram of SF₆ on the axes below. Label the solid, liquid, gas and supercritical-fluid regions, and mark the triple point (B) and the critical point (A).

*Figure: empty axes, P (atm) vertical and T (°C) horizontal.*`,
          answer: r`- **Triple point B** at (−50 °C, 2.3 atm), i.e. **above** the 1 atm line.
- **Solid–gas (sublimation) curve** rising from low T up to B; the 1 atm line crosses it at −64 °C.
- **Solid–liquid (melting) line** rising steeply from B, tilted slightly to the right (upper right).
- **Liquid–gas (vapour-pressure) curve** from B up to the **critical point A** (45.6 °C, 37 atm), where it ends.
- Regions: solid on the left (low T), liquid between the melting line and the vapour-pressure curve, gas at the bottom right, **supercritical fluid** beyond A (T > 45.6 °C and P > 37 atm).`,
          rubric: [
            'Triple point B at −50 °C, 2.3 atm, above the 1 atm line, where three curves meet',
            'Sublimation curve passes through (−64 °C, 1 atm); melting line steep, tilted to the right',
            'Vapour-pressure curve runs from B and ends at critical point A (45.6 °C, 37 atm)',
            'Regions labelled: solid (left), liquid (middle), gas (bottom right), supercritical fluid (beyond A)',
          ],
          hints: [
            r`Plot the three given points first. Is the triple-point pressure above or below 1 atm?`,
            r`Three curves meet at the triple point: sublimation, melting and vapour pressure. Which one ends at the critical point?`,
            r`Higher P favours the denser phase, higher T favours gas. The supercritical region is beyond both $T_c$ and $P_c$.`,
          ],
          work: [
            r`Mark B (−50 °C, 2.3 atm), A (45.6 °C, 37 atm) and the point (−64 °C, 1 atm).`,
            r`Sublimation curve from low T through (−64 °C, 1 atm) up to B.`,
            r`Vapour-pressure curve from B up to A, where it stops; melting line from B steeply upward, leaning right.`,
            r`Label solid (left), liquid (between melting and vapour-pressure curves), gas (bottom right), supercritical fluid (top right of A).`,
          ],
          explanation: r`A P–T phase diagram (L12 s47–49) has three boundary curves meeting at the **triple point**.

- **B, triple point** (−50 °C, 2.3 atm). Because 2.3 atm > 1 atm, the 1 atm line passes **below** B and crosses the **solid–gas (sublimation) curve**, at −64 °C, the given sublimation point.
- **Solid–liquid line** rises steeply from B and leans slightly right (the solid is denser than the liquid, like most substances and like CO₂, L12 s51; unlike water).
- **Liquid–gas curve** rises from B and **ends at A, the critical point** (45.6 °C, 37 atm).
- Regions: **solid** at low T/high P (left), **liquid** between the melting line and the vapour-pressure curve, **gas** below the sublimation and vapour-pressure curves, **supercritical fluid** where T > 45.6 °C and P > 37 atm (L12 s52).

SF₆ looks like the CO₂ diagram on the slides (L12 s51): a triple point above 1 atm. **Note:** the paper itself says its SF₆ data are approximate values for practice, not exact reference data (the real values are close: triple point about −50.8 °C and 2.26 atm, critical point about 45.5 °C and 37.6 atm).`,
          indo: {
            stem: r`Data pendekatan $\text{SF}_6$: titik tripel −50 °C pada 2,3 atm; titik kritis 45,6 °C pada 37 atm; menyublim pada −64 °C (1 atm).

Sketsa diagram fasa P–T SF₆ pada sumbu di bawah. Tuliskan daerah padat, cair, gas, fluida superkritis; beri lambang titik tripel (B) dan titik kritis (A).

*Gambar: sumbu kosong, P (atm) vertikal dan T (°C) horizontal.*`,
            answer: r`- **Titik tripel B** pada (−50 °C, 2,3 atm), yaitu **di atas** garis 1 atm.
- **Kurva padat–gas (sublimasi)** naik dari T rendah sampai B; garis 1 atm memotongnya pada −64 °C.
- **Garis padat–cair (leleh)** naik curam dari B, sedikit miring ke kanan atas.
- **Kurva cair–gas (tekanan uap)** dari B sampai **titik kritis A** (45,6 °C, 37 atm), lalu berhenti.
- Daerah: padat di kiri (T rendah), cair di antara garis leleh dan kurva tekanan uap, gas di kanan bawah, **fluida superkritis** di luar A (T > 45,6 °C dan P > 37 atm).`,
            rubric: [
              'Titik tripel B pada −50 °C, 2,3 atm, di atas garis 1 atm, tempat tiga kurva bertemu',
              'Kurva sublimasi melalui (−64 °C, 1 atm); garis leleh curam, miring ke kanan',
              'Kurva tekanan uap dari B dan berakhir di titik kritis A (45,6 °C, 37 atm)',
              'Daerah diberi label: padat (kiri), cair (tengah), gas (kanan bawah), fluida superkritis (di luar A)',
            ],
            hints: [
              r`Plot ketiga titik yang diketahui dulu. Apakah tekanan titik tripel di atas atau di bawah 1 atm?`,
              r`Tiga kurva bertemu di titik tripel: sublimasi, leleh dan tekanan uap. Mana yang berakhir di titik kritis?`,
              r`P tinggi menguntungkan fasa yang lebih rapat, T tinggi menguntungkan gas. Daerah superkritis berada di atas $T_c$ dan $P_c$ sekaligus.`,
            ],
            work: [
              r`Tandai B (−50 °C, 2,3 atm), A (45,6 °C, 37 atm) dan titik (−64 °C, 1 atm).`,
              r`Kurva sublimasi dari T rendah melalui (−64 °C, 1 atm) sampai B.`,
              r`Kurva tekanan uap dari B sampai A, lalu berhenti; garis leleh dari B naik curam, miring ke kanan.`,
              r`Beri label padat (kiri), cair (antara garis leleh dan kurva tekanan uap), gas (kanan bawah), fluida superkritis (kanan atas A).`,
            ],
            explanation: r`Diagram fasa P–T (L12 s47–49) memiliki tiga kurva batas yang bertemu di **titik tripel**.

- **B, titik tripel** (−50 °C, 2,3 atm). Karena 2,3 atm > 1 atm, garis 1 atm lewat **di bawah** B dan memotong **kurva padat–gas (sublimasi)** pada −64 °C, titik sublimasi yang diberikan.
- **Garis padat–cair** naik curam dari B dan sedikit miring ke kanan (padatan lebih rapat daripada cairan, seperti kebanyakan zat dan seperti CO₂, L12 s51; tidak seperti air).
- **Kurva cair–gas** naik dari B dan **berakhir di A, titik kritis** (45,6 °C, 37 atm).
- Daerah: **padat** pada T rendah/P tinggi (kiri), **cair** di antara garis leleh dan kurva tekanan uap, **gas** di bawah kurva sublimasi dan tekanan uap, **fluida superkritis** pada T > 45,6 °C dan P > 37 atm (L12 s52).

Diagram SF₆ mirip diagram CO₂ pada slide (L12 s51): titik tripel di atas 1 atm. **Catatan:** soal sendiri menyatakan data SF₆ ini pendekatan untuk latihan, bukan nilai referensi pasti (nilai sebenarnya dekat: titik tripel sekitar −50,8 °C dan 2,26 atm, titik kritis sekitar 45,5 °C dan 37,6 atm).`,
          },
        },
        {
          id: 'ul26-2f-ii', lecture: 'L12', topic: 'Phase diagrams & supercritical fluids', source: 'past', difficulty: 2,
          past: { paper: P, label: '2F(ii)', points: 2 },
          kind: 'short',
          stem: r`Why does SF₆ sublime, rather than melt, at 1 atm? Give the phase change that occurs when solid SF₆ at −100 °C is heated to 60 °C at 1 atm, and the temperature at which it happens. (Write the reason in your working.)`,
          blanks: [
            { label: 'Phase change', type: 'text', accept: ['sublimation', 'sublimes', 'sublime', 'sublimate', 'solid to gas', 'solid -> gas', 'solid → gas', 'solid-gas', 'menyublim', 'sublimasi', 'padat ke gas', 'padat menjadi gas', 'padat -> gas', 'padat → gas', 'padat-gas'], wrong: [{ match: 'melting', msg: 'At 1 atm the heating line runs below the triple point (2.3 atm), so it never enters the liquid region.' }, { match: 'solid to liquid to gas', msg: 'There is no liquid at 1 atm: the triple-point pressure (2.3 atm) is above 1 atm.' }] },
            { label: 'At T (°C)', type: 'number', accept: ['-64'], unit: '°C', tol: { abs: 1 }, wrong: [{ match: '-50', msg: '−50 °C is the triple-point temperature, at 2.3 atm. At 1 atm the solid–gas curve is crossed at the given sublimation point.' }] },
          ],
          hints: [
            r`Compare 1 atm with the triple-point pressure. Liquid can only exist above the triple-point pressure.`,
            r`Draw a horizontal line at 1 atm from −100 °C to 60 °C. Which curve does it cross? Is 60 °C and 1 atm supercritical?`,
          ],
          work: [
            r`$P_{\text{triple}} = 2.3$ atm > 1 atm, so the 1 atm line lies below the triple point and never enters the liquid region.`,
            r`At −100 °C, 1 atm: solid. Heating crosses the solid–gas curve at −64 °C → **sublimation** (solid → gas).`,
            r`From −64 °C to 60 °C it stays gas; 60 °C > $T_c$ but 1 atm < $P_c$ = 37 atm, so it is a gas, not a supercritical fluid.`,
          ],
          explanation: r`Liquid SF₆ can exist only at pressures **above the triple-point pressure** (2.3 atm). At 1 atm the horizontal line on the phase diagram passes below the triple point, so it goes straight from the solid region into the gas region, crossing the sublimation curve.

Heating solid SF₆ from −100 °C at 1 atm: **solid → gas (sublimation) at −64 °C**; then the gas simply warms up to 60 °C. Although 60 °C is above $T_c = 45.6$ °C, the pressure (1 atm) is far below $P_c = 37$ atm, so it ends as an ordinary gas, not a supercritical fluid. Dry ice (CO₂) behaves the same way (L12 s51). (Data approximate, as the paper notes.)`,
          indo: {
            stem: r`Mengapa SF₆ menyublim, bukan mencair, pada 1 atm? Tuliskan perubahan fasa saat SF₆ padat pada −100 °C dipanaskan hingga 60 °C pada 1 atm, beserta suhunya. (Tulis alasannya di pekerjaanmu.)`,
            labels: ['Perubahan fasa', 'Pada T (°C)'],
            hints: [
              r`Bandingkan 1 atm dengan tekanan titik tripel. Cairan hanya bisa ada di atas tekanan titik tripel.`,
              r`Tarik garis mendatar pada 1 atm dari −100 °C ke 60 °C. Kurva mana yang dilewati? Apakah 60 °C dan 1 atm termasuk superkritis?`,
            ],
            work: [
              r`$P_{\text{tripel}} = 2{,}3$ atm > 1 atm, jadi garis 1 atm berada di bawah titik tripel dan tidak pernah masuk daerah cair.`,
              r`Pada −100 °C, 1 atm: padat. Pemanasan memotong kurva padat–gas pada −64 °C → **sublimasi** (padat → gas).`,
              r`Dari −64 °C sampai 60 °C tetap gas; 60 °C > $T_c$ tetapi 1 atm < $P_c$ = 37 atm, jadi gas biasa, bukan fluida superkritis.`,
            ],
            explanation: r`SF₆ cair hanya dapat ada pada tekanan **di atas tekanan titik tripel** (2,3 atm). Pada 1 atm, garis mendatar pada diagram fasa lewat di bawah titik tripel, sehingga langsung berpindah dari daerah padat ke daerah gas, memotong kurva sublimasi.

Memanaskan SF₆ padat dari −100 °C pada 1 atm: **padat → gas (sublimasi) pada −64 °C**; lalu gas hanya bertambah panas sampai 60 °C. Walaupun 60 °C di atas $T_c = 45{,}6$ °C, tekanannya (1 atm) jauh di bawah $P_c = 37$ atm, sehingga berakhir sebagai gas biasa, bukan fluida superkritis. Es kering (CO₂) berperilaku sama (L12 s51). (Data merupakan pendekatan, sesuai catatan soal.)`,
          },
        },
      ],
    },
    /* ───────────────────────── Problem 3 ───────────────────────── */
    {
      n: 3, points: 18,
      intro: r`**Molecular orbitals and atomic orbitals.**`,
      introId: r`**Orbital Molekul dan Orbital Atom.**`,
      parts: [
        {
          id: 'ul26-3a', lecture: 'L10', topic: 'MO theory', source: 'past', difficulty: 2,
          past: { paper: P, label: '3A', points: 6 },
          kind: 'short',
          stem: r`Write the MO electron configuration of $\text{O}_2$ (order: σ2s < σ*2s < σ2p$_z$ < π2p < π*2p < σ*2p$_z$). Then, for $\text{O}_2$, $\text{O}_2^+$, $\text{O}_2^-$ and $\text{O}_2^{2-}$, give the number of electrons in π*2p, the bond order and the magnetic behaviour.`,
          blanks: [
            { label: 'O₂: e⁻ in π*', ...int(2) },
            { label: 'O₂: bond order', ...bo(2) },
            { label: 'O₂: magnetism', ...para([{ match: 'diamagnetic', msg: 'The Lewis structure O=O suggests all electrons paired, but MO theory puts the two π* electrons in separate π* orbitals (Hund): 2 unpaired.' }]) },
            { label: 'O₂⁺: e⁻ in π*', ...int(1, [{ match: '3', msg: 'A positive charge removes an electron: O₂⁺ has one fewer π* electron than O₂.' }]) },
            { label: 'O₂⁺: bond order', ...bo(2.5, [{ match: '1.5', msg: 'Removing an antibonding electron raises the bond order.' }]) },
            { label: 'O₂⁺: magnetism', ...para() },
            { label: 'O₂⁻: e⁻ in π*', ...int(3) },
            { label: 'O₂⁻: bond order', ...bo(1.5) },
            { label: 'O₂⁻: magnetism', ...para([{ match: 'diamagnetic', msg: 'Three π* electrons in two orbitals: one orbital is paired, the other still has one unpaired electron.' }]) },
            { label: 'O₂²⁻: e⁻ in π*', ...int(4) },
            { label: 'O₂²⁻: bond order', ...bo(1) },
            { label: 'O₂²⁻: magnetism', ...dia([{ match: 'paramagnetic', msg: 'Four π* electrons fill both π* orbitals completely: no unpaired electrons.' }]) },
          ],
          hints: [
            r`O₂ has 12 valence electrons (16 in total). Fill the MOs in the order given, two per orbital, Hund's rule for the two degenerate π* orbitals.`,
            r`Bond order = (bonding e⁻ − antibonding e⁻)/2. Each extra electron goes into π* (antibonding); each removed one comes out of π*.`,
            r`Paramagnetic = at least one unpaired electron.`,
          ],
          work: [
            r`O₂ (12 valence e⁻): $(\sigma2s)^2(\sigma^*2s)^2(\sigma2p_z)^2(\pi2p)^4(\pi^*2p)^2$.`,
            r`Bonding 8, antibonding 4 → bond order $(8 - 4)/2 = 2$; the 2 π* electrons are unpaired → paramagnetic.`,
            r`O₂⁺: π* 1 → $(8 - 3)/2 = 2.5$, paramagnetic. O₂⁻: π* 3 → $(8 - 5)/2 = 1.5$, paramagnetic.`,
            r`O₂²⁻: π* 4 → $(8 - 6)/2 = 1$, all paired → diamagnetic.`,
          ],
          explanation: r`For O₂ and F₂ the σ2p$_z$ MO lies **below** π2p (L10 s114, s117). O₂ has 12 valence electrons:

$$\text{O}_2:\ (\sigma2s)^2(\sigma^*2s)^2(\sigma2p_z)^2(\pi2p)^4(\pi^*2p)^2$$

(with the 1s core: $(\sigma1s)^2(\sigma^*1s)^2$ in front, 16 e⁻; the printed key's $(10-6)/2$ counts those too and gives the same bond order). The two π* electrons occupy the two degenerate π* orbitals singly (Hund), so O₂ is **paramagnetic** with 2 unpaired spins, which a Lewis structure cannot show (L10 s124).

| Species | e⁻ in π*2p | Bond order | Magnetism |
|---|---|---|---|
| O₂⁺ | 1 | (8 − 3)/2 = **2.5** | paramagnetic (1 unpaired) |
| O₂ | 2 | (8 − 4)/2 = **2** | paramagnetic (2 unpaired) |
| O₂⁻ | 3 | (8 − 5)/2 = **1.5** | paramagnetic (1 unpaired) |
| O₂²⁻ | 4 | (8 − 6)/2 = **1** | diamagnetic |

This matches the slide "Your Turn" (L10 s132): O₂, O₂⁺, O₂⁻ have bond orders 2, 2½, 1½.`,
          indo: {
            stem: r`Tuliskan konfigurasi elektron MO $\text{O}_2$ (urutan: σ2s < σ*2s < σ2p$_z$ < π2p < π*2p < σ*2p$_z$). Hitung orde ikatan dan tentukan kemagnetan $\text{O}_2$, $\text{O}_2^+$, $\text{O}_2^-$, $\text{O}_2^{2-}$ (lengkapi juga jumlah elektron di π*2p).`,
            labels: ['O₂: e⁻ di π*', 'O₂: orde ikatan', 'O₂: kemagnetan', 'O₂⁺: e⁻ di π*', 'O₂⁺: orde ikatan', 'O₂⁺: kemagnetan', 'O₂⁻: e⁻ di π*', 'O₂⁻: orde ikatan', 'O₂⁻: kemagnetan', 'O₂²⁻: e⁻ di π*', 'O₂²⁻: orde ikatan', 'O₂²⁻: kemagnetan'],
            hints: [
              r`O₂ punya 12 elektron valensi (16 total). Isi MO sesuai urutan, dua per orbital, aturan Hund untuk dua orbital π* yang setara.`,
              r`Orde ikatan = (e⁻ ikatan − e⁻ antiikatan)/2. Tiap elektron tambahan masuk π* (antiikatan); tiap elektron yang dilepas keluar dari π*.`,
              r`Paramagnetik = minimal satu elektron tak berpasangan.`,
            ],
            work: [
              r`O₂ (12 e⁻ valensi): $(\sigma2s)^2(\sigma^*2s)^2(\sigma2p_z)^2(\pi2p)^4(\pi^*2p)^2$.`,
              r`Ikatan 8, antiikatan 4 → orde $(8 - 4)/2 = 2$; 2 elektron π* tak berpasangan → paramagnetik.`,
              r`O₂⁺: π* 1 → $(8 - 3)/2 = 2{,}5$, paramagnetik. O₂⁻: π* 3 → $(8 - 5)/2 = 1{,}5$, paramagnetik.`,
              r`O₂²⁻: π* 4 → $(8 - 6)/2 = 1$, semua berpasangan → diamagnetik.`,
            ],
            explanation: r`Untuk O₂ dan F₂, MO σ2p$_z$ berada **di bawah** π2p (L10 s114, s117). O₂ punya 12 elektron valensi:

$$\text{O}_2:\ (\sigma2s)^2(\sigma^*2s)^2(\sigma2p_z)^2(\pi2p)^4(\pi^*2p)^2$$

(dengan inti 1s: $(\sigma1s)^2(\sigma^*1s)^2$ di depan, 16 e⁻; kunci menulis $(10-6)/2$ yang ikut menghitungnya dan hasilnya sama). Dua elektron π* menempati dua orbital π* yang setara secara terpisah (Hund), sehingga O₂ **paramagnetik** dengan 2 spin tak berpasangan, hal yang tidak terlihat dari struktur Lewis (L10 s124).

| Spesi | e⁻ di π*2p | Orde ikatan | Kemagnetan |
|---|---|---|---|
| O₂⁺ | 1 | (8 − 3)/2 = **2,5** | paramagnetik (1 tak berpasangan) |
| O₂ | 2 | (8 − 4)/2 = **2** | paramagnetik (2 tak berpasangan) |
| O₂⁻ | 3 | (8 − 5)/2 = **1,5** | paramagnetik (1 tak berpasangan) |
| O₂²⁻ | 4 | (8 − 6)/2 = **1** | diamagnetik |

Sesuai "Your Turn" pada slide (L10 s132): orde ikatan O₂, O₂⁺, O₂⁻ adalah 2, 2½, 1½.`,
          },
        },
        {
          id: 'ul26-3b', lecture: 'L10', topic: 'MO theory', source: 'past', difficulty: 1,
          past: { paper: P, label: '3B', points: 2 },
          kind: 'order',
          stem: r`Rank $\text{O}_2$, $\text{O}_2^+$, $\text{O}_2^-$, $\text{O}_2^{2-}$ from the shortest bond to the longest, with your reasoning.`,
          items: ['O₂', 'O₂⁺', 'O₂⁻', 'O₂²⁻'], answer: [1, 0, 2, 3], ends: ['shortest bond', 'longest bond'],
          hints: [
            r`Use the bond orders from part A.`,
            r`Higher bond order → shorter and stronger bond (L10 s131).`,
          ],
          work: [
            r`Bond orders: O₂⁺ 2.5, O₂ 2, O₂⁻ 1.5, O₂²⁻ 1.`,
            r`Higher bond order → shorter bond: O₂⁺ < O₂ < O₂⁻ < O₂²⁻.`,
          ],
          explanation: r`As bond order increases, bond length decreases and bond energy increases (L10 s131, shown there for NO⁺/NO/NO⁻). From part A the bond orders are O₂⁺ 2.5 > O₂ 2 > O₂⁻ 1.5 > O₂²⁻ 1, so the bond lengths are

$$\text{O}_2^+ < \text{O}_2 < \text{O}_2^- < \text{O}_2^{2-}.$$

Each electron added goes into an antibonding π* orbital, weakening and lengthening the O–O bond. (Measured: about 112, 121, 133 and 149 pm.)`,
          indo: {
            stem: r`Urutkan $\text{O}_2$, $\text{O}_2^+$, $\text{O}_2^-$, $\text{O}_2^{2-}$ dari panjang ikatan terpendek ke terpanjang, beserta alasannya.`,
            ends: ['ikatan terpendek', 'ikatan terpanjang'],
            hints: [
              r`Gunakan orde ikatan dari bagian A.`,
              r`Orde ikatan makin besar → ikatan makin pendek dan kuat (L10 s131).`,
            ],
            work: [
              r`Orde ikatan: O₂⁺ 2,5, O₂ 2, O₂⁻ 1,5, O₂²⁻ 1.`,
              r`Orde makin besar → ikatan makin pendek: O₂⁺ < O₂ < O₂⁻ < O₂²⁻.`,
            ],
            explanation: r`Makin besar orde ikatan, makin pendek panjang ikatan dan makin besar energi ikatannya (L10 s131, ditunjukkan untuk NO⁺/NO/NO⁻). Dari bagian A, orde ikatan O₂⁺ 2,5 > O₂ 2 > O₂⁻ 1,5 > O₂²⁻ 1, sehingga panjang ikatan

$$\text{O}_2^+ < \text{O}_2 < \text{O}_2^- < \text{O}_2^{2-}.$$

Setiap elektron tambahan masuk ke orbital antiikatan π*, sehingga ikatan O–O makin lemah dan panjang. (Hasil pengukuran: sekitar 112, 121, 133 dan 149 pm.)`,
          },
        },
        {
          id: 'ul26-3c', lecture: 'L10', topic: 'MO theory', source: 'past', difficulty: 2,
          past: { paper: P, label: '3C', points: 4 },
          kind: 'short',
          stem: r`Compare NO and $\text{NO}^+$ (the MO diagram is similar to N₂/CO): bond order, magnetic behaviour, and which has the stronger bond.`,
          blanks: [
            { label: 'NO: bond order', ...bo(2.5, [{ match: '3', msg: 'NO has 11 valence electrons: the 11th goes into π*, lowering the bond order below 3.' }]) },
            { label: 'NO: magnetism', ...para([{ match: 'diamagnetic', msg: 'NO has an odd number of electrons (11 valence): at least one must be unpaired.' }]) },
            { label: 'NO⁺: bond order', ...bo(3, [{ match: '2', msg: 'Removing an electron from NO takes it out of π* (antibonding), so the bond order goes up, not down.' }]) },
            { label: 'NO⁺: magnetism', ...dia() },
            { label: 'Stronger bond', type: 'formula', accept: ['NO+', 'NO^+', 'NO⁺'], wrong: [{ match: 'NO', msg: 'NO⁺ has the higher bond order (3 vs 2.5): its bond is shorter and stronger.' }] },
          ],
          hints: [
            r`Count valence electrons: N 5 + O 6 = 11 for NO; NO⁺ has one fewer.`,
            r`Fill the MOs: the first 10 valence electrons fill σ2s, σ*2s, π2p and σ2p. Where does the 11th go?`,
            r`Higher bond order → shorter, stronger bond (L10 s131).`,
          ],
          work: [
            r`NO, 11 valence e⁻: $(\sigma2s)^2(\sigma^*2s)^2(\pi2p)^4(\sigma2p)^2(\pi^*2p)^1$ → bond order $(8 - 3)/2 = 2.5$; 1 unpaired → paramagnetic.`,
            r`NO⁺, 10 valence e⁻: π* empty → bond order $(8 - 2)/2 = 3$; all paired → diamagnetic (isoelectronic with N₂).`,
            r`NO⁺ has the higher bond order → shorter and stronger bond.`,
          ],
          explanation: r`NO has $5 + 6 = 11$ valence electrons; NO⁺ has 10 (isoelectronic with N₂ and CO).

| | NO | NO⁺ |
|---|---|---|
| valence e⁻ | 11 | 10 |
| π*2p | 1 | 0 |
| bond order | (8 − 3)/2 = **2.5** | (8 − 2)/2 = **3** |
| magnetism | **paramagnetic** (1 unpaired) | **diamagnetic** |

**NO⁺ has the stronger (and shorter) bond**: removing the antibonding π* electron raises the bond order. The slides give the data: NO⁺ 106 pm, 1025 kJ/mol; NO 115 pm, 630 kJ/mol (L10 s129–131).

Note on ordering: the paper says the diagram is "similar to N₂/CO" (π2p below σ2p). Slide s129 actually draws NO with σ2p below π2p ("experiment shows that σ2p is lower"). The ordering of σ2p and π2p does not change the bond order or the magnetism here, since both are full in NO and NO⁺.`,
          indo: {
            stem: r`Bandingkan NO dan $\text{NO}^+$ (diagram MO mirip N₂/CO): orde ikatan, kemagnetan, dan mana yang ikatannya lebih kuat.`,
            labels: ['NO: orde ikatan', 'NO: kemagnetan', 'NO⁺: orde ikatan', 'NO⁺: kemagnetan', 'Ikatan lebih kuat'],
            hints: [
              r`Hitung elektron valensi: N 5 + O 6 = 11 untuk NO; NO⁺ satu lebih sedikit.`,
              r`Isi MO: 10 elektron valensi pertama mengisi σ2s, σ*2s, π2p dan σ2p. Ke mana elektron ke-11?`,
              r`Orde ikatan makin besar → ikatan makin pendek dan kuat (L10 s131).`,
            ],
            work: [
              r`NO, 11 e⁻ valensi: $(\sigma2s)^2(\sigma^*2s)^2(\pi2p)^4(\sigma2p)^2(\pi^*2p)^1$ → orde $(8 - 3)/2 = 2{,}5$; 1 tak berpasangan → paramagnetik.`,
              r`NO⁺, 10 e⁻ valensi: π* kosong → orde $(8 - 2)/2 = 3$; semua berpasangan → diamagnetik (isoelektronik dengan N₂).`,
              r`NO⁺ orde ikatannya lebih besar → ikatan lebih pendek dan kuat.`,
            ],
            explanation: r`NO memiliki $5 + 6 = 11$ elektron valensi; NO⁺ memiliki 10 (isoelektronik dengan N₂ dan CO).

| | NO | NO⁺ |
|---|---|---|
| e⁻ valensi | 11 | 10 |
| π*2p | 1 | 0 |
| orde ikatan | (8 − 3)/2 = **2,5** | (8 − 2)/2 = **3** |
| kemagnetan | **paramagnetik** (1 tak berpasangan) | **diamagnetik** |

**Ikatan NO⁺ lebih kuat (dan lebih pendek)**: melepas elektron π* antiikatan menaikkan orde ikatan. Data slide: NO⁺ 106 pm, 1025 kJ/mol; NO 115 pm, 630 kJ/mol (L10 s129–131).

Catatan urutan: soal menyebut diagramnya "mirip N₂/CO" (π2p di bawah σ2p). Slide s129 justru menggambar NO dengan σ2p di bawah π2p ("eksperimen menunjukkan σ2p lebih rendah"). Urutan σ2p dan π2p tidak mengubah orde ikatan maupun kemagnetan di sini, karena keduanya terisi penuh pada NO dan NO⁺.`,
          },
        },
        {
          id: 'ul26-3d', lecture: 'L10', topic: 'MO theory', source: 'past', difficulty: 2,
          past: { paper: P, label: '3D', points: 3 },
          kind: 'open',
          stem: r`Draw how σ2p$_z$, σ*2p$_z$ and π2p$_x$ form from the overlap of 2p atomic orbitals (show the phase signs and the nodal planes).`,
          answer: r`- **σ2p$_z$**: two 2p$_z$ orbitals pointing at each other along the internuclear (z) axis, **end-on (head-on)**, with the facing lobes **in phase** (same sign): electron density builds up between the nuclei; **no nodal plane between the nuclei**.
- **σ*2p$_z$**: the same end-on overlap with the facing lobes **out of phase** (opposite signs): a **nodal plane between the nuclei, perpendicular to the axis**; density is pushed outward.
- **π2p$_x$**: two parallel 2p$_x$ orbitals overlapping **side-by-side**, in phase above and below the axis: two lobes of density, one above and one below the axis, and a **nodal plane containing the internuclear axis** (the yz plane).`,
          rubric: [
            'σ2p_z: head-on overlap along the bond axis, facing lobes in phase, no node between the nuclei',
            'σ*2p_z: head-on overlap with opposite phases; nodal plane between the nuclei, perpendicular to the axis',
            'π2p_x: side-by-side overlap of parallel p_x orbitals, in phase; density above and below the axis',
            'π2p_x has a nodal plane that contains the internuclear axis',
          ],
          hints: [
            r`"σ" means the density is symmetric around the bond axis; "π" means it lies above and below the axis.`,
            r`Bonding = matching phases where the orbitals overlap; antibonding = opposite phases there, which creates an extra node.`,
          ],
          work: [
            r`σ2p$_z$: + lobe of one p$_z$ meets + lobe of the other, end-on → a sausage of density between the nuclei.`,
            r`σ*2p$_z$: + meets −, end-on → node between the nuclei, perpendicular to z.`,
            r`π2p$_x$: parallel p$_x$, side-by-side, + over +, − under − → density above and below; nodal plane = plane containing the z axis.`,
          ],
          explanation: r`2p orbitals can overlap in two ways (L10 s110–113):

1. **Head-on (end-on) along the bond axis** (z) gives σ MOs.
   - **σ2p$_z$** (bonding): the lobes that face each other have the **same phase**, so their waves add and electron density concentrates between the nuclei. There is **no nodal plane between the nuclei** (the outer lobes keep the nodes of the original p orbitals, at the nuclei).
   - **σ*2p$_z$** (antibonding): the facing lobes have **opposite phases** and cancel, giving an **extra nodal plane between the nuclei, perpendicular to the bond axis**; density is pushed to the outsides.
2. **Side-by-side** overlap of parallel p$_x$ (or p$_y$) orbitals gives π MOs.
   - **π2p$_x$** (bonding): + overlaps + above the axis and − overlaps − below it, giving two regions of density, one above and one below the axis, with a **nodal plane containing the internuclear axis**. (π*2p$_x$ would have this node plus a second one between the nuclei.)

Draw each MO with the two atomic orbitals on the left/right, the MO in the middle, the phases marked (+/− or shading), and the nodal planes as dashed lines.`,
          indo: {
            stem: r`Gambarkan pembentukan σ2p$_z$, σ*2p$_z$, dan π2p$_x$ dari tumpang tindih orbital atom 2p (tunjukkan tanda fasa dan bidang simpul).`,
            answer: r`- **σ2p$_z$**: dua orbital 2p$_z$ saling berhadapan sepanjang sumbu antar inti (z), tumpang tindih **ujung-ke-ujung**, cuping yang berhadapan **sefasa**: kerapatan elektron menumpuk di antara inti; **tidak ada bidang simpul di antara inti**.
- **σ*2p$_z$**: tumpang tindih ujung-ke-ujung dengan cuping berhadapan **berlawanan fasa**: ada **bidang simpul di antara inti, tegak lurus sumbu**; kerapatan terdorong ke luar.
- **π2p$_x$**: dua orbital 2p$_x$ sejajar tumpang tindih **sisi-ke-sisi**, sefasa di atas dan di bawah sumbu: dua daerah kerapatan, di atas dan di bawah sumbu, dengan **bidang simpul yang memuat sumbu antar inti** (bidang yz).`,
            rubric: [
              'σ2p_z: tumpang tindih ujung-ke-ujung sepanjang sumbu ikatan, cuping berhadapan sefasa, tanpa simpul di antara inti',
              'σ*2p_z: ujung-ke-ujung dengan fasa berlawanan; bidang simpul di antara inti, tegak lurus sumbu',
              'π2p_x: tumpang tindih sisi-ke-sisi orbital p_x sejajar, sefasa; kerapatan di atas dan di bawah sumbu',
              'π2p_x memiliki bidang simpul yang memuat sumbu antar inti',
            ],
            hints: [
              r`"σ" berarti kerapatan simetris terhadap sumbu ikatan; "π" berarti kerapatan berada di atas dan di bawah sumbu.`,
              r`Ikatan = fasa sama di daerah tumpang tindih; antiikatan = fasa berlawanan di sana, sehingga muncul simpul tambahan.`,
            ],
            work: [
              r`σ2p$_z$: cuping + satu p$_z$ bertemu cuping + yang lain, ujung-ke-ujung → kerapatan di antara inti.`,
              r`σ*2p$_z$: + bertemu −, ujung-ke-ujung → simpul di antara inti, tegak lurus z.`,
              r`π2p$_x$: p$_x$ sejajar, sisi-ke-sisi, + di atas +, − di bawah − → kerapatan di atas dan di bawah; bidang simpul = bidang yang memuat sumbu z.`,
            ],
            explanation: r`Orbital 2p dapat bertumpang tindih dengan dua cara (L10 s110–113):

1. **Ujung-ke-ujung sepanjang sumbu ikatan** (z) menghasilkan MO σ.
   - **σ2p$_z$** (ikatan): cuping yang berhadapan **sefasa**, gelombangnya saling menguatkan dan kerapatan elektron terkumpul di antara inti. **Tidak ada bidang simpul di antara inti** (cuping luar tetap membawa simpul orbital p asal, di inti).
   - **σ*2p$_z$** (antiikatan): cuping yang berhadapan **berlawanan fasa** dan saling meniadakan, sehingga ada **bidang simpul tambahan di antara inti, tegak lurus sumbu ikatan**; kerapatan terdorong ke luar.
2. **Sisi-ke-sisi** antara orbital p$_x$ (atau p$_y$) yang sejajar menghasilkan MO π.
   - **π2p$_x$** (ikatan): + bertumpang tindih dengan + di atas sumbu dan − dengan − di bawahnya, menghasilkan dua daerah kerapatan di atas dan di bawah sumbu, dengan **bidang simpul yang memuat sumbu antar inti**. (π*2p$_x$ memiliki simpul ini ditambah satu lagi di antara inti.)

Gambar tiap MO dengan dua orbital atom di kiri/kanan, MO di tengah, tanda fasa (+/− atau arsiran), dan bidang simpul sebagai garis putus-putus.`,
          },
        },
        {
          id: 'ul26-3e', lecture: 'L7', topic: 'Quantum numbers', source: 'past', difficulty: 1,
          past: { paper: P, label: '3E', points: 3 },
          kind: 'short',
          stem: r`Which sets of quantum numbers $(n, l, m_l)$ are impossible? Give reasons, and name the subshell for those that are possible: (i) (2, 2, 0); (ii) (3, 1, −1); (iii) (4, 3, +3); (iv) (3, 0, +1). (Type the subshell, e.g. 3d, or "impossible".)`,
          blanks: [
            { label: '(i) (2, 2, 0)', type: 'text', accept: IMPOSSIBLE, wrong: [{ match: '2d', msg: 'There is no 2d: l can be at most n − 1 = 1 for n = 2.' }] },
            { label: '(ii) (3, 1, −1)', type: 'text', accept: ['3p'], wrong: [{ match: 'impossible', msg: 'n = 3 allows l = 0, 1, 2; l = 1 allows m_l = −1, 0, +1. This set is fine.' }] },
            { label: '(iii) (4, 3, +3)', type: 'text', accept: ['4f'], wrong: [{ match: 'impossible', msg: 'n = 4 allows l up to 3, and l = 3 allows m_l from −3 to +3. This set is fine.' }, { match: '4d', msg: 'l = 3 is an f subshell (l = 0 s, 1 p, 2 d, 3 f).' }] },
            { label: '(iv) (3, 0, +1)', type: 'text', accept: IMPOSSIBLE, wrong: [{ match: '3s', msg: 'l = 0 (s) allows only m_l = 0, so m_l = +1 is impossible.' }] },
          ],
          hints: [
            r`Rules: $l = 0, 1, \ldots, n-1$; $m_l = -l, \ldots, 0, \ldots, +l$.`,
            r`Letters: $l$ = 0 s, 1 p, 2 d, 3 f.`,
          ],
          work: [
            r`(i) $n = 2$ → $l \le 1$, so $l = 2$ is impossible.`,
            r`(ii) $l = 1$ ≤ 2 and $m_l = -1$ allowed → 3p.`,
            r`(iii) $l = 3$ ≤ 3 and $m_l = +3$ allowed → 4f.`,
            r`(iv) $l = 0$ → only $m_l = 0$; $m_l = +1$ is impossible.`,
          ],
          explanation: r`Allowed values (L7 s34): $l = 0 \ldots n-1$ and $m_l = -l \ldots +l$.

| Set | Verdict | Reason / subshell |
|---|---|---|
| (i) (2, 2, 0) | **impossible** | for $n = 2$, $l_{max} = n - 1 = 1$ |
| (ii) (3, 1, −1) | possible | **3p** |
| (iii) (4, 3, +3) | possible | **4f** ($m_l$ up to +3) |
| (iv) (3, 0, +1) | **impossible** | $l = 0$ allows only $m_l = 0$ |`,
          indo: {
            stem: r`Manakah set bilangan kuantum $(n, l, m_l)$ yang tidak mungkin? Beri alasan dan sebutkan subkulit yang mungkin: (i) (2, 2, 0); (ii) (3, 1, −1); (iii) (4, 3, +3); (iv) (3, 0, +1). (Ketik subkulit, mis. 3d, atau "tidak mungkin".)`,
            labels: ['(i) (2, 2, 0)', '(ii) (3, 1, −1)', '(iii) (4, 3, +3)', '(iv) (3, 0, +1)'],
            hints: [
              r`Aturan: $l = 0, 1, \ldots, n-1$; $m_l = -l, \ldots, 0, \ldots, +l$.`,
              r`Huruf: $l$ = 0 s, 1 p, 2 d, 3 f.`,
            ],
            work: [
              r`(i) $n = 2$ → $l \le 1$, jadi $l = 2$ tidak mungkin.`,
              r`(ii) $l = 1$ ≤ 2 dan $m_l = -1$ boleh → 3p.`,
              r`(iii) $l = 3$ ≤ 3 dan $m_l = +3$ boleh → 4f.`,
              r`(iv) $l = 0$ → hanya $m_l = 0$; $m_l = +1$ tidak mungkin.`,
            ],
            explanation: r`Nilai yang diizinkan (L7 s34): $l = 0 \ldots n-1$ dan $m_l = -l \ldots +l$.

| Set | Hasil | Alasan / subkulit |
|---|---|---|
| (i) (2, 2, 0) | **tidak mungkin** | untuk $n = 2$, $l_{maks} = n - 1 = 1$ |
| (ii) (3, 1, −1) | mungkin | **3p** |
| (iii) (4, 3, +3) | mungkin | **4f** ($m_l$ sampai +3) |
| (iv) (3, 0, +1) | **tidak mungkin** | $l = 0$ hanya membolehkan $m_l = 0$ |`,
          },
        },
      ],
    },
    /* ───────────────────────── Problem 4 ───────────────────────── */
    {
      n: 4, points: 16,
      intro: r`**Emission spectra; paramagnetic and diamagnetic.** A one-electron, hydrogen-like species (gas phase) emits a spectral line from the electron transition $n = 3 \to n = 2$, with wavelength 41.0 nm.`,
      introId: r`**Spektrum Emisi, Paramagnetik dan Diamagnetik.** Suatu spesi berelektron tunggal mirip atom hidrogen (fase gas) memancarkan garis spektrum akibat transisi elektron $n = 3$ ke $n = 2$ dengan panjang gelombang 41,0 nm.`,
      parts: [
        {
          id: 'ul26-4a', lecture: 'L7', topic: 'Line spectra & Bohr', source: 'past', difficulty: 2,
          past: { paper: P, label: '4A', points: 4 },
          kind: 'numeric', answer: 4, unit: '(Z)', tol: { abs: 0.1 },
          steps: [
            { prompt: r`$1/\lambda$ in cm$^{-1}$`, answer: 2.439e5, unit: 'cm⁻¹', tol: { rel: 0.01 } },
            { prompt: r`$Z^2$`, answer: 16, tol: { rel: 0.02 } },
          ],
          stem: r`Identify the ion. (Enter its atomic number $Z$; name the ion in your working.)`,
          hints: [
            r`Use the printed Rydberg equation with $Z^2$: $n_1 = 2$, $n_2 = 3$.`,
            r`Convert 41.0 nm to cm before taking $1/\lambda$, because $R_H$ is in cm$^{-1}$.`,
            r`Solve for $Z^2$, take the root, and remember the species has only one electron.`,
          ],
          work: [
            r`$\lambda = 41.0\ \text{nm} = 4.10\times10^{-6}\ \text{cm}$, so $1/\lambda = 2.439\times10^{5}\ \text{cm}^{-1}$.`,
            r`$R_H\left(\tfrac14 - \tfrac19\right) = 109678 \times 0.13889 = 15233\ \text{cm}^{-1}$.`,
            r`$Z^2 = \dfrac{2.439\times10^{5}}{15233} = 16.0$, so $Z = 4$.`,
            r`$Z = 4$ is beryllium; one electron left means $\text{Be}^{3+}$.`,
          ],
          explanation: r`For a one-electron ion $\dfrac1\lambda = R_H Z^2\left(\dfrac1{n_1^2} - \dfrac1{n_2^2}\right)$ (L7 s20, with the $Z^2$ factor printed on the paper). With $n_1 = 2$, $n_2 = 3$ and $\lambda = 41.0\ \text{nm} = 4.10\times10^{-6}$ cm:

$$\frac1{4.10\times10^{-6}} = 2.439\times10^{5} = 109678\,Z^2\left(\frac14 - \frac19\right) = 15233\,Z^2$$

$$Z^2 = 16.0 \;\Rightarrow\; Z = 4.$$

Element 4 is beryllium; a beryllium species with a single electron has lost 3: **$\text{Be}^{3+}$**. (For H the same 3 → 2 line is 656 nm; $Z^2 = 16$ shrinks it 16-fold to 41 nm, in the far UV.)`,
          indo: {
            stem: r`Tentukan spesi ion tersebut. (Masukkan nomor atom $Z$; sebutkan ionnya pada pekerjaanmu.)`,
            hints: [
              r`Gunakan persamaan Rydberg di soal, lengkap dengan $Z^2$: $n_1 = 2$, $n_2 = 3$.`,
              r`Ubah 41,0 nm ke cm sebelum menghitung $1/\lambda$, karena $R_H$ dalam cm$^{-1}$.`,
              r`Selesaikan untuk $Z^2$, tarik akarnya, dan ingat spesinya hanya punya satu elektron.`,
            ],
            work: [
              r`$\lambda = 41{,}0\ \text{nm} = 4{,}10\times10^{-6}\ \text{cm}$, sehingga $1/\lambda = 2{,}439\times10^{5}\ \text{cm}^{-1}$.`,
              r`$R_H\left(\tfrac14 - \tfrac19\right) = 109678 \times 0{,}13889 = 15233\ \text{cm}^{-1}$.`,
              r`$Z^2 = \dfrac{2{,}439\times10^{5}}{15233} = 16{,}0$, sehingga $Z = 4$.`,
              r`$Z = 4$ adalah berilium; tersisa satu elektron berarti $\text{Be}^{3+}$.`,
            ],
            explanation: r`Untuk ion berelektron tunggal $\dfrac1\lambda = R_H Z^2\left(\dfrac1{n_1^2} - \dfrac1{n_2^2}\right)$ (L7 s20, dengan faktor $Z^2$ seperti di soal). Dengan $n_1 = 2$, $n_2 = 3$ dan $\lambda = 41{,}0\ \text{nm} = 4{,}10\times10^{-6}$ cm:

$$\frac1{4{,}10\times10^{-6}} = 2{,}439\times10^{5} = 109678\,Z^2\left(\frac14 - \frac19\right) = 15233\,Z^2$$

$$Z^2 = 16{,}0 \;\Rightarrow\; Z = 4.$$

Unsur nomor 4 adalah berilium; spesi berilium dengan satu elektron telah melepas 3 elektron: **$\text{Be}^{3+}$**. (Untuk H, garis 3 → 2 yang sama adalah 656 nm; $Z^2 = 16$ memperpendeknya 16 kali menjadi 41 nm, di daerah UV jauh.)`,
          },
        },
        {
          id: 'ul26-4b', lecture: 'L8', topic: 'Ion configurations', source: 'past', difficulty: 2,
          past: { paper: P, label: '4B', points: 6 },
          kind: 'short',
          stem: r`Write the ground-state electron configuration, the number of unpaired electrons and the magnetic behaviour of $\text{Fe}^{2+}$, $\text{Co}^{3+}$, $\text{Cu}^{+}$ and $\text{Ni}^{2+}$.`,
          blanks: [
            { label: 'Fe²⁺ config', type: 'config', accept: ['[Ar] 3d6'], wrong: [{ match: '[Ar] 3d4 4s2', msg: 'Transition metals lose their 4s electrons first (L8 s21).' }, { match: '[Ar] 3d6 4s2', msg: 'That is neutral Fe. Remove 2 electrons, from 4s first.' }] },
            { label: 'Fe²⁺ unpaired e⁻', ...int(4) },
            { label: 'Fe²⁺ magnetism', ...para() },
            { label: 'Co³⁺ config', type: 'config', accept: ['[Ar] 3d6'], wrong: [{ match: '[Ar] 3d4 4s2', msg: 'Both 4s electrons leave first, then one 3d.' }, { match: '[Ar] 3d5 4s1', msg: 'Both 4s electrons leave first, then one 3d.' }] },
            { label: 'Co³⁺ unpaired e⁻', ...int(4, [{ match: '0', msg: 'For the free ion use Hund’s rule: 6 electrons in five 3d orbitals give 4 unpaired. (Low-spin Co³⁺ is a complex-ion effect, beyond the slides.)' }]) },
            { label: 'Co³⁺ magnetism', ...para() },
            { label: 'Cu⁺ config', type: 'config', accept: ['[Ar] 3d10'], wrong: [{ match: '[Ar] 3d9 4s1', msg: 'Cu is [Ar]3d¹⁰4s¹; Cu⁺ loses the 4s electron.' }, { match: '[Ar] 3d8 4s2', msg: 'Start from the real Cu configuration, [Ar]3d¹⁰4s¹, then remove the 4s electron.' }] },
            { label: 'Cu⁺ unpaired e⁻', ...int(0) },
            { label: 'Cu⁺ magnetism', ...dia() },
            { label: 'Ni²⁺ config', type: 'config', accept: ['[Ar] 3d8'], wrong: [{ match: '[Ar] 3d6 4s2', msg: 'Transition metals lose their 4s electrons first.' }] },
            { label: 'Ni²⁺ unpaired e⁻', ...int(2) },
            { label: 'Ni²⁺ magnetism', ...para() },
          ],
          hints: [
            r`Write the neutral atom first (Fe 26, Co 27, Cu 29 = [Ar]3d¹⁰4s¹, Ni 28).`,
            r`Cations of transition metals lose the 4s electrons first, then 3d (L8 s21).`,
            r`Fill the five 3d boxes by Hund's rule and count the singles.`,
          ],
          work: [
            r`Fe²⁺: [Ar]3d⁶4s² − 2 (4s) = [Ar]3d⁶ → ↑↓ ↑ ↑ ↑ ↑: 4 unpaired, paramagnetic.`,
            r`Co³⁺: [Ar]3d⁷4s² − 2 (4s) − 1 (3d) = [Ar]3d⁶: 4 unpaired, paramagnetic.`,
            r`Cu⁺: [Ar]3d¹⁰4s¹ − 1 (4s) = [Ar]3d¹⁰: 0 unpaired, diamagnetic.`,
            r`Ni²⁺: [Ar]3d⁸4s² − 2 = [Ar]3d⁸ → ↑↓ ↑↓ ↑↓ ↑ ↑: 2 unpaired, paramagnetic.`,
          ],
          explanation: r`Transition-metal ions lose their 4s electrons first, then 3d (L8 s21: Fe → Fe²⁺ [Ar]3d⁶). Then fill the 3d orbitals by Hund's rule.

| Ion | Configuration | Unpaired e⁻ | Magnetism |
|---|---|---|---|
| Fe²⁺ | [Ar]3d⁶ | 4 | paramagnetic |
| Co³⁺ | [Ar]3d⁶ | 4 | paramagnetic (free ion) |
| Cu⁺ | [Ar]3d¹⁰ | 0 | diamagnetic |
| Ni²⁺ | [Ar]3d⁸ | 2 | paramagnetic |

Fe²⁺ and Co³⁺ are isoelectronic (24 electrons). Cu⁺ starts from the exceptional Cu configuration [Ar]3d¹⁰4s¹ and loses the 4s electron, leaving a full 3d¹⁰ subshell.

(Beyond the slides: in many complexes, e.g. [Co(NH₃)₆]³⁺, Co³⁺ is low-spin and diamagnetic. The question is about the free gaseous ion, where Hund's rule applies.)`,
          indo: {
            stem: r`Tuliskan konfigurasi elektron keadaan dasar, jumlah elektron tak berpasangan, dan sifat kemagnetan $\text{Fe}^{2+}$, $\text{Co}^{3+}$, $\text{Cu}^{+}$, dan $\text{Ni}^{2+}$.`,
            labels: ['Konfigurasi Fe²⁺', 'e⁻ tak berpasangan Fe²⁺', 'Kemagnetan Fe²⁺', 'Konfigurasi Co³⁺', 'e⁻ tak berpasangan Co³⁺', 'Kemagnetan Co³⁺', 'Konfigurasi Cu⁺', 'e⁻ tak berpasangan Cu⁺', 'Kemagnetan Cu⁺', 'Konfigurasi Ni²⁺', 'e⁻ tak berpasangan Ni²⁺', 'Kemagnetan Ni²⁺'],
            hints: [
              r`Tulis dulu atom netralnya (Fe 26, Co 27, Cu 29 = [Ar]3d¹⁰4s¹, Ni 28).`,
              r`Kation logam transisi melepas elektron 4s lebih dulu, baru 3d (L8 s21).`,
              r`Isi lima kotak 3d dengan aturan Hund dan hitung elektron tunggalnya.`,
            ],
            work: [
              r`Fe²⁺: [Ar]3d⁶4s² − 2 (4s) = [Ar]3d⁶ → ↑↓ ↑ ↑ ↑ ↑: 4 tak berpasangan, paramagnetik.`,
              r`Co³⁺: [Ar]3d⁷4s² − 2 (4s) − 1 (3d) = [Ar]3d⁶: 4 tak berpasangan, paramagnetik.`,
              r`Cu⁺: [Ar]3d¹⁰4s¹ − 1 (4s) = [Ar]3d¹⁰: 0 tak berpasangan, diamagnetik.`,
              r`Ni²⁺: [Ar]3d⁸4s² − 2 = [Ar]3d⁸ → ↑↓ ↑↓ ↑↓ ↑ ↑: 2 tak berpasangan, paramagnetik.`,
            ],
            explanation: r`Ion logam transisi melepas elektron 4s lebih dulu, baru 3d (L8 s21: Fe → Fe²⁺ [Ar]3d⁶). Lalu isi orbital 3d dengan aturan Hund.

| Ion | Konfigurasi | e⁻ tak berpasangan | Kemagnetan |
|---|---|---|---|
| Fe²⁺ | [Ar]3d⁶ | 4 | paramagnetik |
| Co³⁺ | [Ar]3d⁶ | 4 | paramagnetik (ion bebas) |
| Cu⁺ | [Ar]3d¹⁰ | 0 | diamagnetik |
| Ni²⁺ | [Ar]3d⁸ | 2 | paramagnetik |

Fe²⁺ dan Co³⁺ isoelektronik (24 elektron). Cu⁺ berangkat dari konfigurasi Cu yang menyimpang, [Ar]3d¹⁰4s¹, dan melepas elektron 4s, menyisakan subkulit 3d¹⁰ penuh.

(Di luar slide: dalam banyak kompleks, mis. [Co(NH₃)₆]³⁺, Co³⁺ berspin rendah dan diamagnetik. Soal ini tentang ion bebas fase gas, tempat aturan Hund berlaku.)`,
          },
        },
        {
          id: 'ul26-4c', lecture: 'L7', topic: 'Electron configuration', source: 'past', difficulty: 3,
          past: { paper: P, label: '4C', points: 3 },
          kind: 'short',
          stem: r`Calculate the effective nuclear charge (Slater's rules) felt by one 3d electron in $\text{Fe}^{2+}$.`,
          blanks: [
            {
              label: 'Z_eff', type: 'number', accept: ['6.25', '8'], tol: { abs: 0.05 },
              wrong: [
                { match: '26', msg: 'That is the full nuclear charge Z. Subtract the shielding S by the other electrons.' },
                { match: '2', msg: 'Z_eff is not the ionic charge. Start from Z = 26 and subtract the shielding.' },
                { match: '4.5', msg: 'Under Slater’s rules for a d electron, every electron to the left of the 3d group shields 1.00 (not 0.85).' },
                { match: '7.95', msg: 'Fe²⁺ has six 3d electrons, so a 3d electron is shielded by the other five (5 × 0.35), plus 18 inner electrons.' },
              ],
            },
          ],
          hints: [
            r`(Beyond the slides: the slides treat $Z_{\text{eff}}$ only qualitatively.) $Z_{\text{eff}} = Z - S$, where $S$ is the shielding by the other electrons.`,
            r`Fe²⁺ is [Ar]3d⁶. Slater's rules for a d electron: each other electron in the (3d) group shields 0.35; every electron in groups to its left shields 1.00.`,
            r`How many electrons are inside the 3d group, and how many other 3d electrons are there?`,
          ],
          work: [
            r`Fe²⁺: $Z = 26$, 24 electrons, $[\text{Ar}]\,3d^6$.`,
            r`Other 3d electrons: $5 \times 0.35 = 1.75$.`,
            r`Inner electrons ([Ar] core): $18 \times 1.00 = 18$. So $S = 19.75$.`,
            r`$Z_{\text{eff}} = 26 - 19.75 = 6.25$.`,
          ],
          explanation: r`(Beyond the slides: the slides use $Z_{\text{eff}}$ only qualitatively, for periodic trends. The question asks for Slater's rules explicitly.)

$Z_{\text{eff}} = Z - S$. For one 3d electron of $\text{Fe}^{2+}$ ($[\text{Ar}]3d^6$, $Z = 26$, 24 electrons):

- the other five 3d electrons shield $5 \times 0.35 = 1.75$;
- all 18 electrons of the [Ar] core (groups to the left of 3d) shield fully: $18 \times 1.00 = 18$.

$$S = 19.75,\qquad Z_{\text{eff}} = 26 - 19.75 = \mathbf{6.25}.$$

The simpler model used in this site's L7 notes, "$Z_{\text{eff}} \approx Z - (\text{core electrons})$", ignores shielding within the 3d subshell and gives $26 - 18 = 8$; it is accepted too, but the question asks for Slater's value, 6.25.`,
          indo: {
            stem: r`Hitung muatan inti efektif (aturan Slater) yang dirasakan satu elektron 3d pada $\text{Fe}^{2+}$.`,
            labels: ['Z_eff'],
            hints: [
              r`(Di luar slide: slide hanya membahas $Z_{\text{eff}}$ secara kualitatif.) $Z_{\text{eff}} = Z - S$, dengan $S$ efek perisai oleh elektron lain.`,
              r`Fe²⁺ adalah [Ar]3d⁶. Aturan Slater untuk elektron d: tiap elektron lain di grup (3d) menyumbang 0,35; setiap elektron di grup sebelah kirinya menyumbang 1,00.`,
              r`Berapa elektron di dalam grup 3d, dan berapa elektron 3d lainnya?`,
            ],
            work: [
              r`Fe²⁺: $Z = 26$, 24 elektron, $[\text{Ar}]\,3d^6$.`,
              r`Elektron 3d lain: $5 \times 0{,}35 = 1{,}75$.`,
              r`Elektron dalam (inti [Ar]): $18 \times 1{,}00 = 18$. Jadi $S = 19{,}75$.`,
              r`$Z_{\text{eff}} = 26 - 19{,}75 = 6{,}25$.`,
            ],
            explanation: r`(Di luar slide: slide hanya memakai $Z_{\text{eff}}$ secara kualitatif. Soal meminta aturan Slater secara eksplisit.)

$Z_{\text{eff}} = Z - S$. Untuk satu elektron 3d pada $\text{Fe}^{2+}$ ($[\text{Ar}]3d^6$, $Z = 26$, 24 elektron):

- lima elektron 3d lainnya: $5 \times 0{,}35 = 1{,}75$;
- semua 18 elektron inti [Ar] (grup di kiri 3d) memerisai penuh: $18 \times 1{,}00 = 18$.

$$S = 19{,}75,\qquad Z_{\text{eff}} = 26 - 19{,}75 = \mathbf{6{,}25}.$$

Model sederhana di catatan L7 situs ini, "$Z_{\text{eff}} \approx Z - (\text{elektron inti})$", mengabaikan perisai antar-elektron 3d dan memberi $26 - 18 = 8$; jawaban ini juga diterima, tetapi soal meminta nilai Slater, 6,25.`,
          },
        },
        {
          id: 'ul26-4d', lecture: 'L7', topic: 'Electron configuration', source: 'past', difficulty: 1,
          past: { paper: P, label: '4D', points: 3 },
          kind: 'short',
          stem: r`Why do Cr and Cu deviate from the Aufbau principle? Write the electron configurations of both. (Give the reason in your working.)`,
          blanks: [
            { label: 'Cr', type: 'config', accept: ['[Ar] 3d5 4s1'], wrong: [{ match: '[Ar] 3d4 4s2', msg: 'That is the Aufbau prediction. Cr moves one 4s electron into 3d to get a half-filled d⁵ subshell.' }] },
            { label: 'Cu', type: 'config', accept: ['[Ar] 3d10 4s1'], wrong: [{ match: '[Ar] 3d9 4s2', msg: 'That is the Aufbau prediction. Cu moves one 4s electron into 3d to get a full d¹⁰ subshell.' }] },
          ],
          hints: [
            r`Write the Aufbau prediction first: Cr (24) and Cu (29).`,
            r`Which d-subshell occupancies are especially stable (L8 s21–23)?`,
          ],
          work: [
            r`Aufbau predicts Cr [Ar]3d⁴4s² and Cu [Ar]3d⁹4s².`,
            r`3d and 4s are close in energy; a half-filled (d⁵) or completely filled (d¹⁰) subshell is extra stable.`,
            r`So one 4s electron moves to 3d: Cr [Ar]3d⁵4s¹, Cu [Ar]3d¹⁰4s¹.`,
          ],
          explanation: r`The 4s and 3d orbitals are very close in energy. A **half-filled** ($d^5$) or **completely filled** ($d^{10}$) d subshell is particularly stable (L8 s21–23: "filled and half-filled orbitals are particularly stable"), so promoting one 4s electron into 3d lowers the total energy:

- **Cr** (Z = 24): Aufbau predicts [Ar]3d⁴4s²; actual **[Ar]3d⁵4s¹** (two half-filled subshells).
- **Cu** (Z = 29): Aufbau predicts [Ar]3d⁹4s²; actual **[Ar]3d¹⁰4s¹** (full 3d).

(The extra stability comes mainly from exchange energy: parallel spins in a half-filled or full subshell are favoured, beyond the slides' wording.) Cu's exception is also in the slide Your Turn (L8 s23: Cu [Ar]3d¹⁰4s¹, Cu²⁺ [Ar]3d⁹).`,
          indo: {
            stem: r`Mengapa Cr dan Cu menyimpang dari aturan Aufbau? Tuliskan konfigurasi elektron keduanya. (Tulis alasannya di pekerjaanmu.)`,
            labels: ['Cr', 'Cu'],
            hints: [
              r`Tulis dulu prediksi Aufbau: Cr (24) dan Cu (29).`,
              r`Pengisian subkulit d mana yang sangat stabil (L8 s21–23)?`,
            ],
            work: [
              r`Aufbau memprediksi Cr [Ar]3d⁴4s² dan Cu [Ar]3d⁹4s².`,
              r`3d dan 4s berdekatan energinya; subkulit setengah penuh (d⁵) atau penuh (d¹⁰) lebih stabil.`,
              r`Jadi satu elektron 4s pindah ke 3d: Cr [Ar]3d⁵4s¹, Cu [Ar]3d¹⁰4s¹.`,
            ],
            explanation: r`Orbital 4s dan 3d energinya sangat berdekatan. Subkulit d **setengah penuh** ($d^5$) atau **penuh** ($d^{10}$) sangat stabil (L8 s21–23), sehingga memindahkan satu elektron 4s ke 3d menurunkan energi total:

- **Cr** (Z = 24): Aufbau memprediksi [Ar]3d⁴4s²; sebenarnya **[Ar]3d⁵4s¹** (dua subkulit setengah penuh).
- **Cu** (Z = 29): Aufbau memprediksi [Ar]3d⁹4s²; sebenarnya **[Ar]3d¹⁰4s¹** (3d penuh).

(Kestabilan tambahan ini terutama berasal dari energi pertukaran: spin sejajar dalam subkulit setengah penuh atau penuh lebih disukai; ini di luar kata-kata slide.) Penyimpangan Cu juga ada di Your Turn slide (L8 s23: Cu [Ar]3d¹⁰4s¹, Cu²⁺ [Ar]3d⁹).`,
          },
        },
      ],
    },
    /* ───────────────────────── Problem 5 ───────────────────────── */
    {
      n: 5, points: 14,
      intro: r`**Photon energy.**`,
      introId: r`**Energi Foton.**`,
      parts: [
        {
          id: 'ul26-5a', lecture: 'L7', topic: 'Light & photons', source: 'past', difficulty: 1,
          past: { paper: P, label: '5A', points: 4 },
          kind: 'numeric', answer: 225, unit: 'kJ/mol', tol: { rel: 0.01 },
          steps: [
            { prompt: r`Frequency $\nu$`, answer: 5.64e14, unit: 'Hz', tol: { rel: 0.01 } },
            { prompt: r`Energy of one photon`, answer: 3.74e-19, unit: 'J', tol: { rel: 0.01 } },
          ],
          stem: r`A green laser emits light with $\lambda = 532$ nm. Calculate the frequency, the energy of one photon (J), and the energy of one mole of photons (kJ/mol).`,
          hints: [
            r`$c = \lambda\nu$, with $\lambda$ in metres.`,
            r`$E = h\nu = hc/\lambda$ for one photon; multiply by $N_A$ for a mole, then convert J to kJ.`,
          ],
          work: [
            r`$\nu = \dfrac{c}{\lambda} = \dfrac{3.0\times10^{8}}{532\times10^{-9}} = 5.64\times10^{14}$ Hz.`,
            r`$E = h\nu = 6.63\times10^{-34}\times5.64\times10^{14} = 3.74\times10^{-19}$ J.`,
            r`Per mole: $3.74\times10^{-19}\times6.022\times10^{23} = 2.25\times10^{5}$ J/mol $= 225$ kJ/mol.`,
          ],
          explanation: r`Light travels at $c = \lambda\nu$ and comes in photons of energy $E = h\nu$ (L7 s9, s13).

$$\nu = \frac{3.0\times10^{8}\ \text{m/s}}{532\times10^{-9}\ \text{m}} = 5.64\times10^{14}\ \text{Hz}$$

$$E_{\text{photon}} = h\nu = (6.63\times10^{-34})(5.64\times10^{14}) = 3.74\times10^{-19}\ \text{J}$$

$$E_{\text{mol}} = 3.74\times10^{-19}\times6.022\times10^{23} = 2.25\times10^{5}\ \text{J/mol} = \mathbf{225\ kJ/mol}.$$`,
          indo: {
            stem: r`Laser hijau memancarkan cahaya $\lambda = 532$ nm. Hitung frekuensi, energi satu foton (J), dan energi satu mol foton (kJ·mol⁻¹).`,
            hints: [
              r`$c = \lambda\nu$, dengan $\lambda$ dalam meter.`,
              r`$E = h\nu = hc/\lambda$ untuk satu foton; kalikan $N_A$ untuk satu mol, lalu ubah J ke kJ.`,
            ],
            work: [
              r`$\nu = \dfrac{c}{\lambda} = \dfrac{3{,}0\times10^{8}}{532\times10^{-9}} = 5{,}64\times10^{14}$ Hz.`,
              r`$E = h\nu = 6{,}63\times10^{-34}\times5{,}64\times10^{14} = 3{,}74\times10^{-19}$ J.`,
              r`Per mol: $3{,}74\times10^{-19}\times6{,}022\times10^{23} = 2{,}25\times10^{5}$ J/mol $= 225$ kJ/mol.`,
            ],
            explanation: r`Cahaya merambat dengan $c = \lambda\nu$ dan terdiri atas foton berenergi $E = h\nu$ (L7 s9, s13).

$$\nu = \frac{3{,}0\times10^{8}\ \text{m/s}}{532\times10^{-9}\ \text{m}} = 5{,}64\times10^{14}\ \text{Hz}$$

$$E_{\text{foton}} = h\nu = (6{,}63\times10^{-34})(5{,}64\times10^{14}) = 3{,}74\times10^{-19}\ \text{J}$$

$$E_{\text{mol}} = 3{,}74\times10^{-19}\times6{,}022\times10^{23} = 2{,}25\times10^{5}\ \text{J/mol} = \mathbf{225\ kJ/mol}.$$`,
          },
        },
        {
          id: 'ul26-5b', lecture: 'L7', topic: 'Line spectra & Bohr', source: 'past', difficulty: 1,
          past: { paper: P, label: '5B', points: 4 },
          kind: 'numeric', answer: 486.3, unit: 'nm', tol: { rel: 0.005 },
          steps: [
            { prompt: r`$1/\lambda$ in cm$^{-1}$`, answer: 20565, unit: 'cm⁻¹', tol: { rel: 0.005 } },
            { prompt: r`Photon energy $E = hc\,(1/\lambda)$`, answer: 4.09e-19, unit: 'J', tol: { rel: 0.01 } },
          ],
          stem: r`Calculate the energy and the wavelength of the photon emitted by an H atom in the transition $n = 4 \to n = 2$. In which region of the spectrum is this photon?`,
          hints: [
            r`Rydberg equation with $Z = 1$, $n_1 = 2$, $n_2 = 4$.`,
            r`Convert $1/\lambda$ from cm$^{-1}$ to m$^{-1}$ (× 100) before using $E = hc(1/\lambda)$.`,
            r`Visible light is roughly 400–700 nm.`,
          ],
          work: [
            r`$\dfrac1\lambda = 109678\left(\tfrac14 - \tfrac1{16}\right) = 109678 \times 0.1875 = 20565\ \text{cm}^{-1}$.`,
            r`$E = hc\cdot\dfrac1\lambda = 6.63\times10^{-34}\times3.0\times10^{8}\times2.0565\times10^{6}\ \text{m}^{-1} = 4.09\times10^{-19}$ J.`,
            r`$\lambda = 1/20565 = 4.863\times10^{-5}$ cm $= 486$ nm: visible (blue-green), a Balmer line.`,
          ],
          explanation: r`Rydberg equation (L7 s20–21) with $n_1 = 2$, $n_2 = 4$:

$$\frac1\lambda = 109678\left(\frac14 - \frac1{16}\right) = 20565\ \text{cm}^{-1} \;\Rightarrow\; \lambda = 4.863\times10^{-5}\ \text{cm} = \mathbf{486\ nm}$$

$$E = \frac{hc}{\lambda} = \frac{(6.63\times10^{-34})(3.0\times10^{8})}{486.3\times10^{-9}} = \mathbf{4.09\times10^{-19}\ J}$$

486 nm is in the **visible** region (blue-green): it is the second line of the **Balmer series** ($n_1 = 2$), the blue-green H line on the slide spectrum.`,
          indo: {
            stem: r`Hitung energi dan panjang gelombang foton yang dipancarkan atom H pada transisi $n = 4 \to n = 2$. Di daerah spektrum apa foton ini?`,
            hints: [
              r`Persamaan Rydberg dengan $Z = 1$, $n_1 = 2$, $n_2 = 4$.`,
              r`Ubah $1/\lambda$ dari cm$^{-1}$ ke m$^{-1}$ (× 100) sebelum memakai $E = hc(1/\lambda)$.`,
              r`Cahaya tampak kira-kira 400–700 nm.`,
            ],
            work: [
              r`$\dfrac1\lambda = 109678\left(\tfrac14 - \tfrac1{16}\right) = 109678 \times 0{,}1875 = 20565\ \text{cm}^{-1}$.`,
              r`$E = hc\cdot\dfrac1\lambda = 6{,}63\times10^{-34}\times3{,}0\times10^{8}\times2{,}0565\times10^{6}\ \text{m}^{-1} = 4{,}09\times10^{-19}$ J.`,
              r`$\lambda = 1/20565 = 4{,}863\times10^{-5}$ cm $= 486$ nm: tampak (biru-hijau), garis Balmer.`,
            ],
            explanation: r`Persamaan Rydberg (L7 s20–21) dengan $n_1 = 2$, $n_2 = 4$:

$$\frac1\lambda = 109678\left(\frac14 - \frac1{16}\right) = 20565\ \text{cm}^{-1} \;\Rightarrow\; \lambda = 4{,}863\times10^{-5}\ \text{cm} = \mathbf{486\ nm}$$

$$E = \frac{hc}{\lambda} = \frac{(6{,}63\times10^{-34})(3{,}0\times10^{8})}{486{,}3\times10^{-9}} = \mathbf{4{,}09\times10^{-19}\ J}$$

486 nm berada di daerah **tampak** (biru-hijau): garis kedua **deret Balmer** ($n_1 = 2$).`,
          },
        },
        {
          id: 'ul26-5c', lecture: 'L7', topic: 'Photoelectric effect', source: 'past', difficulty: 2,
          past: { paper: P, label: '5C', points: 4 },
          kind: 'numeric', answer: 6.5e5, unit: 'm/s', tol: { rel: 0.02 },
          steps: [
            { prompt: r`Photon energy at 250 nm`, answer: 7.96e-19, unit: 'J', tol: { rel: 0.01 } },
            { prompt: r`Work function $\Phi$ (from the 330 nm threshold)`, answer: 6.03e-19, unit: 'J', tol: { rel: 0.01 } },
            { prompt: r`Kinetic energy of the ejected electron`, answer: 1.93e-19, unit: 'J', tol: { rel: 0.02 } },
          ],
          stem: r`Light of 250 nm shines on a metal whose threshold wavelength is 330 nm. Calculate the work function of the metal (J), and the kinetic energy and speed of the ejected electrons.`,
          hints: [
            r`The threshold wavelength is the longest wavelength that still ejects electrons: at threshold the photon energy equals the work function, $\Phi = hc/\lambda_0$.`,
            r`Energy balance: $E_{\text{photon}} = \Phi + KE$.`,
            r`$KE = \tfrac12 m_e v^2$, so $v = \sqrt{2KE/m_e}$ with $m_e = 9.11\times10^{-31}$ kg.`,
          ],
          work: [
            r`$E_{\text{photon}} = \dfrac{(6.63\times10^{-34})(3.0\times10^{8})}{250\times10^{-9}} = 7.96\times10^{-19}$ J.`,
            r`$\Phi = \dfrac{hc}{330\times10^{-9}} = 6.03\times10^{-19}$ J.`,
            r`$KE = 7.96\times10^{-19} - 6.03\times10^{-19} = 1.93\times10^{-19}$ J.`,
            r`$v = \sqrt{\dfrac{2(1.93\times10^{-19})}{9.11\times10^{-31}}} = 6.5\times10^{5}$ m/s.`,
          ],
          explanation: r`In the photoelectric effect (L7 s14–16) each photon gives all its energy to one electron: part pays the work function $\Phi$ and the rest becomes kinetic energy.

$$\Phi = \frac{hc}{\lambda_0} = \frac{(6.63\times10^{-34})(3.0\times10^{8})}{330\times10^{-9}} = \mathbf{6.03\times10^{-19}\ J}$$

$$E_{\text{photon}} = \frac{hc}{250\times10^{-9}} = 7.96\times10^{-19}\ \text{J},\qquad KE = 7.96\times10^{-19} - 6.03\times10^{-19} = \mathbf{1.93\times10^{-19}\ J}$$

$$v = \sqrt{\frac{2KE}{m_e}} = \sqrt{\frac{2(1.93\times10^{-19})}{9.11\times10^{-31}}} = \mathbf{6.5\times10^{5}\ m/s}.$$`,
          indo: {
            stem: r`Cahaya 250 nm disinarkan pada logam dengan panjang gelombang ambang (threshold) 330 nm. Hitung fungsi kerja logam (J), energi kinetik, dan kecepatan elektron yang terlepas.`,
            hints: [
              r`Panjang gelombang ambang adalah panjang gelombang terbesar yang masih melepaskan elektron: pada ambang, energi foton sama dengan fungsi kerja, $\Phi = hc/\lambda_0$.`,
              r`Neraca energi: $E_{\text{foton}} = \Phi + KE$.`,
              r`$KE = \tfrac12 m_e v^2$, jadi $v = \sqrt{2KE/m_e}$ dengan $m_e = 9{,}11\times10^{-31}$ kg.`,
            ],
            work: [
              r`$E_{\text{foton}} = \dfrac{(6{,}63\times10^{-34})(3{,}0\times10^{8})}{250\times10^{-9}} = 7{,}96\times10^{-19}$ J.`,
              r`$\Phi = \dfrac{hc}{330\times10^{-9}} = 6{,}03\times10^{-19}$ J.`,
              r`$KE = 7{,}96\times10^{-19} - 6{,}03\times10^{-19} = 1{,}93\times10^{-19}$ J.`,
              r`$v = \sqrt{\dfrac{2(1{,}93\times10^{-19})}{9{,}11\times10^{-31}}} = 6{,}5\times10^{5}$ m/s.`,
            ],
            explanation: r`Pada efek fotolistrik (L7 s14–16) tiap foton memberikan seluruh energinya kepada satu elektron: sebagian untuk fungsi kerja $\Phi$ dan sisanya menjadi energi kinetik.

$$\Phi = \frac{hc}{\lambda_0} = \frac{(6{,}63\times10^{-34})(3{,}0\times10^{8})}{330\times10^{-9}} = \mathbf{6{,}03\times10^{-19}\ J}$$

$$E_{\text{foton}} = 7{,}96\times10^{-19}\ \text{J},\qquad KE = 7{,}96\times10^{-19} - 6{,}03\times10^{-19} = \mathbf{1{,}93\times10^{-19}\ J}$$

$$v = \sqrt{\frac{2KE}{m_e}} = \sqrt{\frac{2(1{,}93\times10^{-19})}{9{,}11\times10^{-31}}} = \mathbf{6{,}5\times10^{5}\ m/s}.$$`,
          },
        },
        {
          id: 'ul26-5d', lecture: 'L7', topic: 'Photoelectric effect', source: 'past', difficulty: 1,
          past: { paper: P, label: '5D', points: 2 },
          kind: 'mcq',
          stem: r`Can 400 nm light eject electrons from the metal in (C)? Explain.`,
          options: [r`Yes, if the light is intense enough`, r`Yes, always`, r`No, whatever the intensity`],
          answer: [2],
          hints: [
            r`Compare 400 nm with the threshold wavelength (330 nm). Longer wavelength means lower photon energy.`,
            r`Does a brighter beam change the energy of each photon?`,
          ],
          work: [
            r`400 nm > 330 nm, so each photon has less energy than the work function.`,
            r`$E = hc/400\ \text{nm} = 4.97\times10^{-19}$ J < $\Phi = 6.03\times10^{-19}$ J.`,
            r`Intensity only changes the number of photons, not their energy → no electrons, at any intensity.`,
          ],
          explanation: r`$E_{\text{photon}}(400\ \text{nm}) = \dfrac{hc}{400\times10^{-9}} = 4.97\times10^{-19}$ J, which is **less than** $\Phi = 6.03\times10^{-19}$ J (400 nm is longer than the 330 nm threshold). One photon is absorbed by one electron, so no single photon can free an electron. Making the light brighter only sends more photons of the same too-small energy: **no electrons are ejected, whatever the intensity** (L7 s14–15, the observation that led Einstein to the photon model).`,
          indo: {
            stem: r`Apakah cahaya 400 nm dapat melepaskan elektron dari logam pada (C)? Jelaskan.`,
            options: [r`Ya, jika cahayanya cukup terang`, r`Ya, selalu`, r`Tidak, berapapun intensitasnya`],
            hints: [
              r`Bandingkan 400 nm dengan panjang gelombang ambang (330 nm). Panjang gelombang lebih besar berarti energi foton lebih kecil.`,
              r`Apakah berkas yang lebih terang mengubah energi tiap foton?`,
            ],
            work: [
              r`400 nm > 330 nm, jadi energi tiap foton lebih kecil daripada fungsi kerja.`,
              r`$E = hc/400\ \text{nm} = 4{,}97\times10^{-19}$ J < $\Phi = 6{,}03\times10^{-19}$ J.`,
              r`Intensitas hanya mengubah jumlah foton, bukan energinya → tidak ada elektron, berapapun intensitasnya.`,
            ],
            explanation: r`$E_{\text{foton}}(400\ \text{nm}) = \dfrac{hc}{400\times10^{-9}} = 4{,}97\times10^{-19}$ J, **lebih kecil** daripada $\Phi = 6{,}03\times10^{-19}$ J (400 nm lebih panjang daripada ambang 330 nm). Satu foton diserap satu elektron, jadi tidak ada foton yang mampu melepaskan elektron. Cahaya yang lebih terang hanya menambah jumlah foton dengan energi yang sama kecilnya: **tidak ada elektron yang lepas, berapapun intensitasnya** (L7 s14–15).`,
          },
        },
      ],
    },
    /* ───────────────────────── Problem 6 ───────────────────────── */
    {
      n: 6, points: 16,
      intro: r`**Structure of solids (SC, BCC, FCC, binary compounds).**`,
      introId: r`**Struktur Padatan (SC, BCC, FCC, Senyawa Biner).**`,
      parts: [
        {
          id: 'ul26-6a', lecture: 'L12', topic: 'Cubic unit cells', source: 'past', difficulty: 1,
          past: { paper: P, label: '6A', points: 5 },
          kind: 'short',
          stem: r`Complete the table for SC, BCC and FCC: atoms per unit cell, coordination number, the relation between the edge length $a$ and the radius $r$, and the packing efficiency (derive it from $V_{\text{spheres}}/V_{\text{cube}}$).`,
          blanks: [
            { label: 'SC: atoms/cell', ...int(1, [{ match: '8', msg: 'Each corner atom is shared by 8 cells: 8 × ⅛ = 1.' }]) },
            { label: 'SC: CN', ...int(6) },
            { label: 'SC: a vs r', type: 'text', accept: ['a=2r', '2r', 'a = 2r', 'r=a/2', 'a/2', '2r=a'] },
            { label: 'SC: packing (%)', type: 'number', accept: ['52.4'], unit: '%', tol: { abs: 0.6 } },
            { label: 'BCC: atoms/cell', ...int(2, [{ match: '9', msg: 'Corners count ⅛ each: 8 × ⅛ + 1 = 2.' }]) },
            { label: 'BCC: CN', ...int(8) },
            { label: 'BCC: a vs r', type: 'text', accept: ['a=4r/√3', '4r/√3', 'a=4r/sqrt3', 'a=4r/sqrt(3)', '4r/sqrt(3)', '4r/sqrt3', 'a√3=4r', '√3a=4r', '4r=a√3', '4r=√3a', 'r=a√3/4', 'r=√3a/4', 'a=2.31r', '2.31r', 'a=4r/root3', 'a=(4/√3)r', 'a=4/√3r'] },
            { label: 'BCC: packing (%)', type: 'number', accept: ['68.0'], unit: '%', tol: { abs: 0.6 } },
            { label: 'FCC: atoms/cell', ...int(4, [{ match: '14', msg: 'Corners ⅛ each, faces ½ each: 8 × ⅛ + 6 × ½ = 4.' }]) },
            { label: 'FCC: CN', ...int(12) },
            { label: 'FCC: a vs r', type: 'text', accept: ['a=2√2r', '2√2r', 'a=2√2 r', 'a=2r√2', '2r√2', 'a=√8r', 'a=2sqrt2r', 'a=2sqrt(2)r', 'a=2sqrt(2) r', 'a√2=4r', '√2a=4r', '4r=a√2', '4r=√2a', 'a=4r/√2', '4r/√2', 'r=a√2/4', 'r=√2a/4', 'r=a/(2√2)', 'r=a/2√2', 'a=2.83r', '2.83r'] },
            { label: 'FCC: packing (%)', type: 'number', accept: ['74.0'], unit: '%', tol: { abs: 0.6 } },
          ],
          hints: [
            r`Counting: a corner atom is shared by 8 cells (⅛), a face atom by 2 (½), a body-centre atom belongs entirely to the cell.`,
            r`Where do the atoms touch? SC: along an edge; BCC: along the body diagonal ($a\sqrt3$); FCC: along a face diagonal ($a\sqrt2$).`,
            r`Packing = (atoms per cell × $\tfrac43\pi r^3$) / $a^3$, with $a$ written in terms of $r$.`,
          ],
          work: [
            r`SC: $8\times\tfrac18 = 1$; CN 6; touch along edge → $a = 2r$; $\dfrac{\tfrac43\pi r^3}{(2r)^3} = \dfrac\pi6 = 52.4\%$.`,
            r`BCC: $8\times\tfrac18 + 1 = 2$; CN 8; body diagonal $a\sqrt3 = 4r$ → $a = 4r/\sqrt3$; $\dfrac{2\cdot\tfrac43\pi r^3}{(4r/\sqrt3)^3} = \dfrac{\pi\sqrt3}8 = 68.0\%$.`,
            r`FCC: $8\times\tfrac18 + 6\times\tfrac12 = 4$; CN 12; face diagonal $a\sqrt2 = 4r$ → $a = 2\sqrt2\,r$; $\dfrac{4\cdot\tfrac43\pi r^3}{(2\sqrt2\,r)^3} = \dfrac{\pi}{3\sqrt2} = 74.0\%$.`,
          ],
          explanation: r`Edge–radius relations are on L12 s5; atom counting on L12 s14.

| Structure | Atoms/cell | CN | $a$ vs $r$ | Packing efficiency |
|---|---|---|---|---|
| SC | $8\times\tfrac18 = 1$ | 6 | $a = 2r$ | $\dfrac{\tfrac43\pi r^3}{8r^3} = \dfrac\pi6 = 52.4\%$ |
| BCC | $8\times\tfrac18 + 1 = 2$ | 8 | $a = \dfrac{4r}{\sqrt3}$ | $\dfrac{2\cdot\tfrac43\pi r^3}{(4r/\sqrt3)^3} = \dfrac{\pi\sqrt3}{8} = 68.0\%$ |
| FCC | $8\times\tfrac18 + 6\times\tfrac12 = 4$ | 12 | $a = 2\sqrt2\,r$ | $\dfrac{4\cdot\tfrac43\pi r^3}{(2\sqrt2\,r)^3} = \dfrac{\pi}{3\sqrt2} = 74.0\%$ |

In SC the atoms touch along the edge; in BCC along the body diagonal ($a\sqrt3 = 4r$); in FCC along the face diagonal ($a\sqrt2 = 4r$, L12 s25). FCC (cubic close packing) is the densest possible packing of equal spheres (L12 s6–7). (The slides do not tabulate packing efficiencies; the derivation above is the $V_{\text{spheres}}/V_{\text{cube}}$ method the kisi-kisi asks for.)`,
          indo: {
            stem: r`Lengkapi tabel: jumlah atom per sel satuan, bilangan koordinasi, hubungan panjang rusuk $a$ dengan jari-jari $r$, dan efisiensi pengemasan (turunkan dengan $V_{\text{bola}}/V_{\text{kubus}}$) untuk SC, BCC, dan FCC.`,
            labels: ['SC: atom/sel', 'SC: BK', 'SC: a vs r', 'SC: packing (%)', 'BCC: atom/sel', 'BCC: BK', 'BCC: a vs r', 'BCC: packing (%)', 'FCC: atom/sel', 'FCC: BK', 'FCC: a vs r', 'FCC: packing (%)'],
            hints: [
              r`Menghitung: atom di pojok dipakai bersama 8 sel (⅛), di muka oleh 2 sel (½), di pusat badan milik sel itu sepenuhnya.`,
              r`Di mana atom bersentuhan? SC: sepanjang rusuk; BCC: sepanjang diagonal ruang ($a\sqrt3$); FCC: sepanjang diagonal muka ($a\sqrt2$).`,
              r`Packing = (atom per sel × $\tfrac43\pi r^3$) / $a^3$, dengan $a$ dinyatakan dalam $r$.`,
            ],
            work: [
              r`SC: $8\times\tfrac18 = 1$; BK 6; bersentuhan sepanjang rusuk → $a = 2r$; $\dfrac{\tfrac43\pi r^3}{(2r)^3} = \dfrac\pi6 = 52{,}4\%$.`,
              r`BCC: $8\times\tfrac18 + 1 = 2$; BK 8; diagonal ruang $a\sqrt3 = 4r$ → $a = 4r/\sqrt3$; $\dfrac{2\cdot\tfrac43\pi r^3}{(4r/\sqrt3)^3} = \dfrac{\pi\sqrt3}8 = 68{,}0\%$.`,
              r`FCC: $8\times\tfrac18 + 6\times\tfrac12 = 4$; BK 12; diagonal muka $a\sqrt2 = 4r$ → $a = 2\sqrt2\,r$; $\dfrac{4\cdot\tfrac43\pi r^3}{(2\sqrt2\,r)^3} = \dfrac{\pi}{3\sqrt2} = 74{,}0\%$.`,
            ],
            explanation: r`Hubungan rusuk–jari-jari ada di L12 s5; penghitungan atom di L12 s14.

| Struktur | Atom/sel | BK | $a$ vs $r$ | Efisiensi pengemasan |
|---|---|---|---|---|
| SC | $8\times\tfrac18 = 1$ | 6 | $a = 2r$ | $\dfrac\pi6 = 52{,}4\%$ |
| BCC | $8\times\tfrac18 + 1 = 2$ | 8 | $a = \dfrac{4r}{\sqrt3}$ | $\dfrac{\pi\sqrt3}{8} = 68{,}0\%$ |
| FCC | $8\times\tfrac18 + 6\times\tfrac12 = 4$ | 12 | $a = 2\sqrt2\,r$ | $\dfrac{\pi}{3\sqrt2} = 74{,}0\%$ |

Pada SC atom bersentuhan sepanjang rusuk; pada BCC sepanjang diagonal ruang ($a\sqrt3 = 4r$); pada FCC sepanjang diagonal muka ($a\sqrt2 = 4r$, L12 s25). FCC (cubic close packing) adalah susunan bola sama besar yang paling rapat (L12 s6–7). (Slide tidak mentabelkan efisiensi pengemasan; penurunan di atas memakai metode $V_{\text{bola}}/V_{\text{kubus}}$ yang diminta kisi-kisi.)`,
          },
        },
        {
          id: 'ul26-6b', lecture: 'L12', topic: 'Atomic radius & density from unit cells', source: 'past', difficulty: 3,
          past: { paper: P, label: '6B', points: 5 },
          kind: 'numeric', answer: 183.8, unit: 'g/mol', tol: { rel: 0.01 },
          steps: [
            { prompt: r`Plane spacing $d$`, answer: 223.8, unit: 'pm', tol: { rel: 0.005 } },
            { prompt: r`Edge length $a$`, answer: 316.5, unit: 'pm', tol: { rel: 0.005 } },
            { prompt: r`Atomic radius $r$`, answer: 137.0, unit: 'pm', tol: { rel: 0.01 } },
          ],
          stem: r`Cu K$\alpha$ X-rays ($\lambda = 0.15406$ nm) give a first-order diffraction peak from the (110) planes of a BCC metal at $2\theta = 40.26°$. Calculate $d$, the edge length $a$ and the atomic radius. If the density is 19.25 g/cm³, find the molar mass and identify the element (name it in your working).`,
          hints: [
            r`The peak is reported as $2\theta$: halve it before using $n\lambda = 2d\sin\theta$ (and check your calculator is in degrees).`,
            r`(Beyond the slides) For a cubic cell the (110) planes are spaced $d_{110} = a/\sqrt2$. In BCC the atoms touch along the body diagonal: $a\sqrt3 = 4r$.`,
            r`$\rho = \dfrac{Z\,M}{N_A\,a^3}$ with $Z = 2$ for BCC and $a$ in cm.`,
          ],
          work: [
            r`$\theta = 20.13°$; $d = \dfrac{\lambda}{2\sin\theta} = \dfrac{154.06\ \text{pm}}{2\times0.3442} = 223.8$ pm.`,
            r`$a = d\sqrt2 = 316.5$ pm.`,
            r`$r = \dfrac{a\sqrt3}{4} = 137.0$ pm.`,
            r`$a^3 = (3.165\times10^{-8}\ \text{cm})^3 = 3.171\times10^{-23}$ cm³; $M = \dfrac{\rho a^3 N_A}{2} = \dfrac{19.25\times3.171\times10^{-23}\times6.022\times10^{23}}{2} = 183.8$ g/mol → **W** (183.84).`,
          ],
          explanation: r`**Bragg's law** (L12 s20–22), first order, $\theta = 40.26°/2 = 20.13°$:

$$d = \frac{n\lambda}{2\sin\theta} = \frac{154.06\ \text{pm}}{2\sin 20.13°} = \mathbf{223.8\ pm}$$

**Edge length.** (Beyond the slides: the slides do not use Miller indices.) In a cubic lattice the (110) planes are spaced $d_{110} = a/\sqrt{1^2+1^2+0^2} = a/\sqrt2$, so $a = 223.8\sqrt2 = \mathbf{316.5\ pm}$.

**Radius.** In BCC the atoms touch along the body diagonal (L12 s5): $4r = a\sqrt3$, so $r = 316.5\times\sqrt3/4 = \mathbf{137\ pm}$.

**Molar mass.** BCC has 2 atoms per cell:

$$M = \frac{\rho\,a^3 N_A}{2} = \frac{19.25 \times (3.165\times10^{-8})^3 \times 6.022\times10^{23}}{2} = \mathbf{183.8\ g/mol},$$

which matches **tungsten, W** (183.84) in the data list.

(Mind the calculator: the slides' own Bragg example s23 was evidently computed in radians mode; see the note on that slide in Materials.)`,
          indo: {
            stem: r`Sinar-X Cu K$\alpha$ ($\lambda = 0{,}15406$ nm) menghasilkan puncak difraksi orde pertama dari bidang (110) logam BCC pada $2\theta = 40{,}26°$. Hitung $d$, panjang rusuk $a$, dan jari-jari atom. Bila massa jenis 19,25 g·cm⁻³, tentukan massa molar dan unsurnya (sebutkan di pekerjaanmu).`,
            hints: [
              r`Puncak dilaporkan sebagai $2\theta$: bagi dua sebelum memakai $n\lambda = 2d\sin\theta$ (dan pastikan kalkulator dalam mode derajat).`,
              r`(Di luar slide) Untuk sel kubus, jarak bidang (110) adalah $d_{110} = a/\sqrt2$. Pada BCC atom bersentuhan sepanjang diagonal ruang: $a\sqrt3 = 4r$.`,
              r`$\rho = \dfrac{Z\,M}{N_A\,a^3}$ dengan $Z = 2$ untuk BCC dan $a$ dalam cm.`,
            ],
            work: [
              r`$\theta = 20{,}13°$; $d = \dfrac{\lambda}{2\sin\theta} = \dfrac{154{,}06\ \text{pm}}{2\times0{,}3442} = 223{,}8$ pm.`,
              r`$a = d\sqrt2 = 316{,}5$ pm.`,
              r`$r = \dfrac{a\sqrt3}{4} = 137{,}0$ pm.`,
              r`$a^3 = (3{,}165\times10^{-8}\ \text{cm})^3 = 3{,}171\times10^{-23}$ cm³; $M = \dfrac{\rho a^3 N_A}{2} = 183{,}8$ g/mol → **W** (183,84).`,
            ],
            explanation: r`**Hukum Bragg** (L12 s20–22), orde pertama, $\theta = 40{,}26°/2 = 20{,}13°$:

$$d = \frac{n\lambda}{2\sin\theta} = \frac{154{,}06\ \text{pm}}{2\sin 20{,}13°} = \mathbf{223{,}8\ pm}$$

**Panjang rusuk.** (Di luar slide: slide tidak memakai indeks Miller.) Pada kisi kubus, jarak bidang (110) adalah $d_{110} = a/\sqrt{1^2+1^2+0^2} = a/\sqrt2$, sehingga $a = 223{,}8\sqrt2 = \mathbf{316{,}5\ pm}$.

**Jari-jari.** Pada BCC atom bersentuhan sepanjang diagonal ruang (L12 s5): $4r = a\sqrt3$, jadi $r = 316{,}5\times\sqrt3/4 = \mathbf{137\ pm}$.

**Massa molar.** BCC punya 2 atom per sel:

$$M = \frac{\rho\,a^3 N_A}{2} = \frac{19{,}25 \times (3{,}165\times10^{-8})^3 \times 6{,}022\times10^{23}}{2} = \mathbf{183{,}8\ g/mol},$$

cocok dengan **wolfram (tungsten), W** (183,84) pada data.

(Perhatikan kalkulator: contoh Bragg di slide s23 tampaknya dihitung dalam mode radian; lihat catatan slide itu di Materi.)`,
          },
        },
        {
          id: 'ul26-6c', lecture: 'L12', topic: 'Ionic crystal lattices', source: 'past', difficulty: 3,
          past: { paper: P, label: '6C', points: 4 },
          kind: 'numeric', answer: 4.31, unit: 'g/cm³', tol: { rel: 0.01 },
          steps: [
            { prompt: r`Edge length $a$`, answer: 401.8, unit: 'pm', tol: { rel: 0.005 } },
            { prompt: r`Formula units of CsCl per cell`, answer: 1, tol: { abs: 0 } },
            { prompt: r`Packing efficiency $V_{\text{spheres}}/V_{\text{cube}}$`, answer: 68.3, unit: '%', tol: { abs: 0.5 } },
          ],
          stem: r`CsCl: a $\text{Cs}^+$ ion ($r = 167$ pm) at the body centre and $\text{Cl}^-$ ($r = 181$ pm) at every corner; cation and anion touch along the body diagonal. Calculate $a$, the number of formula units per cell, the packing efficiency ($V_{\text{spheres, total}}/V_{\text{cube}}$) and the density.`,
          hints: [
            r`Along the body diagonal you pass Cl⁻, Cs⁺, Cl⁻: the diagonal $a\sqrt3$ equals $2r_+ + 2r_-$.`,
            r`Count each ion: corner ⅛, body centre 1. For packing, use the volumes of the actual ions in the cell, not the slide shortcut for equal spheres.`,
            r`$\rho = \dfrac{Z\,M}{N_A\,a^3}$ with $M(\text{CsCl}) = 132.91 + 35.45$ and $a$ in cm.`,
          ],
          work: [
            r`$a\sqrt3 = 2(167 + 181) = 696$ pm → $a = 401.8$ pm.`,
            r`Cs⁺: 1 (body centre); Cl⁻: $8\times\tfrac18 = 1$ → 1 CsCl per cell.`,
            r`$V_{\text{spheres}} = \tfrac43\pi(167^3 + 181^3) = 4.435\times10^{7}$ pm³; $V_{\text{cube}} = 401.8^3 = 6.489\times10^{7}$ pm³ → 68.3 %.`,
            r`$\rho = \dfrac{168.36}{6.022\times10^{23}\times6.489\times10^{-23}\ \text{cm}^3} = 4.31$ g/cm³.`,
          ],
          explanation: r`**Edge.** Cs⁺ and Cl⁻ touch along the body diagonal (Cl⁻ at one corner, Cs⁺ in the centre, Cl⁻ at the opposite corner):

$$a\sqrt3 = 2(r_+ + r_-) = 2(167 + 181) = 696\ \text{pm} \;\Rightarrow\; a = \mathbf{401.8\ pm}.$$

**Contents** (L12 s14, s16): 1 Cs⁺ at the body centre + $8\times\tfrac18 = 1$ Cl⁻ → **1 formula unit** of CsCl per cell. (CsCl is a simple-cubic arrangement of each ion, not BCC, since the centre and corner ions differ.)

**Packing.** With two different ions the equal-sphere value (68 % for BCC) does not apply; compute it directly:

$$\frac{V_{\text{spheres}}}{V_{\text{cube}}} = \frac{\tfrac43\pi(167^3 + 181^3)}{401.8^3} = \frac{4.435\times10^{7}}{6.489\times10^{7}} = \mathbf{68.3\%}.$$

**Density.** $M = 132.91 + 35.45 = 168.36$ g/mol, $a^3 = 6.489\times10^{-23}$ cm³:

$$\rho = \frac{1\times168.36}{6.022\times10^{23}\times6.489\times10^{-23}} = \mathbf{4.31\ g/cm^3}.$$

(The measured density of CsCl is 3.99 g/cm³; the touching-ions model with these radii gives a slightly small cell.)`,
          indo: {
            stem: r`CsCl: ion $\text{Cs}^+$ ($r = 167$ pm) di pusat badan dan $\text{Cl}^-$ ($r = 181$ pm) di semua sudut; kation dan anion bersentuhan sepanjang diagonal ruang. Hitung $a$, jumlah satuan rumus per sel, efisiensi pengemasan ($V_{\text{bola total}}/V_{\text{kubus}}$), dan massa jenisnya.`,
            hints: [
              r`Sepanjang diagonal ruang dilewati Cl⁻, Cs⁺, Cl⁻: diagonal $a\sqrt3$ sama dengan $2r_+ + 2r_-$.`,
              r`Hitung tiap ion: sudut ⅛, pusat badan 1. Untuk packing, pakai volume ion yang sebenarnya di dalam sel, bukan rumus pintas slide untuk bola sama besar.`,
              r`$\rho = \dfrac{Z\,M}{N_A\,a^3}$ dengan $M(\text{CsCl}) = 132{,}91 + 35{,}45$ dan $a$ dalam cm.`,
            ],
            work: [
              r`$a\sqrt3 = 2(167 + 181) = 696$ pm → $a = 401{,}8$ pm.`,
              r`Cs⁺: 1 (pusat badan); Cl⁻: $8\times\tfrac18 = 1$ → 1 CsCl per sel.`,
              r`$V_{\text{bola}} = \tfrac43\pi(167^3 + 181^3) = 4{,}435\times10^{7}$ pm³; $V_{\text{kubus}} = 401{,}8^3 = 6{,}489\times10^{7}$ pm³ → 68,3 %.`,
              r`$\rho = \dfrac{168{,}36}{6{,}022\times10^{23}\times6{,}489\times10^{-23}\ \text{cm}^3} = 4{,}31$ g/cm³.`,
            ],
            explanation: r`**Rusuk.** Cs⁺ dan Cl⁻ bersentuhan sepanjang diagonal ruang (Cl⁻ di satu sudut, Cs⁺ di pusat, Cl⁻ di sudut seberang):

$$a\sqrt3 = 2(r_+ + r_-) = 2(167 + 181) = 696\ \text{pm} \;\Rightarrow\; a = \mathbf{401{,}8\ pm}.$$

**Isi sel** (L12 s14, s16): 1 Cs⁺ di pusat badan + $8\times\tfrac18 = 1$ Cl⁻ → **1 satuan rumus** CsCl per sel. (CsCl adalah susunan kubus sederhana untuk tiap ion, bukan BCC, karena ion di pusat dan di sudut berbeda.)

**Packing.** Dengan dua ion berbeda, nilai bola sama besar (68 % untuk BCC) tidak berlaku; hitung langsung:

$$\frac{V_{\text{bola}}}{V_{\text{kubus}}} = \frac{\tfrac43\pi(167^3 + 181^3)}{401{,}8^3} = \frac{4{,}435\times10^{7}}{6{,}489\times10^{7}} = \mathbf{68{,}3\%}.$$

**Massa jenis.** $M = 132{,}91 + 35{,}45 = 168{,}36$ g/mol, $a^3 = 6{,}489\times10^{-23}$ cm³:

$$\rho = \frac{1\times168{,}36}{6{,}022\times10^{23}\times6{,}489\times10^{-23}} = \mathbf{4{,}31\ g/cm^3}.$$

(Massa jenis CsCl hasil pengukuran 3,99 g/cm³; model ion bersentuhan dengan jari-jari ini memberi sel yang sedikit lebih kecil.)`,
          },
        },
        {
          id: 'ul26-6d', lecture: 'L12', topic: 'Ionic crystal lattices', source: 'past', difficulty: 1,
          past: { paper: P, label: '6D', points: 2 },
          kind: 'short',
          stem: r`A compound $\text{M}_a\text{X}_b$ has a cubic structure: X ions at every corner and face centre, and M ions in 8 positions inside the cube (¼,¼,¼ etc.). Find the number of X and M ions per cell and the empirical formula.`,
          blanks: [
            { label: 'X per cell', ...int(4, [{ match: '14', msg: 'Corners count ⅛ and faces ½: 8 × ⅛ + 6 × ½.' }]) },
            { label: 'M per cell', ...int(8) },
            { label: 'Formula', type: 'formula', accept: ['M2X'], wrong: [{ match: 'MX2', msg: 'There are twice as many M as X: 8 M to 4 X.' }, { match: 'M8X4', msg: 'Right ratio, but an empirical formula uses the smallest whole numbers.' }, { match: 'M8X14', msg: 'Corner and face X ions are shared with neighbouring cells: count ⅛ and ½.' }] },
          ],
          hints: [
            r`X: corners ⅛ each, face centres ½ each. M: all 8 lie fully inside the cell.`,
            r`Reduce the ratio M : X to the smallest whole numbers.`,
          ],
          work: [
            r`X: $8\times\tfrac18 + 6\times\tfrac12 = 1 + 3 = 4$.`,
            r`M: 8 inside → 8.`,
            r`M : X = 8 : 4 = 2 : 1 → $\text{M}_2\text{X}$.`,
          ],
          explanation: r`X ions form an FCC array: $8\times\tfrac18 + 6\times\tfrac12 = 4$ per cell. The 8 M ions occupy the tetrahedral holes at (¼,¼,¼) etc., all inside the cell: 8 per cell. M : X = 8 : 4 = **2 : 1**, so the empirical formula is **$\text{M}_2\text{X}$**.

This is the **antifluorite** structure (e.g. Li₂O, Na₂O): the reverse of CaF₂ on the slides (L12 s16, where Ca²⁺ is FCC and the 8 F⁻ are inside).`,
          indo: {
            stem: r`Senyawa $\text{M}_a\text{X}_b$ berstruktur kubus: ion X di semua sudut dan pusat muka, ion M menempati 8 posisi di dalam kubus (¼,¼,¼ dst.). Tentukan jumlah ion X dan M per sel serta rumus empiris.`,
            labels: ['X per sel', 'M per sel', 'Rumus empiris'],
            hints: [
              r`X: sudut ⅛ masing-masing, pusat muka ½ masing-masing. M: kedelapannya berada penuh di dalam sel.`,
              r`Sederhanakan rasio M : X ke bilangan bulat terkecil.`,
            ],
            work: [
              r`X: $8\times\tfrac18 + 6\times\tfrac12 = 1 + 3 = 4$.`,
              r`M: 8 di dalam → 8.`,
              r`M : X = 8 : 4 = 2 : 1 → $\text{M}_2\text{X}$.`,
            ],
            explanation: r`Ion X membentuk susunan FCC: $8\times\tfrac18 + 6\times\tfrac12 = 4$ per sel. Delapan ion M menempati rongga tetrahedral di (¼,¼,¼) dst., seluruhnya di dalam sel: 8 per sel. M : X = 8 : 4 = **2 : 1**, jadi rumus empirisnya **$\text{M}_2\text{X}$**.

Ini struktur **antifluorit** (mis. Li₂O, Na₂O): kebalikan CaF₂ pada slide (L12 s16, dengan Ca²⁺ FCC dan 8 F⁻ di dalam).`,
          },
        },
      ],
    },
  ],
}
