# Paper II: growing physical star directness beyond multiple localized residue relations

December 13, 2026 UTC · Track B B2 · exact base d286bef66fb56e2a9d7ca70ae05d7212c0a10ee9 · additive internal theorem only.

**Result.** For four or five soft pair cuts through one carrier, we prove exact directness in the actual multihomogeneous six-slot space through a linearly growing interval in which generic binary localization already has nonzero relations. The argument recovers the entire auxiliary numerator with no extra poles, then forces a large Vandermonde factor by a rectangular Schur minor at each pair collision. The original per-leaf caps rule out all such relations at once. There is an unequal-degree and unequal-cutoff version. This advances an actual addition-map rank, not just a map between pair overlaps. It does not yet settle simultaneous relations involving both centers.

## 1. Main theorem in original degrees

Let the center have degree \(n\), and select \(3\le k\le5\) original leaf slots with degrees \(n_j\). Other spectator slots may be held unchanged. Let the selected range in the original polynomial space be the \([0j]^{m_j}\)-divisible part, \(0\le m_j\le\min(n,n_j)\), and put
\[
 s_j=n-m_j+1,\quad q_j=s_j-1,\quad d=\sum_{j=1}^{k}s_j-n-2 .
\]
For physical SU(2) pair cutoffs use \(m_j=\max(0,\lceil(n+n_j-K_j)/2\rceil)\), omitting empty ranges; standard fusion makes the divisible part exactly the range in the invariant space. If \(\sum s_j\le n+1\) the earlier binary directness applies. Otherwise assume
\[
 0\le d\le\min_j q_j.
\]
The **original** ranges have direct sum if for at least one selected leaf \(j\),
\[
 \sum_{i\ne j}(s_i+s_j-1-2d)>n_j+s_j.                        \tag{1}
\]
This is a statement even before taking the invariant part of the original polynomial space; applying it does not require commutation of the orthogonal physical cutoff projectors. A negative residual dimension does not arise: given directness, the physical rank is exactly the sum of the true single-cut ranks. We give a sufficient condition, not a necessary one.

For equal degrees \(n\) and equal inclusive cutoff \(K<n\), write \(q=\lfloor K/2\rfloor\), so \(s=q+1\) and \(d=k(q+1)-n-2\). Condition (1) becomes the simple strict inequality
\[
                 (k-3)q>(2k-3)d.                              \tag{2}
\]
For four spokes one can take all \(0\le d\le\lfloor(q-1)/5\rfloor\) when \(q\ge1\); for five spokes, \(0\le d\le\lfloor(2q-1)/7\rfloor\). The previously exact first overload is the case \(d=0\); here \(d\) can grow linearly. At the endpoint scales \(n/q\to19/5\) (four) and \(33/7\) (five), the certified inclusive highest-weight ratios approach \(10/19\) and \(14/33\) respectively. Use the actual finite strict inequalities, not the limiting ratio as an endpoint theorem.

For six equal slots,
\[
  \operatorname{rank}(\text{star sum})
    = k \big((n+1)(q+1)^2-q(q+1)(q+2)/2\big),
\]
with the common kernel dimension given by subtraction from \(D_n=((n+1)^3+n+1)/2\). For example, four spokes at \(q=6,n=25\) have rank 4,424, and five at \(q=4,n=22\) have rank 2,575. Each of these is two grades below localized directness. In particular \(n=4q\) for four and \(n=5q\) for five are covered for \(q\ge11\); the localized relation space at those grades is 3- and 4-dimensional respectively. These are not generic-fiber rank calculations promoted by continuity.

## 2. Exact raw numerator parameterization

Put selected leaf spinors in their dense affine chart \(u_j=(1,t_j)\), use \(L_t(Z)=Z_1-tZ_0\) for the center. Any remaining affine coordinates can be adjoined below. Over their fraction field the component spaces \(L_{t_j}^{m_j}\operatorname{Sym}^{q_j}Z\) saturate center degree \(n\); the usual binary apolar annihilator would have to be divisible by a product of distinct factors of total degree \(\sum s_j>n\). Thus the kernel of localized addition has dimension \(d+1\).

