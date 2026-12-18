# A higher-order native harmonic test pays a sharper thermal subharmonic debit

December 18, 2026 UTC · Track A D1/A2 · actual fixed-mesh, ordered-time Wilson test plus exact Maxwell cooling calibration. No unchanged Wilson vacuum bound.

**Result.** The existing three-harmonic cumulative test has exact rest Maxwell thermal bias of order \((\mathcal B b)^{-6}\), not exponential in \(\mathcal B b\). Its subharmonics, rather than the hard thermal band, determine the cost at low temperature. An explicit positive \(m\)-harmonic test at the **same original period** suppresses any positive Wilson subharmonic error by two extra powers for each added mode. It gives bias of order \((\mathcal B b)^{-2m}\) in the Maxwell test; four harmonics therefore give exponent eight at the same local comparison powers. No Wilson decay rate follows from Maxwell.

## Native Wilson extension at fixed order

Use the fixed spatial regulator, ordered-time Hamiltonian, actual complete rest source and original Matsubara coefficients in the [fixed-resolution certificate](2026-12-17-wilson-fixed-frequency-local-certificate.md). The rest energy term is diagonal, so its strictly positive Bohr matrix elements correspond to the actual magnetic representative with its original factor. Set \(b=2\pi n/\mathcal B\) for integer \(n\ge1\). For fixed \(m\ge3\), define
\[
 K_{b,m}(w)=\frac{w^{2m-5}}{\prod_{l=1}^m(w^2+l^2b^2)}
 =b^{-4}\sum_{l=1}^m c_l\frac{w}{w^2+l^2b^2},
 \qquad
 c_l=\frac{(-l^2)^{m-3}}{\prod_{r\ne l}(r^2-l^2)}.
\]
Use the positive commutator measure \(\mu_{\mathcal B}^c\) of the unchanged source. The \(m=3\) choice is the existing kernel. For \(m=4\) the coefficients in frequency order are \((-1/360,\,1/45,\,-9/280,\,4/315)\). Partial fractions of \(z^{m-3}/\prod_l(z+l^2)\) give the original harmonics \(n,\ldots,mn\). Since the rational function is \(O(z^{-3})\), \(\sum_l c_l=\sum_l l^2c_l=0\): mode-independent contact and any identified contact proportional to the squared harmonic cancel under the same convention. The sine convention excludes exact stationarity. There is no assumption about additional contacts or positivity of the time kernel. At all \(w>0\), \(0<K_{b,m}\le w^{-5}\) and \(K_{b,m}\uparrow w^{-5}\) as \(b\downarrow0\). For \(w\ge e\) and \(b\in[e,2e]\), it is at least \(\prod_l(1+4l^2)^{-1}w^{-5}\). Constants worsen with order; do not let \(m\) grow in a limit without new analysis.

For any positive \(\mu\), \(0<u\le b\), the actual unresolved subharmonic cost satisfies
\[
 \int_{(0,u]}K_{b,m}(w)d\mu(w)
 \le \frac{u^{2m-6}}{(m!)^2 b^{2m}}\int_{(0,u]}w\,d\mu(w).
\]
Each added harmonic therefore buys \((u/b)^2/(m+1)^2\) on this upper price without changing the original Wilson spectrum or throwing away common energies. A separately obtained forward measure could use the same positive kernel, but the native Matsubara formula uses the commutator, not the forward measure.

The real-time kernel is \(b^{-4}\sum_l c_l e^{-lbt}\) for \(t\ge0\); its absolute value is bounded by \(C_m b^{-4}e^{-bt}\), \(C_m=\sum_l|c_l|\). The existing [force-cone local discrepancy and first-moment comparison](2026-12-17-wilson-force-cone-rest-cooling.md) applies with the *same powers of \(b\)* and larger fixed constants. In the time tail \(|C_\rho(t)|\le|t|m_1(\rho)\) yields the bound \(C_m m_1 b^{-6}(1+bT)e^{-bT}\). The local-state comparison uses the same compact magnetic dynamics and kernel envelope. Choose \(n=\lceil\mathcal B e/(2\pi)\rceil\) as before when \(\mathcal B e\ge2\pi\); no changes to period, conditioning, spatial state, physical calibration, or order of limits are licensed.

