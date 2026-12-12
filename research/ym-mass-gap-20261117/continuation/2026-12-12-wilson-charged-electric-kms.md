# The actual temporal Wilson plaquette has a paired, Gauss-exact KMS clock bound

December 12, 2026 UTC · Track A C/D1 · base ba1e1d3dd9056af0270e8003bd914fda260256f0 · research only.

**Result.** The original-period KMS seam cancellation extends exactly to the finite time-link polynomial of the native stress, with the true charged interior and physical normalization. For an elementary temporal plaquette, grouping its two actual endpoint commutators before taking any norm pays the normalized bare \(\beta h\) electric insertion at the unmodified isotropic Wilson law. The new bound uses the original normalized separated companion, includes all high common energies, and has a single short-guard error \(O(\beta a/\rho)\). No full unprojected heat trace or absolute energy cutoff is charged. This does not establish a vanishing clock change for the full normalized stress, a bound on the anchor covariance, or absolute timelike decay.

## 1. Exact Gauss-lifted KMS crossing for the actual time-link source

On the original finite compact SU(2) spatial link Hilbert space let \(L=MKM\) be the **unprojected** positive site transfer in the convention \(h(g)=1-\Re\operatorname{Tr}(g)/2\) and actual temporal Boltzmann factors \(e^{-\beta h}\). Let \(\Pi_0\) denote projection onto the true Gauss space. \(L\) commutes with the site gauge representation and every group-isotypic projector. Set \(\bar H=-a^{-1}\log L\), \(H=\bar H|_{\Pi_0}\), \(B=Na=4\tau\), \(Z=\operatorname{Tr}(\Pi_0 L^N)\). The common scalar convention cancels from all normalized statements. Use compatible even pages of the [native joint Wilson plaquette moment](2026-12-02-native-bare-joint-scaled-energy-exponential-moment.md), including its uniform original-period action cost. The [Lüscher site transfer and Gauss construction](https://bib-pubdb1.desy.de/record/396349/files/7611148.pdf#page=7) supply the original positive support.

The [exact marked temporal-gauge formula](2026-12-11-native-temporal-gauge-marked-core.md) identifies every original finite polynomial slice-and-time-link cylinder with a finite **signed sum** of multiplication words in the full \(L\), bracketed by \(\Pi_0\) only at their physical endpoints. This statement applies to the actual pinned translated native source, whatever its scale-dependent coefficients. It does not claim any bound on those coefficients. About one original half period, each word with its actual blank gaps supplies \(Y\) normalized by \(Z^{-1/2}\). For two such sources, the trace
\[
       \operatorname{Tr}_{\rm ph} W(Y_2Y_1^*-Y_1^*Y_2)
\]
lifts to the full site space with the same \(Z^{-1}\), two concatenated words, and the actual endpoint Gauss projections. \(W\) is gauge invariant, so is its full real-time rotation \(\bar\alpha_v(W)\), and its \(\bar H\)-Bohr components commute with \(\Pi_0\).

Apply the [original-period thermal word calculation](2026-12-12-wilson-kms-crossed-seam.md#exact-extension-to-a-time-spanning-word-of-slice-insertions) on this full-space trace before summing the signed words. Moving a seam frequency component across a true blank heat multiplies by its exact Boltzmann phase, and across an insertion adds its commutator. **Crossing an endpoint \(\Pi_0\) contributes zero.** Thus the KMS difference is still the sum of real-time commutator insertions at the actual polynomial slice factors, with the appropriate two-half-period signs and kernels
\[
 k_b^{(S)}(v)=\frac1{2S}\operatorname{sech}\!\big(\pi(v+ib)/S\big),
         \qquad S=B/2,\qquad b=t-S/2
\]
at a slice at time \(t\) in its own half. Every internal gauge type in the native temporal-gauge expansion is retained, including its finite charged range. No inverse transfer acts on the timed word, no whole-source instantaneous substitution is used, and the denominator is never \(\operatorname{Tr} L^N\). The ordinary physical real-time shifts of the complete measured packet are exactly the corresponding full \(\bar\alpha\) shifts of its constituent factors because both endpoint projections commute with \(\bar H\). This is an exact structural bridge for the *actual* time-link polynomial. A bound proved for one constituent must not automatically be applied to the whole signed sum; signed reassembly or a controlled normalized coefficient budget is still needed.

For rigor at finite regulator, compress the full spectrum by finite-rank spectral projections of \(L\) commuting with the Gauss action, and first prove each frequency identity in finite dimension. All intervening positive heats have their correct time gaps; bounded factors and compact Wilson heat (at each finite regulator) give the trace limits. Sectorwise Hölder, or mere fixed-regulator trace finiteness for that limit, is enough; no uniform bound on the unphysical trace is used. The estimates below only use \(Z\). If several multiplication factors are at exactly one slice, group them and use the Leibniz rule when crossing that slice.

## 2. Physically normalized Schatten budgets for charged strips

For a finite site-gauge type \(\eta\), let \(\Pi_\eta=d_\eta\int\overline{\chi_\eta(g)}U(g)\,dg\) be its exact isotype projector on full link space; \(d_\eta\) is the dimension of the irreducible product-group carrier, **not** its multiplicity in the link Hilbert space. If a one-strip kernel \(D\) is bounded pointwise in absolute value by a fixed multiple \(c\) of the nonnegative kernel of an actual weakened Wilson step \(L_*\), then
\[
 \boxed{\quad \|\Pi_\nu D\Pi_\eta\|_{N}
 \le c\, d_\nu d_\eta\,\big(\operatorname{Tr}(\Pi_0 L_*^N)\big)^{1/N}.\quad}  \tag{1}
\]
Indeed for even \(N\) expand the positive \(N\)-th Schatten power as an alternating trace of \(N\) copies of \(D,D^*\), with \(N/2\) exact group insertions of each \(\Pi_\eta,\Pi_\nu\). Use the **absolute** character bound \(|d_\eta\chi_\eta|\le d_\eta^2\) at each Haar insertion, then the positive kernel bound; the resulting trace is the original-length physical trace of \(L_*\), with the same genuine Gauss projector at every strip. The kernel symmetry of the actual \(L_*\) handles \(D^*\). This also gives \(\operatorname{Tr}(\Pi_\eta L^N)\le d_\eta^2 Z\) by using just one projector on the trace of \(L^N\). It is not a thermal gap estimate for that charged sector.

The following uses frames and constants independent of the unphysical Hilbert rank. Let \(e\) be one ordinary spatial link and \(Q_\mu\), \(\mu=0,\ldots,3\), its real unit-quaternion coordinate multipliers. In ordinary temporal gauge the temporal plaquette on \(e\) is \(x_e\cdot y_e=\sum Q_\mu(x)Q_\mu(y)\). The literal bare electric **price** kernel is therefore
\[
 J_e=L-\Phi_e(L),\qquad \Phi_e(D)=\sum_{\mu=0}^3 Q_\mu DQ_\mu,
 \qquad J_e(x,y)=h(x_e y_e^{-1})L(x,y).                            \tag{2}
\]
This exact positive path weight and the operator \(J_e\) are not interchangeable notions of positivity; the proof needs no positive spectrum of \(J_e\). Its kernel is bounded by \(C\beta^{-1}L_*\) with only the matching temporal face coupling lowered by a fixed fraction, since \(h e^{-\beta h}\le C\beta^{-1}e^{-(1-\epsilon)\beta h}\). Likewise for a spatial multiplication \(h_p\),
\[
 |[L,h_p](x,y)|\le (h_p(x)+h_p(y))L(x,y)\le C\beta^{-1} L_{*,p}(x,y),
\]
where only the two spatial halves of that same face are weakened. At the original \(N\), the ratios \(\operatorname{Tr}(\Pi_0 L_*^N)/Z\) are at most \(C^N\): they are exactly the positive exponential moments of \(N\) original marked faces, not a new phase ensemble or a shortened period. This is where the actual native Wilson input, not the formal algebra, enters.

Let \(W=\sum_p c_p h_p\) be a real bounded-strength spatial seam tilt with \(K_0=\sum_p |c_p|\) finite (e.g. a fixed-strength spatial average). We use \(W_v=\bar\alpha_v(W)\). As \(W_v\) preserves every \(\Pi_\eta\), and \(L\) commutes with its own evolution, (1)–(2) imply
\[
 \|\Pi_0 J_e\Pi_0\|_N/Z^{1/N}\le C/\beta,\qquad
 \|\Pi_\eta[W_v,L]\Pi_\eta\|_N/Z^{1/N}\le C d_\eta^2 K_0/\beta .     \tag{3}
\]
The second inequality is uniform in \(v\) by unitary covariance of the actual charged heat, using the assumed *bare multiplication* only at real time zero. No equal-time locality of \(W_v\) is assumed.

## 3. The two adjacent electric commutators must be paired first

For one temporal face mark of one actual step, after subtracting the blank \(L\) in (2), the two KMS crossings are the signed endpoint kernels \(-C_L(v),-C_R(v)\) with
\[
 C_L(v)=\sum_\mu[W_v,Q_\mu]LQ_\mu,\qquad C_R(v)=\sum_\mu Q_\mu L[W_v,Q_\mu].
\]
Both go between physical outer endpoints. Their **common-kernel** sum is the exact identity
\[
 \boxed{\quad
 C_L+C_R=[W_v,L]-[W_v,J_e]-\Phi_e([W_v,L]).\quad}                   \tag{4}
\]
In particular the sum vanishes in the zero-duration identity limit, even when each separate commutator is nonzero. This is a geometric signed cancellation of a *time link*, not a bound made by deleting its charged state.

Each \(Q_\mu\Pi_0\) lies solely in the gauge representation that is fundamental at the two ends of \(e\) and trivial elsewhere, of carrier dimension \(4\); this follows by the exact left/right action on the four real quaternion coordinates and complexification. That representation is also the only channel reached by \([W_v,Q_\mu]\Pi_0\), since \(W_v\) is gauge invariant. Thus the last term of (4) is charged only with \(d_\eta=4\) in (3), not the full unphysical Hilbert space. The first term uses the physical channel and the middle one costs \(2\|W\|\,\|\Pi_0 J_e\Pi_0\|_N\). This proves
\[
  Z^{-1/N}\|\Pi_0(C_L+C_R)\Pi_0\|_N\le C K_0/\beta .
\]
In contrast, bounding the two pieces individually need only give \(C K_0\) in these units (use the genuine fundamental blank heat budget and bounded \(Q_\mu\)). That separate bound is used only on the kernel **difference**.

If the two endpoints in their actual half are \(t,t+a\), put \(\rho=\min(t,S-t-a)>0\). The mean of their kernels has absolute \(L^1\) norm \(\le C(1+\log(B/\rho))\). Their difference has
\[
 \|k_{t+a-S/2}^{(S)}-k_{t-S/2}^{(S)}\|_1
     \le C a/\rho.                                                \tag{5}
\]
Differentiate the exact shifted sech kernel. With \(x=\pi v/S\) and \(c=\cos(\pi b/S)\), on \(|x|\le1\) the derivative is bounded by \(C S^{-2}(x^2+c^2)^{-1}\); outside that region it decays as \(C S^{-2}e^{-|x|}\). Hence its absolute integral is \(\le C/(S c)\le C/\rho\) along that whole interval of \(b\). This is the actual geometric guard, not a physical retiming. Apply (4) to the kernel mean and the individual bound only to half the difference. The total **normalized** \(\beta h\) crossed replacement now costs at most
\[
 C K_0\,[1+\log(B/\rho)+\beta a/\rho]                               \tag{6}
\]
in the one-step normalized Schatten units. Keeping the factor \(\beta\) here is important; a bare \(h\) mark without \(\beta\) would have another \(\beta^{-1}\).

## 4. Genuine separated electric clock readout, all endpoint energies

For one actual normalized plaquette \(Y=Z^{-1/2}Q_s(\beta\Pi_0 J_e\Pi_0)Q_r\), with \(Q_l=e^{-lH}\), take the genuine two blanks \(s,r>0,\ s+a+r=B/2\). In the original squared source test both orientations of \(Y\) are kept, and its separated norm is \(\|Y\|_2\le C\) by (3) and Hölder with exact heat exponents \(s/B,\ 1/N,\ r/B\) summing to \(1/2\). To bound the crossed clock, one companion packet can instead be any complete signed anchored \(Y_{\rm comp}\); its norm is the **original** separated one. The quantity in (6) is used at the two adjacent original sites of the electric mark, with precisely the same blank heat on both sides and the original partner. Cauchy–Schwarz on that trace costs \(\|Y_{\rm comp}\|_2\). This argument does not take a raw coincident variance of the path mark. It also does not trim low or high physical absolute energies.

For the same four-seam perturbation as in the [original KMS clock calculation](2026-12-12-wilson-kms-crossed-seam.md), at \(\theta=0\) the exact physical logarithmic derivative is \(-\tau^{-1}\int p(u)\alpha_{\tau u}(W)\,du\), with the positive logistic kernel \(p\) of total one. The real-time translates of the electric pair are obtained by conjugating the same \(Q_\mu\)'s by \(\bar H\) while leaving \(L\) unchanged. Untwisting their common time translation only changes \(v\) in (3)–(4), which are uniform. Hence for the **clock part only** of the autocorrelation \(J=\langle Y,g((\mathscr D-\omega_*)/\delta)Y\rangle_2\), with real smooth compactly supported \(g\), true physical \(\mathscr D=R_H-L_H\), and \(\rho=\min(s,r)\),
\[
 |\dot J_{\rm clock,0}|
 \le \frac{C K_0\, c_g}{\tau\delta}\,
        \|Y\|_2 [1+\log(B/\rho)+\beta a/\rho],
 \qquad c_g=(2\pi)^{-1}\int |t\widehat g(t)|\,dt .                 \tag{7}
\]
The Duhamel argument freezes the tested vector, keeps both orientations, and costs the true interval \(|t|/\delta\). A fixed scalar center \(\omega_*\) is allowed; if using one exact transferred momentum sector require translation-invariant seam tilt and the properly normalized sector source. Formula (7) is for one elementary edge autocorrelation; summing edges or spacetime terms needs a joint source-weighted bound and cannot be inferred by assigning the same norm to a sum. In a mixed bilinear electric–native crossed derivative the part replacing the electric edge has the same comparison with \(\|Y_{\rm comp}\|_2\); this does not price the other half's commutators automatically.

Even with \(\beta a\to0\) at a fixed physical guard and \(\tau\delta\gtrsim1\), (7) is bounded rather than necessarily vanishing. Nor is the normalization \(\beta h\) the normalization of the full selected native scalar. No arbitrary scaling of the exact temporal polynomial has been inserted.

## 5. Controls, limitations and decisive next use

- The exact earlier single-bond control shows why setting all **internal** \(\Pi_\eta\) to \(\Pi_0\) kills a real temporal plaquette insertion. Here the fundamental charge is kept and priced against the unchanged true physical trace. Equation (1) requires absolute values only for the weak-kernel *bound*, not for defining the signed order of the original source.
- The [UV electric innovation floor](2026-12-12-wilson-electric-innovation-floor.md) still rules out replacing this with a positive coincident electric-plus-magnetic variance. Equation (7) uses actual heat gaps and an original separated companion. It neither prices a shrinking guard automatically nor cancels all renormalization/contact terms of the physically normalized trace.
- Disjoint gapped spectators can have arbitrary thermal energy without changing the representation in Section 1 or the actual normalization. In exactly independent factors the original local commutators vanish; using the full unphysical trace or a high-absolute-energy cutoff would lose this fact. Massless Maxwell/log-soft, hidden-state and conserved-sector covariance controls still permit a surviving original response. No weak-coupling small-field or positive magnetic sign replacement was used.
- The microscopic multiplier \(W\) must be a bounded-strength weighted spatial price for (3); this is not an extensive action change or a claim of a small real-time commutator for every \(W\). At a changed seam with \(\theta\ne0\), \(\bar\alpha\) is no longer the same full Wilson step flow; the present charged pressure estimates have not been transferred. Bare spectral boundedness does not control the original marked-anchor covariance.

**Next:** use the exact Gauss-lifted formula with the complete fixed native signed cylinder and prove cancellation of its appropriately combined charged commutator insertions at the *physical* normalization. The newly quantified primitive pair is a legal member of that calculation. Need genuine isotropic real-time spatial/source decay and an absolute near-cone bound; the inverse-5/2 moment, null exclusion, common dense-family threshold and continuum construction are open.

[Independent-formula fixtures](verify-wilson-charged-electric-kms.mjs): 96 charged trace checks against the physical trace, 2,880 exact charged Schatten kernel comparisons, 208 literal two-end kernels and nonzero paired cancellations, and 24 numerical short-guard checks. Compact finite fixtures support the algebra. No external review, simulation of the continuum, or scientific priority claim.