For a polynomial \(N(t)\) of degree at most \(d\) over that field, take the \(k\) residues of
\[
 \frac{N(t)L_t(Z)^n\,dt}{\prod_i(t-t_i)^{s_i}}.                \tag{3}
\]
The pole at \(j\) takes at most \(q_j\) derivatives, so its component has the required bracket factor; \(n+d=\sum s_i-2\) ensures zero residue at infinity and the components sum to zero. To see that the map is injective, at a fixed leaf \(i\) expand in the independent center coordinates \(L_{t_i},Z_0\). Write
\[
 N(t_i+w)=\sum_{r=0}^d N_{i,r}w^r,\qquad
 C_\ell=[w^\ell]\prod_{j\ne i}(t_i-t_j+w)^{-s_j},\quad C_{\ell<0}=0 .
\]
The coefficient of \(L_{t_i}^{n-u}Z_0^u\) is \((-1)^u\binom nu\sum_r N_{i,r}C_{q_i-u-r}\). Using \(u=q_i,q_i-1,\ldots,q_i-d\) recovers the \(d+1\) Taylor coefficients by a triangular system with nonzero diagonal \(C_0\) after removing the displayed binomial factors. This recovers \(N\) uniquely. Dimension then proves exhaustiveness for the actual rational kernel; no degree conclusion has yet been taken from generic rank.

## 3. No hidden poles and a common collision factor

Suppose the residues in (3) are original polynomial components satisfying the leaf caps. Their numerator coefficients are first rational functions in the full affine polynomial ring. At any height-one prime not dividing a leaf difference, all the constants \(t_i-t_j\) are units, so the triangular recovery in §2 is integral at that prime. At the prime \(h=t_i-t_j\) take any *third* leaf, which exists since \(k\ge3\); its differences from all other leaves are units in the localization at \(h\). The same triangular recovery works there. Thus every coefficient of \(N\) is a polynomial, by the UFD intersection of the height-one localizations. This step is what prevents using a denominator-dependent numerator to evade the coming original degree test.

Now use the component actually at \(i\) for that collision \(h=t_i-t_j\). For \(\ell\ge0\) normalize \(c_\ell=h^{s_j+\ell}C_\ell\) and set \(c_{\ell<0}=0\). Let \(\bar u\) be the nonzero constant coefficient from the remaining, unit denominator factors modulo \(h\). Then
\[
   c_\ell\bmod h=\bar u(-1)^\ell\binom{s_j+\ell-1}{\ell}.
\]
Take \(u=0,\ldots,d\) in the residue coefficient formula and multiply the equation by \(h^{s_j+q_i-u}\). Because the original component is polynomial, this gives
\[
  \sum_{r=0}^d c_{q_i-u-r}\,h^r N_{i,r}
                        \in h^{s_j+q_i-u}\mathcal O_h
                        \subset h^{s_j+q_i-d}\mathcal O_h,       \tag{4}
\]
where \(\mathcal O_h\) is the affine local ring at the prime. Reverse the columns of the coefficient matrix, factor out signs and units, and reduce modulo \(h\). Its determinant is the Jacobi–Trudi determinant for partition \((q_i-d)^{d+1}\) evaluated at \(s_j\) variables all one. Entries are \(h_{q_i-d-u+r}(1^{s_j})\), with zero negative indices. This rectangle has width \(q_i-d\ge0\) and at most \(s_j\) rows. When the width is zero the matrix is triangular with determinant one; otherwise a semistandard tableau filled by its row indices exists, so its Schur value is positive in characteristic zero. The signed matrix in (4) is therefore invertible over \(\mathcal O_h\). It follows that each \(h^r N_{i,r}\) is divisible by \(h^{s_j+q_i-d}\), hence every Taylor coefficient is divisible by at least \(h^{s_i+s_j-1-2d}\). Translating the auxiliary variable by \(t_i\) is an integral triangular basis change, so all ordinary numerator coefficients have that common factor. This argument works at every distinct diagonal prime; unique factorization now gives their product
\[
 D_{\rm coll}=\prod_{i<j}(t_i-t_j)^{s_i+s_j-1-2d}
 \quad\text{dividing each coefficient of }N.
\]
All exponents are at least one under \(d\le\min q_i\). There is no statement that this common-factor bound is sharp. In particular the Jacobi–Trudi step only spends the weakest valuation in (4), not the full correlated module of jets.