## Exact zero-momentum Maxwell cooling calibration

Take thermodynamic transverse Maxwell theory and the normal-ordered rest scalar \(E^2-B^2\), not the identically zero free stress trace. At positive frequencies the number-preserving term vanishes at exact rest. The pair channel consists of opposite momenta with \(w=2|p|\); the signed transverse creation amplitude is proportional to \(|p|\) and nonzero, and \(d^3p\) supplies \(|p|^2\). Thus the vacuum density is \(A w^4\), \(A>0\). At original inverse temperature \(\mathcal B\), the forward occupation factor is \((1+n(\mathcal B w/2))^2\) and the commutator factor is \(1+2n(\mathcal B w/2)\), where \(n(y)=(e^y-1)^{-1}\). This is the familiar leading gauge-theory Bose factor; compare [Meyer, primary free-bulk comparison, p. 18](https://www.jlab.org/conferences/lattice2008/talks/plenary/harvey_meyer.pdf#page=18) and [Laine, Vuorinen and Zhu](https://arxiv.org/abs/1108.1259). Do not claim priority for it or identify the calibration with the actual interacting trace.

Fix \(\Omega>0\) for the upper integration cutoff of the individual measurements (the thermal differences themselves converge in the ultraviolet). With \(x=\mathcal B b\) and \(\Omega/b\ge1\), substitution \(y=\mathcal B w/2\) gives as \(x\to\infty\)
\[
 \begin{split}
 \Delta_m^c &= A\frac{2^{2m}}{(m!)^2}2\Gamma(2m)\zeta(2m)\,x^{-2m}
              +O_m(A x^{-2m-2}),\\
 \Delta_m^+ &= A\frac{2^{2m}}{(m!)^2}\Gamma(2m)[\zeta(2m)+\zeta(2m-1)]\,x^{-2m}
              +O_m(A x^{-2m-2}) .
 \end{split}
\]
These are positive differences from the vacuum readout. The \(y\)-integral has numerator \(y^{2m-1}\) and its multiplier \(\prod_l(1+4y^2/(l^2x^2))^{-1}\) differs from one by at most \(C_m y^2/x^2\), against an integrable Bose weight. The cutoff drops only an exponentially small tail \(y\ge x/2\). Expansion of \(2n=\sum_{k\ge1}2e^{-ky}\) and \(2n+n^2=\sum_{k\ge1}(k+1)e^{-ky}\), followed by the elementary gamma integral, gives the displayed constants.

For a dyadic sequence \(b_j\downarrow0\) with \(\mathcal B_j b_j\to\infty\), **summability of these separate comparator biases** is equivalent to \(\sum_j(\mathcal B_j b_j)^{-2m}<\infty\). Thus at \(\mathcal B_j b_j\asymp j^{1/(2m)}(\log j)^q\), the exact condition is \(q>1/(2m)\). Simply taking \(\mathcal B_j b_j\to\infty\) does not pay the sum. By contrast the exact sharp inverse-weighted dyad \([b,2b]\) has bias \(\asymp e^{-x/2}/x\), by integrating \(dw/w\) against the Bose factor from the lower edge. This is not a contradiction: the cumulative readout keeps lower frequencies. Even perfect cooling still leaves the vacuum Maxwell inverse fifth logarithmically divergent.

## Scope and next decisive test

The estimate is an original-period Wilson *subharmonic price*, not the actual Wilson thermal spectral weight. The [gapped interband rest counterexample](2026-12-18-gapped-rest-forward-commutator-threshold.md) still separates actual forward and commutator conventions at fixed period and leaves hard common energy dynamics untouched. Correlated exterior means and neutral physical propagation also remain. Four harmonics are a usable improvement of the existing three for this error, but merely increasing the order cannot bound the unchanged interacting response. The next decisive task is an interacting absolute-energy/source-weighted estimate or genuinely quantitative local thermal-to-vacuum discrepancy, with the physical normalization paid.
