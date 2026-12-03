# Two adjacent plaquette traces omit a uniformly nonzero coarse observable

**2026-11-30. Actual pinned fundamental SU(2) coarse law at fixed level. Exact local negative test for a proposed loop dictionary; no claim that the normalized stress trace overlaps this omitted component.**

A candidate dictionary for the [masked separator response](2026-11-30-masked-pinned-rg-fine-separator.md) could use just the scalar face traces of two adjacent squares, allowing arbitrary nonlinear functions and conditioning on the exterior. On the actual noisy coarse law this cannot replace the full observables of those seven bonds. The outer rectangle resolves an explicit missing relative orientation. The [last-noise inverse](2026-11-30-pinned-su2-coarse-noise-inversion.md) identifies the smallest correction needed to read a product of the two plaquette traces before the noise.

## A local obstruction under the actual coarse law

Take a coarse 1 by 2 rectangle with distinct edges and vertices (no wrap identification), and let D be its seven bonds, including the common edge. Choose both oriented plaquette words based at one endpoint of that common edge with opposite traversal of the shared edge and with the adjacent words cancelling it. The two products can be written \(U=AH^{-1}\), \(V=HB\), where H is the one shared link or its inverse, and the three-bond words A and B use mutually disjoint outer bonds. The outer rectangle is \(UV=AB\). Use normalized fundamental traces \(p=\tfrac12\operatorname{Tr}U\), \(q=\tfrac12\operatorname{Tr}V\), \(r=\tfrac12\operatorname{Tr}(UV)\). All three are gauge invariant. This graph calculation is local and uses no stochastic assertion about the pinned likelihood before comparison with Haar.

Under independent Haar on the seven bonds, A,B are independent Haar and independent of H. Conditional on H, U,V are again independent Haar with law not depending on H. In quaternion coordinates,
\[
 r=pq-\sqrt{1-p^2}\sqrt{1-q^2}\,\omega\cdot\nu ,
\]
with \(\omega,\nu\) independent uniform directions on \(S^2\) given \(p,q\) away from the null poles. The conditional mean of \(r\) is \(pq\). Its conditional variance is \((1-p^2)(1-q^2)/3\), since the angular dot product has mean zero and second moment 1/3. The Haar integration yields exact regression loss \(3/16\), since each real coordinate square has mean \(1/4\) under the uniform quaternion.

Let W denote the observed output on every coarse bond outside D, and fix the retained level \(m<N\). The [actual last-step finite-energy bound](2026-11-26-blocked-trace-finite-energy.md) gives a conditional density on D bounded below by \(\exp(-7d_m)\) relative to product Haar, where \(d_m=4\widehat\beta_{m+1}|\mathrm{penalty}|\). This follows directly from the [pinned positive noise mixture](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/Block.lean#L43-L72) and [coupling band](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/History.lean#L195-L218). Thus for **any** real measurable predictor \(g(p,q,W)\),
\[
 E[(r-g(p,q,W))^2\mid W]\ \ge\ \tfrac{3}{16}e^{-7d_m}
 \quad\text{for almost every }W.
\]
For each exterior, use its conditional minorization before minimizing over functions of \(p,q\). This also bounds the expectation given W of the variance conditional on \(p,q,W\). It does **not** assert the actual optimal predictor is \(pq\), does not require small fields, and does not deteriorate with fine cutoff or period at fixed m. The lower bound may be numerically small and is not uniform as m varies. It applies to the noisy coarse output \(V_m\), not necessarily the tag-selected prediction \(Q_m\). Nor does it prove the matched fine trace requires a rectangle: that remaining overlap must be established with the actual trace marks.

## Exact shared-edge correction before the final noise

The degree decomposition for the same graph also supplies a usable coarse test. The average of \(pq\) in the shared link H alone, holding the outer words fixed, is \(r/4\). Indeed \(p\) is the real four-dimensional pairing of A with H, and \(q\) that of H with \(B^{-1}\); the orthogonal second moments of H are \(I/4\). Before this Haar average \(pq\) is the product of two fundamental coefficients in H. Its only irreducible components there are the singlet and twice-spin 2, since the fundamental SU(2) tensor square is the antisymmetric line and the three-dimensional symmetric square. The same assertion holds when one occurrence is written in the conjugate representation, since the fundamental is equivalent to its dual. Thus \(pq-r/4\) is pure twice-spin 2 in H, and both terms contain only fundamental coefficients on each of the six outer links. Consequently
\[
  \mathcal D_c(pq)
    =\lambda_1(c)^{-6}
       \left[\tfrac14 r+\lambda_2(c)^{-1}\big(pq-\tfrac14r\big)\right].
\]
Here \(\lambda_n(c)=I_{n+1}(c)/I_1(c)\) is the exact pinned multiplier. In particular multiplying the separately inverse-filtered plaquette traces would incorrectly divide by \(\lambda_1^8\) without resolving the two representations on H. The formula works for cross tests against the actual fine stress trace and other disjoint coarse dictionaries, by conditioning on the same full input and tags. It does not make \(p,q,r\) statistically independent.

## Checks and next target

The eight signed unit quaternions reproduce \(I/4\) exactly for the second-moment identities used here. The summed squared orientation residual over their 64 ordered pairs was 12, giving \(12/64=3/16\); the shared-edge singlet formula passed for 100 exact dyadic test pairs of outer words, including non-basis quaternions. The full conditional angular argument, not the finite fixture, establishes the Haar regression claim.

This rules out discarding the rectangle on the premise that two adjacent scalar face traces already encode all relevant local Wilson information. It gives a small corrected loop dictionary (two individual faces, the rectangle, and a resolved two-face product) for probing the fixed stress-trace response. The cross moment of that actual trace with the omitted direction, and any uniform upper bound on the residual beyond this dictionary, remain open. No physical correlation decay follows from this local obstruction.