## 4. Infinity in one actual leaf and rank

To test the exact degree in \(t_j\), choose \(i\ne j\). Treat other variables as coefficients and work at \(1/t_j=0\). For the \(C_\ell\) in the \(i\)-component, multiplication by \(t_j^{s_j}\) makes every entry of the triangular recovery regular, with diagonal now a unit: expanding \((t_i-t_j+w)^{-s_j}\), its constant term has leading coefficient \((-1)^{s_j}t_j^{-s_j}\), and subsequent powers of \(w\) have extra inverse powers of \(t_j\). The change of center coordinates is independent of \(t_j\). By assumption that original component has degree at most \(n_j\) in \(t_j\). Inverting the normalized triangular system gives a pole at this infinity of order at most \(n_j+s_j\) for each \(N_{i,r}\), and translating back preserves the bound since \(t_i\) is independent of \(t_j\). As the coefficients are polynomials, their separate degree in \(t_j\) is at most \(n_j+s_j\).

But the common factor already has degree \(\sum_{i\ne j}(s_i+s_j-1-2d)\) in that variable. Degree of a nonzero product over the domain adds. Strict inequality (1) forces the whole numerator to vanish. Thus every actual polynomial star relation is zero. Taking the invariant part is permissible after this conclusion and supplies the physical rank formula. This treats exact original slots: it does not replace the configuration by a generic point or use a rational change of variables that erases a cutoff. As a necessary falsification control on any unconditional extension, four equal spokes at \(n=4,q=1\) have four rank-17 inputs in a dimension-65 invariant space, so must have actual relations. Here \(d=2>q\) and the theorem correctly does not apply.

## 5. Precise attribution, limitations, and next test

- [Migliore–Miró-Roig–Nagel, Thm. 3.3, printed p. 495](https://msp.org/ant/2012/6-3/ant-v6-n3-p04-s.pdf#page=10) provides the fixed-field power-ideal/fat-point correspondence behind binary saturation; it says nothing about a coefficient vector obeying these independent moving leaf-degree caps.
- [Lam, *Stanley symmetric functions and Peterson algebras*, Thm. 1.1, printed p. 3](https://websites.umich.edu/~tfylam/fields.pdf#page=3) records the classical Jacobi–Trudi formula and tableau positivity used to recognize the minor. The determinant identity is established mathematics, not a new Schur formula.
- The [existing first localized overload paper](CONCURRENT-CUT-PRIMITIVE-RESIDUE-2026-12-11.md) proves the exact single primitive-generator criterion \(d=0\). The present **higher** numerator recovery, per-collision rectangular unit and resulting growing original-degree exclusion are a nontrivial extension of that result. The [three-leaf two-residue audit](PAPER-II-BRAID-MULTIDERIVATION-PRIORITY-2026-12-13.md) instead exactly classifies a small capped module; it does not prove four-/five-leaf directness through large \(d\). No claim of world priority is made.

This is an exact prospective Paper II theorem in the one-center subproblem. It does not prove directness of the two-center sum, identify the full augmented relation dimension at \(n=3q\), yield a 25-cut rank, or control a uniform projector frame or Wilson excitation energy. The useful next application is to price the genuine intersection of the two growing one-center spans, preserving the original slot constraints rather than subtracting overlapping rank gains. The frozen manuscript and readiness B are unchanged, and the primary mass-gap obligation remains open.

[Reproducible internal fixture](verify-paper-ii-multiple-residue-star-directness.mjs) independently checks 4,554 exact integer Schur minors against the Weyl dimension product, 270 actual specialized binary image ranks, 5,448 residue and 5,448 triangular recovery cases, 2,310 normalized-vs-raw collision checks, and 800 threshold checks. The characteristic-zero proof rests on the local-ring and degree argument, not finite-field experiments or external peer review.
