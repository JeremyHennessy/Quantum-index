# An actual compact Wilson two-band cancellation for the exterior stress

December 18, 2026 UTC · Track A/C–D1 · genuine finite-volume vacuum dynamics in the **strong-electric**, not the physical weak-coupling regime. The exact ordinary force/exterior decomposition carries order-one components near one kinetic band which cancel in the complete stress. Turning on the actual compact interaction regenerates a calculable exterior component in the lower plaquette band and only a small complete-source weight in the higher band. This provides a quantitative counterexample to separate positive tail tests for the three source pieces as a faithful estimate of their sum.

## 1. Original finite periodic model and distinct spectral subspaces

Use \(V\) sites on a three-torus of side lengths at least seven, physical Gauss space, round unit \(S^3\) link metric, \(H/a=-\Delta+gW\), and \(g=\kappa/a\) (so \(g=2\kappa^2\) on the adopted clock). Work at each fixed finite box for small \(g\ge0\). Let \(r_p=\operatorname{ReTr}(U_p)/2\), \(B=\sum_p r_p\), \(W=3V-B\). Let \(R=\sum_e T_e\), the **whole** smooth exterior mark of the [exact ordinary split](2026-12-18-wilson-staple-exterior-stress-split.md). Its Haar-centered version is
\[
 C=R-12(3V)=-2\sum_{e}\ \sum_{\{p,q\}:p,q\ni e}r_{p\diamond q},
\]
where \(p\diamond q\) is the length-six bypass loop obtained by deleting the common edge, and its trace is independent of that edge. Two distinct faces sharing an edge define a length-six support with a unique interior lattice chord (check the planar rectangle and the bent pair); distinct pairs give distinct supports. No wrap identification occurs at the stated sizes. All statements below concern actual interacting projectors \(P_j(g)\) for \(j=12,18\), given by Riesz contours isolating the clusters from \(-\Delta\), and the positive real normalized vacuum \(\Omega_g\). The exact unshifted band E should be shifted by the actual ground eigenvalue to read excitation energies; no claims as new energy thresholds are made. Local weights on these bands only. Analytic bounded perturbation justifies derivatives of these clusters at each fixed box; see [Kato, VII §1](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/kato1.pdf#page=429). Constants in all the remainder terms may depend on the entire box.

The unperturbed plaquette and bypass traces lie exactly at energies 12 and 18, respectively, since the quaternion fundamental has round Laplacian eigenvalue 3 at each incident link. At energy 12 the only physical carriers are the single elementary plaquette traces: a nontrivial physical edge graph has no leaf (a nontrivial single representation has no invariant at a one-valent vertex), hence contains a cycle of length at least four here, and each nontrivial edge costs at least 3; four fundamental links at a simple square leave one singlet contraction. At energy 18 we need not classify the entire cluster. The calculations below explicitly project onto it without ignoring other possible states. Haar traces with distinct supports are orthogonal since a fundamental edge occurring on only one side has mean zero. Each loop has Haar squared norm \(1/4\) because its holonomy is Haar. Thus
\(\|B\|^2=3V/4\) and \(\|C\|^2=18V\).

## 2. The two necessary Haar fusion coefficients

For the shared unit quaternion \(u\), write \(r_p=u\cdot s_p\), \(r_q=u\cdot s_q\). Averaging \(r_pr_q\) over the shared link exactly gives \(r_{p\diamond q}/4\) by isotropy of the second moment. The remainder is the degree-two traceless harmonic there, of link energy 8. Every one of the other six links remains fundamental, so the remainder is at 26, not 18. Disjoint edge supports (even when touching at vertices) give energy 24 for two distinct plaquettes with no shared edge. A squared single plaquette is a constant plus its spin-1 character, at energy 32. Hence
\[
 P_{18}(0)B^2=\tfrac12\sum r_{p\diamond q}=-C/4.
\]
For the reverse product, parity of the edge spin under changing one link sign forces a bypass loop in \(B C\) to be the symmetric difference of two elementary plaquettes if it is to have a plaquette projection. Its unique chord forces that pair to be the original adjacent pair. For adjacent \(p,q\),
\[
 \langle r_q,r_p r_{p\diamond q}\rangle=\tfrac14\|r_{p\diamond q}\|^2=1/16 ,
\]
so the coefficient on \(r_q\) is \(1/4\). Each face has twelve distinct partners counted through four edges and three other faces per edge. With the \(-2\) in \(C\), this proves \(P_{12}(0)B C=-6B\). Both coefficients use the original Gauss-invariant traces, not a projected ansatz with one quaternion for an entire bath.

## 3. Actual vacuum transitions and first-order interference

Since the constant part of \(W\) shifts no energy differences, use interaction \(-gB\). Then \(\Omega'_0=B/12\). For a vector in the unperturbed \(l\)-cluster, \(l\ne j\), differentiation of the Riesz projector maps it into the \(j\)-cluster as \(P_j(0)(-B)P_l(0)/(j-l)\). Constants in multiplication marks can be dropped even at \(g>0\) because \(P_j(g)\Omega_g=0\). Thus
\[
 \begin{aligned}
 P_{12}(g)C\Omega_g
  &=g(1/6+1/12)P_{12}(0)BC+O_V(g^2)
    =-\tfrac32 g B+O_V(g^2),\\
 P_{18}(g)W\Omega_g
  &=g(1/6-1/12)P_{18}(0)B^2+O_V(g^2)
    =-\tfrac{g}{48}C+O_V(g^2).
 \end{aligned}
\]
These are amplitudes before multiplying by the shared physical-stress factor \(2\kappa/\sqrt V\). With the lattice rest normalization \(V^{-1/2}\) alone, the corresponding positive vacuum weights are \(27g^2/16+O_V(g^3)\) and \(g^2/128+O_V(g^3)\). The common-band Gram cross weight of \(W,C\) is \(+9g/8+O_V(g^2)\) in the lower cluster and \(-3g/8+O_V(g^2)\) in the upper cluster, also divided by \(V\). The signs differ in the actual compact original system.

There is an exact cancellation at \(g=0\) behind the small upper-band weight. In \(\sum_eW_e^2\), only \(2 r_pr_q\) with adjacent distinct faces supplies a contribution to 18. Its projection is \(\tfrac12\sum r_{p\diamond q}=-C/4\) (viewing multiplication as a vector on the constant vacuum). Since \(32W=\sum_e(|\nabla_e W|^2+T_e+W_e^2)\), the upper projection of the force square sum must be \(-3C/4\). Thus the three amplitudes in the exact split are in proportions \((-3/4,1,-1/4)\) in this band, and cancel exactly at zero coupling. At small nonzero \(g\) each individual amplitude has a nonzero limit while the complete magnetic amplitude is \(O_V(g)\). A proof requiring all three positive spectral costs to be small in order to make their actual sum small would miss this rigorous cancellation. This concerns spectral matrix elements, not negativity of any diagonal Gibbs spectral measure.

## 4. What the result does and does not buy

This is a finite-volume compact quantum benchmark with the true perturbation and ground-state response retained, rather than a Maxwell-only falsification. It specifies two opposite signs a valid neutral stress mechanism must allow. In particular, an exterior mark is not an autonomous spectral sector: the very same local plaquette interaction mixes it into the plaquette band at first order. It pays neither arbitrarily small positive frequencies, nor common high thermal energies, nor any uniform strong-to-weak coupling continuation. At large \(\kappa\) these explicit bands cannot be extrapolated; no spin label is substituted for physical energy. The next decisive test is to keep the corresponding signed cancellations under an actual weak-Wilson, source-relative bound. No extrapolation to the continuum or mass gap.

[Internal fixture](verify-wilson-exterior-stress-two-band-2026-12-18.mjs) ran 67,835 checks of support/parity bookkeeping, exact second-moment cubature and the coefficients. The analytic Riesz argument, not the fixture, concerns Wilson spectra. No frozen manuscript or readiness change.
