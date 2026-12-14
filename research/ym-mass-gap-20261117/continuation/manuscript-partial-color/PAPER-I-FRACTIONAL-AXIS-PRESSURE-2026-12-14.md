# Paper I: source-weighted Wilson normalization by a fractional cover of stationary axes

December 14, 2026 UTC · additive Track B1 theorem and dependency review · exact base 4f23cddd511d2cae14d22bedff0c26b5516310b8. No change to the frozen manuscript or its readiness.

**Result.** For fundamental SU(2), a physically stationary transfer direction is not necessary to pay the original source-relative partition. The exact requirement of the new argument is a cover of the *affected plaquette planes* by axes along which the background coupling is stationary. The same face may spend its weakening fractionally across both of its eligible axes. This gives a sharper product on homogeneous pages, and removes the auxiliary reflection-tiling and finite-size pressure guards in the existing reflected hard-color upper for a class of genuinely layered source profiles, including arbitrary physical-time layering. The two physical half-histories must still be actual adjoints. No bound for arbitrary nonnegative sources or arbitrary nonstationary profiles is claimed.

## 1. Single-axis normalization in one genuinely stationary direction

Use probability Haar on an actual nonaliasing four-dimensional periodic lattice with fundamental SU(2) Wilson weight \(\exp[-\sum_p b_p v(U_p)]\), \(b_p>0\) and \(v(g)=1-\frac12\operatorname{tr}g\). The background coefficients can vary with position and orientation. Call an axis \(\mu\) stationary when translation by one step in that direction leaves **all** \(b_p\) invariant. Suppose first that only plaquettes containing \(\mu\) are weakened, by \(b_p\mapsto (1-\delta_p)b_p\) with \(0\le\delta_p<1\). Use \(\mu\) as the auxiliary transfer direction for this partition estimate. The actual unmarked transfer then repeats one \(T_\mu=M_\mu K_\mu M_\mu\) at all steps. \(M_\mu\) need not be homogeneous on its slice. Likewise \(K_\mu\) is a tensor product of central convolutions whose positive reference parameters can be different on every transverse link. Stationarity in \(\mu\) is exactly what repeats both factors with their actual inhomogeneous transverse weights.

