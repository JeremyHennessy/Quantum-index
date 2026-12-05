# Uniform critical detection of all 25 soft cuts by Jack theory

December 5, 2026 UTC · Track B · base cff987868b73910d843923765b7755e4fa55059a. For every positive integer L set \(n=32L,K=8L,r=6L,m=2L\). Write \(U\subset R_n\) for the true sum of all 15 soft pair and 10 complementary triple ranges with inclusive cutoff K. Write \(E\) for the classical common plane section as in the [common plane-jet criterion](COMMON-PLANE-JET-KERNEL-2026-12-05.md). Then
\[
                        U\cap E^{6L}R_{2L}=\{0\}.
\]
Thus the plane jets at the critical depth \(6L\) distinguish the actual image at **every** grading of this progression. No rank formula for the sum of distinct cut slots follows. The [first](CRITICAL-N32-PLANE-JET-KERNEL-2026-12-05.md) and [second](CRITICAL-N64-PLANE-JET-KERNEL-2026-12-05.md) exact minors remain independent finite corroboration and are not inductive input.

## 1. The ten possible residual directions

Anchor carrier 6 at \((0,1)\) and write the other spinors as \((1,z_i)\), \(1\le i\le5\). In this chart \(E=\Delta\) up to a nonzero scalar, with \(\Delta=\prod_{i<j}(z_j-z_i)\); put \(Z=\prod_i z_i\). The [earlier critical node reduction](FULL-MIXED-PLANE-JETS-AND-NODE-DEFECT-2026-12-05.md) shows that a possible residual \(P=\Delta^r G\) has \(G\in R_m\), and its corner coefficients \(z_i^m z_j^m\) are the values at the ten quotient nodes labelled by unordered three-plus-three splits (the chosen pair joins carrier 6). In the even progression both the divisor power and the node evaluations are untwisted under \(S_6\). The residual injects equivariantly into the node permutation module, which is \({\bf1}\oplus W_9\) with \(W_9\) irreducible: its action is 2-transitive. For completeness, injectivity also follows below from the positive inner product. The classical quotient geometry is attributed to [Howard–Millson–Snowden–Vakil, Theorem 1.2](https://arxiv.org/pdf/0909.3230#page=3).

Let B be the complete space of five-variable homogeneous polynomials of degree \(2m\) with each exponent at most m. Let \(B_<\) omit the ten monomials \(z_i^m z_j^m\). No invariance is required of either test space. For every \(H\in B_<\), the polynomial \(Z^{2r}H\) has each exponent \(\ge12L>4L\), every pair degree \(\ge24L>20L\), and every pair degree \(\le28L-1\). These strict bounds avoid **all** three cut supports: star pair (one exponent ≤4L), triple (a pair degree ≤20L), nonstar pair (a pair degree ≥28L). Hence the ordinary torus coefficient pairing of \(P\in U\) with \(Z^{2r}H\) vanishes. Since \(\Delta/Z^2\) is real on the unit five-torus and r is even, this is exactly
\[
 0=\int_{\mathbb T^5}|\Delta(z)|^r\,G(z)\overline{H(z)}\,d\tau(z).
\]
Define \(J=B\ominus B_<\) in this positive circular form. Every residual representative \(G\) lies in J, and the corner-coefficient map from J to the ten-dimensional pair permutation module is an isomorphism: zero corners puts G in \(B_<\), so the kernel is zero, and dimensions agree. This map is \(S_5\)-equivariant. The \(S_6\) statement above concerns the residual itself, not an extension of the ambient J to all six anchored charts.

## 2. Determine two decisive \(S_5\) components of J

Set \(\alpha=2/r>0\). Let \(Q=P^{(\alpha)}_{(m,m)}\) be the monic symmetric Jack polynomial in five variables. The finite circular weight is precisely \(|\Delta|^{2/\alpha}\). Its orthogonality and dominance triangularity are the classical [Macdonald, Chapter VI §10, equations (10.35)–(10.36)](https://math.berkeley.edu/~corteel/MATH249/macdonald.pdf#page=394). At degree \(2m\), partitions with largest part at most m are exactly those dominated by \((m,m)\); the strict lower partitions give the symmetric subspace of \(B_<\). Therefore Q is orthogonal to symmetric \(B_<\); averaging an arbitrary H over \(S_5\) gives orthogonality to the full \(B_<\), so \(Q\in J\). The corner coefficients of Q are all one. Q spans the single \(S_5\)-fixed line in J.

Let \(D_i=z_i\partial_i\). The classical Cherednik operators
\[
 \xi_i=\alpha D_i+
 \sum_{j<i}\frac{z_i}{z_i-z_j}(1-s_{ij})+
 \sum_{j>i}\frac{z_j}{z_i-z_j}(1-s_{ij})+1-i
\]
are self-adjoint in this same inner product ([Baker–Forrester equations (1.2),(1.5)](https://arxiv.org/pdf/q-alg/9612003#page=2); [Knop–Sahi Lemma 3.1(b)](https://arxiv.org/pdf/q-alg/9610016#page=5), which suffices because \(1/\alpha=3L\) is integral). Each \(\xi_i\) preserves B and \(B_<\). In each divided difference acting on a monomial, the two varied exponents have the same sum as before and each is between the old minimum and maximum. The count of exponents equal to m cannot increase: any changed pair of exponents could contain two m's only if their original pair already did. This checks support for all the terms without any inference from finite rank. It follows by self-adjointness that each \(\xi_i\) preserves J. Since Q is symmetric, the divided differences vanish on it and \(D_iQ\in J\). Thus
\[
 H_i=(D_i-2m/5)Q\in J .
\]
Their corner vectors have entries \(m(1_{i\in\{u,v\}}-2/5)\) at pair \(\{u,v\}\); they span the four-dimensional standard representation (one relation \(\sum_iH_i=0\)). This copy is unique: an equivariant map from the permutation module on five letters to the pair permutation module is specified by a vector fixed by a single-letter stabilizer, which has two orbits on pairs. The trivial line accounts for one of those two copies, leaving one standard copy. The pair sums \(v_u+v_v\) for \(\sum_i v_i=0\) also exhibit it concretely in the centered nine-dimensional node module.

## 3. Translation invariance eliminates both components

Every genuine chart polynomial \(G\in R_m\) is translation invariant: the common determinant-one unipotent map \((1,z_i)\mapsto(1,z_i+t)\) fixes the anchored sixth spinor. It has positive homogeneous degree \(2m\ge4\), so \(G(1,\ldots,1)=0\) and all first derivatives at that diagonal vanish (translation invariance carries them to the origin). The residual is \(S_5\)-stable and contained in this translation-invariant space.

The monomial coefficients \(c_\gamma\) of Q are nonnegative by [Knop–Sahi Theorem 1.1 and the positive monic normalization](https://arxiv.org/pdf/q-alg/9610016#page=2); the top corner coefficients are one. Therefore \(Q(1^5)>0\), so the trivial line is excluded. For the standard subspace,
\[
 \partial_i H_i(1^5)=\sum_\gamma c_\gamma\gamma_i(\gamma_i-2m/5)>0.
\]
Symmetry and homogeneity make the normalized \(c_\gamma\) distribution's mean of \(\gamma_i\) equal to \(2m/5\); the displayed sum is its variance times \(\sum_\gamma c_\gamma\). The variance is strictly positive because corner exponents with \(\gamma_i=0\) and \(\gamma_i=m\) both occur. So the irreducible standard copy is not contained in the translation-invariant space and has zero intersection with it. If the actual residual contained \(W_9\) as an \(S_6\)-module, its restriction would contain the unique \(S_5\) standard copy, by the pair-sum map just described. This is impossible. Semisimplicity over \(\mathbb C\) and the untwisted node decomposition now force zero residual.

## Verification and scientific status

Separate internal mathematical review checked both the trivial and nontrivial argument, the precise torus form and the \(S_6\) to \(S_5\) inference. [Exact diagnostics](verify-uniform-critical-mixed-plane-jet-kernel.mjs) performed 119,883 Hermitian constant-term checks, 4,848,630 support checks and 40 node-map checks. The computations corroborate identities; proof of the full progression is the argument above. The prior-art check identifies the established Jack and Segre inputs, not a priority certification for their use in this critical mixed-cut problem. This is an additive manuscript result; the frozen manuscript is unchanged, readiness remains B, all-size full mixed rank and scientific originality remain unestablished, and there is no implication for physical transfer energies or the mass gap.
