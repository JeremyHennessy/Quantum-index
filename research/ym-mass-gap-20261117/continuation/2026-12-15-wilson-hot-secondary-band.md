# Two fast compact Wilson faces produce a true signed secondary hot band

December 15, 2026 UTC · Track A C/D1 · base cb64295970bfcd34b626106bd99704204778554e. Fixed periodic spatial torus \(L=8\); exactly the ordered original-period time-then-hot law and complete signed zero-momentum source of the [primary-band theorem](2026-12-15-wilson-hot-flat-resonance-localization.md). The underlying canonical lattice dynamics is that of [Kogut–Susskind](https://journals.aps.org/prd/abstract/10.1103/PhysRevD.11.395); compare the classical single-resonance method in [Sussman–Wisdom, §7.4](https://mitp-content-server.mit.edu/books/content/sectbyfn/books_pres_0/9579/sicm_edition_2.zip/chapter007.html). Here all frequency guards are derived in the true compact Gauss phase space, including those for generated harmonics.

**Result.** For every fixed \(0<\delta<1/2\), the positive-frequency spectral projection of the full signed hot source satisfies
\[
 N^{-1}\big\|E_{[z^{1+\delta},z^{1-\delta}]}S_{\rm rest}\big\|_2^2\ \ge c_\delta z^5
\]
for small positive \(z\), \(N=8^3\). The entire band is below the primary \(\sqrt z\) scale. The measure is the true *interacting classical hot* spectral measure, not a free resolvent and not the four-dimensional continuum physical measure. No matching upper or bound in a fixed multiple of \(z\) is claimed.

## 1. Remove every accidental second-order coincidence

Start with the [two-face rectangle](2026-12-15-wilson-hot-secondary-rectangle.md). Let \(k=n+m\) be the signed oriented outline. The scalar common-axis prototype can have all stored currents positive: first use the seven private loops to fix the stated positive target currents. Any unprotected vertical edge lies on a directed winding circle with no protected edge. Horizontal edges outside the target plane have such circles in their own slices. For an unprotected horizontal edge in the plane, follow that edge, move up one slice, complete the remaining horizontal winding there in the same direction, then come back by the remaining positive vertical winding. These directed circulations use no protected edge. Add their nonnegative multiples to make all other stored currents strictly positive. Thus on a neighborhood the action lengths \(I\) equal scalar currents and the free frequencies are the exact linear forms \(2h\cdot I\).

The [exact integer enumeration](verify-wilson-hot-secondary-band-2026-12-15.mjs) tests the 16 signs per unoriented elementary face in the chosen stored orientation, and all 256 products for each equal or link-sharing unordered face pair. Disjoint link supports have zero canonical bracket before reduction. For each candidate character \(h\), test on each elementary circulation, and each straight winding circulation. The signature of \(k\) is nonzero; signatures proportional to it occur for no first-order character and only actual \(0,\pm k\) at second order. This is a sufficient witness test, not an assumption about exhaustiveness of a cycle basis: nonproportional signatures give a linear combination of two tested Gauss currents that annihilates \(k\) but not \(h\). There were 2,777,088 character checks, including 24,576 zero occurrences and two occurrences each of \(k,-k\). Ordered exchanges do not create additional characters.

In the real scalar divergence-free hyperplane \(k\cdot I=0\), perturb the positive prototype off the finitely many proper hyperplanes so obtained. The seven original target lengths may move slightly; the canonical coefficient found at the old prototype stays nonzero. Realize the perturbed scalar flow as a linear combination of actual cycles (ordinary finite graph circulation decomposition). Move to a nearby commuting connection where those finitely many simple witness loops have noncentral holonomy; a further noncommuting perturbation makes the Gauss stratum regular. Transport the loop currents along each holonomy axis, exactly as in the preceding rectangle construction, then use one independent protected-edge current to restore \(\lambda_k=0\). The strict detuning margins, nonzero coefficient, transverse derivative, and strictly positive local density survive. Shrink to a compact invariant angular neighborhood whose first-order detunings and whose second-order detunings except \(0,\pm k\) are all uniformly guarded. The full torus of free axial rotations preserves the actions and the character modulus; no Abelian symmetry of the perturbed fields is assumed.

## 2. Actual slow dynamics and the full signed observable

First use the previous primary corrector. In its coordinates let \(H_2=\{V,\chi\}/2\), and let \(h=(H_2)_k\) include its character phase. Remove exactly the remaining nonresonant terms of \(H_2\) by a second smooth generator, dividing only by their guarded \(\mathrm i\lambda\) and pulling back for time \(z^2\). On the interior guard the resulting exact conjugate Hamiltonian is
\[
 H''_z=K+z^2(H_{2,0}+h+\bar h)+O_{C^1}(z^3).
\]
Gauge- and axial-invariant smooth cutoffs can be chosen equal to one on a larger guard. The first corrector's sign convention is \(L_0\chi=\{\chi,K\}=V\). In the two transformed coordinates the *exact signed source* consequently has expansion
\[
 S''_{\rm rest}=H''_z-\mathrm{const}-2zV-4z^2 H_2+O_{C^0}(z^3).
\]
In particular its effective slow coefficient relative to the conserved energy is \(-4h\), not the coefficient \(-3h\) relative to \(K\) in the first coordinates. The \(O(z^2)\) second change of \(V\) only costs \(O(z^3)\) in this identity.

On a fixed compact slow window \(s=zt\), every smooth free-invariant transverse coordinate drifts by \(O(z)\), since the perturbation in original time is \(O_{C^1}(z^2)\). The same holds for \(|h|\); it is positive on the chart. Compactness of the free orbit family and this drift keep the exact flow inside the guard for bounded \(s\) when started on a smaller compact transversal. In the resonance slab put \(y=\lambda_k/z,\ \phi=\arg h\) modulo \(2\pi\). Then
\[
 \phi'=y+O(z),\qquad y'=4|k|^2|h(0)|\sin\phi+O(z).
\]
Indeed \(\{h,I_e\}=\mathrm i k_e h\), and \(H_{2,0}\) commutes with every action. The \(C^1\) error costs \(O(z)\) after rescaling in \(y'\). Ordinary bounded-time Gronwall compares both variables with the actual pendulum at \(O(z)\), uniformly on a smaller open family. This does not require a globally chosen Darboux angle; the phase of the nonzero equivariant coefficient itself defines the required circle variable. The transformed true Gibbs density assigns mass at least \(c z\) to any fixed open slice of scaled \(y,\phi\) and regular transversal coordinates, by exact transverse coarea and smooth bounded changes of variables.

## 3. Time-compact test and a genuine spectral lower bound

Choose a nonconstant libration and a smooth compactly supported \(g(s)\) with its first \(M\) moments zero and nonzero pairing with the libration's cosine. One construction is the \(M\)-th derivative of a nonnegative bump supported where the \(M\)-th derivative of the nonconstant periodic analytic cosine has a fixed nonzero sign. Shift the chosen initial phase along the libration if needed; the axial action allows the phase of a nonzero \(k\) weight to range over its circle. Shrink the slice to retain a common nonzero pairing. Choose \(M>3/(2\delta)\).

All original fast terms really disappear at the required accuracy. On the guarded transformed flow, for a nonresonant mode \(F\) one has
\[
 d_s(F/(\mathrm i\lambda))=F/z+O(z).
\]
For \(V\), applying this twice (the once-divided function remains the same harmonic) and integrating by parts against the compact test gives \(O(z^2)\) before multiplication by the source prefactor \(z\). A single integration gives \(O(z)\) for the nonresonant part of \(H_2\). The zero harmonic's constant part and the exact energy are killed by \(\int g=0\); its drift is \(O(z)\). Thus the signed integral has magnitude at least \(c z^2\) throughout the aforementioned slice of mass \(c'z\). No long-time shadow or absolute tail bound on a divided source is being assumed.

Write \(B=S_{\rm rest}-H_z+\mathrm{const}=-2zV\); it has the same nonzero-frequency measure as the full signed source, and \(\|B\|_2^2\le C_L z^2\) globally. The spectral theorem and the preceding slice imply that the squared norm after applying multiplier \(\widehat g(u/z)\) is at least \(c z^5\). Outside \(z^{1+\delta}\le |u|\le z^{1-\delta}\), the multiplier is \(O(z^{\delta M})\) by moment vanishing at the low end and smooth compact temporal support at the high end. The total squared contribution there is \(O(z^{2+2\delta M})=o(z^5)\). Boundedness of the multiplier and the symmetric frequency measure of a real classical observable give the asserted one-sided positive band. This avoids using an exactly band-limited Schwartz test with an unproved uniform long-time error.

## Limits and next test

This is a lower bound at shrinking \(z\), on one torus, for the full *hot classical* signed signal. It closes the question whether the second coefficient yields genuine interacting spectral weight robust to every competing harmonic and the conserved-energy subtraction. It does not close a fixed-\(z\) infrared upper, a volume estimate, ambient exterior covariance, physical normalization outside the ordered hot reduction, the inverse-5/2 moment, or the dense common threshold. It cannot address hidden slower states or distinguish a physical gap from a log-soft infrared spectrum. Linear Maxwell lacks this nonlinear coupling, but that absence does not make Maxwell massive; the estimate is not a mass-generation mechanism. The proof uses a lower bound on a real Gauss slice, not a rare-event upper, a perimeter normalization, or a global heat-trace inference. The next decisive question is whether the time-compact primitive method yields an interacting upper for the complement of all relevant resonances, or whether higher-order clusters force a change of mechanism before any physical upper is claimed. Internal proof check and exact geometry replay; no external referee or priority claim.