The [fundamental one-link order and exact vacuum ratio](PAPER-I-SU2-TRANSFER-NORMALIZATION-2026-12-13.md#1-the-one-link-comparison-including-the-exact-constant) give
\[
 0\le K_{(1-\delta)b}\le D_b(\delta)K_b,\qquad
 D_b(\delta)=\frac{\lambda_0((1-\delta)b)}{\lambda_0(b)}
        \le (1-\delta)^{-3/2}.
\]
Apply each comparison on its own link, with centrality preserving the full \(\mu\)-Gauss space. A modified step then obeys \(0\le\widetilde T_{\mu,t}\le d_t T_\mu\), \(d_t=\prod_{p\text{ altered at }t}D_{b_p}(\delta_p)\). In this auxiliary clock with original length \(N_\mu\), min–max on the separate positive sandwiches and \(N_\mu\)-factor Schatten Hölder on the genuine trace yield \(Z_{\rm altered}/Z_{\rm original}\le\prod_t d_t\); the common denominator is \(\operatorname{Tr}T_\mu^{N_\mu}\). This is the original partition with actual temporal links and full Haar gauge closure. The original hard observable is still measured in its original direction. One does not equate physical Hamiltonians or Gauss-slice Hilbert spaces for different axes.

## 2. Split a single weakening across its two axes

Let \(S\) be a set of stationary axes and \(\gamma_\mu>0\) their probability weights, \(\sum_{\mu\in S}\gamma_\mu=1\). For a plaquette \(p\) put \(\Gamma_p=\sum_{\mu\in S\cap\operatorname{axes}(p)}\gamma_\mu\). Only affected faces need have \(\Gamma_p>0\). Put \(A_p=b_p v(U_p)\). If \(0\le\epsilon_p<\Gamma_p\) for every affected p, decompose each original action tilt *exactly* as
\[
 \epsilon_p A_p=\sum_{\mu\in S\cap\operatorname{axes}(p)}
          \gamma_\mu\,(\epsilon_p/\Gamma_p)A_p .
\]
Generalized scalar Hölder under the unchanged original Wilson law uses exponents \(1/\gamma_\mu\). In the \(\mu\)-factor all tilted faces contain \(\mu\), with relative weakening \(\epsilon_p/\Gamma_p\). Applying §1 gives the recognized original-law comparison
\[
 \mathbb E_b\exp\Big(\sum_p\epsilon_p A_p\Big)
 \le \prod_{p}\big[D_{b_p}(\epsilon_p/\Gamma_p)\big]^{\Gamma_p}
 \le \prod_{p}(1-\epsilon_p/\Gamma_p)^{-3\Gamma_p/2}.                \tag{1}
\]
No new partition replaces the common reference, and no tilted background is needed to be stationary. This price is optimal for this bound at fixed \(\gamma\) among splitting the same \(\epsilon_p\) over eligible axes: \(\log D_b(t)\) is convex by Hölder on its one-link Laplace integral, so weighted Jensen chooses equal relative tilts among the eligible factors. This is not a claim that (1) is the optimal possible Wilson probability bound.

On a homogeneous four-axis page, take all \(\gamma=1/4\). Every plaquette then has \(\Gamma_p=1/2\): relative weakening \(\epsilon_p<1/2\) is permitted with factor \((1-2\epsilon_p)^{-3/4}\). For \(0<\epsilon_p<1/3\) it is strictly smaller than the old three-class factor \((1-3\epsilon_p)^{-1/2}\): both log derivatives agree at zero, then the new denominator \(1-2\epsilon_p\) is larger. Uniform \(1/2\) is the largest worst-plane coverage from a probability vector on four axes, since the average of the six pair weights is \(1/2\). If all spatial axes are stationary but physical time is not, take weights \(1/3\) on the three spatial axes: a temporal face has \(\Gamma_p=1/3\), and a spatial face \(2/3\). All six face orientations are still covered. If only two transverse axes are stationary, profiles may vary in **both** other coordinates; the plane using only the nonstationary axes is unpriced. It is enough that the actual witnesses avoid that plane. For example, if the original temporal axis is not stationary, an exposed witness square lying in the two stationary spatial directions has all six of its own faces covered. This is a witness-geometric restriction, not a claim that every star has such a choice.

## 3. Reinsert into the actual marked hard inequality

In the [original reflected marked dependency theorem](PAPER-I-REFLECTED-MARKED-UPPER-DEPENDENCY-2026-12-12.md#2-reconstruct-the-link-in-the-proof-where-the-source-enters), keep the actual \(L_F,L_F^*\) blocks, original period \(N=2rk\), and face-disjoint exposed single-twist witnesses for the two hard endpoint lists. The source must still be a site mark unchanged by twisting the kinetic seam; its repeated original weight and reflection produce a genuine positive Wilson coefficient profile \(b_p=\beta a_p\), with \(a_p\ge\lambda>0\). Require stationary axes covering each actual charged witness face with \(\Gamma_p\ge g>0\) independent of volume and parameters. Here \(g\) is a coverage fraction, not a coupling. Nothing requires the profile to have spatial chessboard blocks with even counts; it can vary arbitrarily in the allowed nonstationary coordinates. The physical-time assembly still uses the two exact adjoint halves; mere positive weights without that assembly do not give the same Schatten-ratio formula.

The missing source-relative moment is exactly the expectation under this **effective marked Wilson law** of \(\exp(\tau\beta\sum_p d_p v_p)\), where \(d_p\) is the occurrence count in the actual witnesses. Within each list the witnesses are face-disjoint, adjacent time seams at most double-charge an original spatial face, and \(\sum_p d_p=6km\). Choose fixed \(\tau>0\) small enough for the old six-face chord weakening and with \(2\tau/\lambda\le g/2\). The relative tilt is \(\epsilon_p=\tau d_p/a_p\), and \(\epsilon_p/\Gamma_p\le1/2\). Then (1) gives
\[
 \log{\cal M}_F(\tau)
 \le\frac32\sum_p\Gamma_p[-\log(1-\epsilon_p/\Gamma_p)]
 \le 3\sum_p\epsilon_p
 \le18(\tau/\lambda)km .
\]
This is the numerator divided by the original **marked** partition, not by the bare unmarked partition. It removes the previous \(\log(2+\beta)/V\) guard and dissemination class requirement for the covered profiles. Plugging into the existing normalized signed-kernel/Schatten step gives the matching upper \(C^{km}\prod_i w_i^k\) on the actual hard ratio, where \(w_i=\min(1,D(R_i)\beta^{-3/2})\). For the matching lower retain the previous positive submask and inverse-sign argument with its per-hit upper coefficient cap, for instance \(a_p\le\Lambda\). This proof does not change the distinction between reflected hard histories and arbitrary unequal hard words (for the latter, the existing mean-over-submasks lower is the supported statement). No reflection positivity of an auxiliary inhomogeneous infinite page is assumed; positivity of the exact repeating transfer in each chosen stationary direction suffices for (1).

## 4. Checks against proposed overextensions

* **Nonstationarity is not free.** Separate positive form upper bounds between unrelated steps do not order the cyclic trace. In an explicit finite example take positive definite entrywise-positive
\[
 T=\begin{pmatrix}3&1\\1&3\end{pmatrix},\quad
 T'=T-\tfrac12(1,-1)^{\mathsf T}(1,-1),\quad
 C=\begin{pmatrix}41&20\\20&11\end{pmatrix},\quad
 D=\begin{pmatrix}11&20\\20&41\end{pmatrix}.
\]
Then \(0<T'\le T\) but \(\operatorname{Tr}(T'CD)-\operatorname{Tr}(TCD)=189>0\). This is an exact finite operator control, not a counterexample inside a fully nonstationary SU(2) Wilson law. It explains the need for an actual repeated reference or a different argument. In the original physical clock an allowed layered profile may itself have noncommuting steps; no one tries to order that word here.
* **The exact exponent is group-dependent.** Even for a single normalized compact U(1) link at \(b=1\), \(b\mathbb Ev=1-I_1(1)/I_0(1)>1/2\). The Bessel series give \(2I_1(1)<I_0(1)\): their \(k=0\) terms agree and for \(k\ge1\) the former terms are divided by \(k+1\). Thus replacing \(3/2\) by \(\dim(G)/2\) with the same constant-one weakening ratio fails at sufficiently small positive weakening for \(G=\mathrm U(1)\). This does not preclude U(1) or other positive groups having analogous bounds with different constants, nor alter the separate compact-group reflected theorem.
* **Positive profiles and true source weights matter.** The [actual local cancellation control](PAPER-I-REFLECTED-MARKED-UPPER-DEPENDENCY-2026-12-12.md#3-adversarial-reconstruction-a-strictly-positive-local-native-source-can-remove-the-price) removes an incident spatial action and drives trivial-color retention to one. It violates the lower coefficient cap; being bounded and positive alone is not an upper-bound hypothesis. Signed sources and anisotropy with vanishing \(a_p\) remain outside this proof.

## Attribution and explicit scope

[Lüscher, (17)–(23) and Proposition 1](https://bib-pubdb1.desy.de/record/396349/files/7611148.pdf#page=7) gives the standard physical transfer construction; [DLMF §10.29](https://dlmf.nist.gov/10.29) supplies the classical Bessel recurrences. The factor and repeated reference argument were already in the preceding SU(2) note; the split is classical generalized Hölder plus convexity, not a new norm principle. [Biskup–Chayes–Starr, Theorem 2.4](https://arxiv.org/pdf/math-ph/0509017#page=9) disseminates events in a reflection-positive tiling and does not supply (1) for covered layers without that tiling. [Draper–Gupta, §3.2 (47c)](https://arxiv.org/html/2610.23681v1#S3.SS2) concerns the genuinely projected Wilson seam in a different transferred observable; neither their insertion nor ordinary stability supplies the normalized fractional-axis product or its use in this actual hard reflected upper. Classification: a nontrivial scope and constant refinement, literature priority unresolved. No physical gap, signed stress bound or externally peer-reviewed readiness claim.

The [independent finite controls](verify-paper-i-fractional-axis-pressure-2026-12-14.mjs) verify the fractional-cover allocations and strict constant comparison, 45 inhomogeneous-transverse stationary finite-transfer ratios against direct periodic summation, and both exact adverse controls. The finite transfer model is not a replacement for the actual compact SU(2) proof above. No changes to the earlier frozen proof or its scope.
