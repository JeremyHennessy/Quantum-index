# Genuine mixed Wilson marks on the same original transfer step

December 5, 2026 UTC. Research only. Base e9ed630c5df289de67a51cad78a1c06070feb549. This combines spatial endpoint marks and temporal plaquette insertions without splitting them into independent sources or moving either to an auxiliary time. Scope: finite compatible SU(2) pages, the original period, finite declared literal polynomials. This is a deletion comparison, not an upper bound on the amount of retained neutral signal.

## Exact marked slot

Take \(T=R^*R\), \(R=C^{1/2}\Pi M\), \(\Lambda=\|T\|\), \(Z=\operatorname{Tr}(T/\Lambda)^N\), \(z=Z^{1/N}\). At the two ordinary site slices let U,V be multiplication by real polynomials in fixed finite sets of spatial thermal plaquette deficits \(X_p=\beta h_p\). If the degrees are \(s_-,s_+\), assume their coefficient and size bounds have been fixed, or explicitly factor them out. Let D be the signed midpoint kinetic multiplier of the [literal temporal product](2026-12-05-native-temporal-plaquette-soft-cut-log-quadratic.md) at \(k\) distinct kinetic links of this same step, k fixed. This is the actual simultaneous insertion with slot \(U R^*D R V/\Lambda\). The midpoint Q projects onto the selected soft sectors, with \(P=I-Q\); Q commutes with D and with the marked-link electric cost W. Thus the original minus the edited slot is exactly \(U R^*Q D Q R V/\Lambda\); neither U nor V need commute with the transfer or Q.

Define \(u=\|QR/\sqrt\Lambda\|_{2N}/Z^{1/(2N)}\). We prove the original-normalized \(S_N\) defect bound
\[
C u^2 [1+\log(1/u)]^{s_-+s_++k},\quad 0<u\le1.
\]
When one thermal spatial plaquette appears on each side and one temporal plaquette crosses, the price is \(C u^2[1+\log(1/u)]^3\), with no extra power of β. At u=0 the defect is zero.

## A spatial multiplier at a conditioned half-step

For one endpoint H of degree s, put \(X=\sum X_p\) on its distinct local spatial support. Then \(|H|\le C_H(1+X)^s\). Cap at \(X\le L\) and leave the tail \(H_{>L}\) untouched. For any sufficiently small fixed \(\eta>0\),
\[
|H_{>L}|^2\le C e^{-\eta L}e^{2\eta X}.
\]
The squared \(S_{2N}\) norm of \(R H_{>L}/\sqrt\Lambda\) is \(\|H_{>L} T H_{>L}/\Lambda\|_N\). The latter operator is PSD. Its Nth power trace is the actual cyclic Wilson kernel product with \(H_{>L}^2\) on every site slice, irrespective of the sign of H. The pointwise bound above and the [joint native spatial-face marked-action estimate](manuscript-partial-color/MIDPOINT-ACTION-PROOF-2026-12-03.md#1-uniform-marked-wilson-moment-at-unshifted-lattice-times) price those translates uniformly on compatible pages with bounded \(\log(2+\beta)/N\). There is no unknown joint law: any repeated spatial face within a polynomial was already absorbed by its degree, before the tilt. The support at different translated times consists of distinct faces. Taking roots, and dropping Q only as an operator contraction, proves
\[
\frac{\|Q R H/\sqrt\Lambda\|_{2N}}{Z^{1/(2N)}}\le
C\left[(1+L)^s u+e^{-cL}\right].
\]

## Pay the crossing temporal mark on both sides

From the actual coefficient comparison for the k specified kinetic links, \(|D|\le C_k(1+W)^k\) and a strengthened native one-step \(T_+\) gives
\[
R^*Q|D|1_{\{W>K\}}Q R\le C e^{-cK}T_+
\]
in positive form order. This removes Q only because it commutes with the high positive multiplier. After sandwiching by H the left is still positive. The repeated trace of \(H T_+ H\) puts \(H^2\) on every original spatial slice and positive strengthened kernels between them. Compare those kernels **pointwise** to T and use the same true spatial marked-action estimate; no Loewner comparison of \(T_+\) with T is made. The high part of \(\||D|^{1/2}Q R H/\sqrt\Lambda\|_{2N}/Z^{1/(2N)}\) is thus at most \(Ce^{-cK}\), after adjusting constants. On \(W\le K\) its norm is bounded by \(C(1+K)^{k/2}\) times the preceding capped spatial bound. Take \(K,L\) appropriate fixed multiples of \(1+\log(1/u)\); the half-bound is \(C u[1+\log(1/u)]^{s+k/2}\). Both endpoints are paid separately and Schatten Hölder applied to \(K_U^*\operatorname{sgn}(D)K_V\), \(K_H=|D|^{1/2}QRH/\sqrt\Lambda\), proves the claimed error. u=0 gives \(QR=0\) on the page. The same estimates with Q=I bound the unedited slot by Cz; the edited one uses the fact that P commutes with \(|D|\) so that its positive half-norm is bounded by the unedited half-norm. These bounds concern the matched N, not a trace on a different temperature.

## What can be said about a physical prefactor

Consider a declared finite-slot word class, or a finite linear combination of such words, using these fixed local degrees and supports. For the changed slots use disjoint original steps (spatial endpoint factors may share a slice across adjacent steps). Apply Hölder with \(S_N\) per marked step and blank \(S_{N/\ell}\) allocations to fill the original period; telescope using the just-proved edited and unedited bounds. Consequently the absolute difference, always divided by original Z, is at most the soft-leakage budget times the coefficient and unchanged step norm envelope. Suppose that envelope, **including any physical prefactors and the sum over terms**, is at most \(C a^{-b}\), and there are at most \(C a^{-d}\) edited steps per word with bounded degrees. On pages where each changed cut actually accommodates \(m\) marked stars with \(u\le C e^{-c_0 m}\), taking m a sufficiently large fixed multiple of \(\log(1/a)\) pays any prescribed mesh power. To see uniformity in u below its advertised upper, \(u^2(1+\log(1/u))^p\le C_p u\) for fixed p. The same argument covers a partition change at unmarked cuts; changing the denominator additionally requires it to stay separated from zero relative to original Z. No arbitrary change of period or summability over all frequencies is concluded.

A gradation or an asserted bounded norm of the continuum field does not establish the required finite-slot decomposition or polynomial coefficient envelope for the actual complete normalized native stencil. This result only shows that a polynomial physical prefactor by itself is not fatal for the above literal subclass. Even for eligible words, preserving the original normalized stress trace under soft cuts does not give a smaller upper bound on what survives. D1, covariance of exterior means, inverse-five-halves moment, and the common physical gap all remain open. The separate manuscript and priorities are unchanged.

**Verification:** separate internal mathematical referee checked the actual same-step insertion, two conditioned tails, relative normalizations and distinct supports. [Fixtures](verify-wilson-literal-mixed-mark-soft-cut.mjs) give 144,000 exact signed mixed-slot cut identities and 1,014 numerical balancing checks. These are not a continuum verification or external peer review.
