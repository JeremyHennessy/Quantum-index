# Exact nonzero metric mixing at the actual Wilson quadratic resonance

December 18, 2026 UTC · Track A/C–D1 · compact SU(2), finite-order strong-electric Hamiltonian. At the continuous quadratic resonance, the normalization term from eliminating the bare (K=9) complement has a provably **nonzero** matrix element between the actual flat and dispersive (E) modes. The second elimination's normalization term is zero there. This evaluates a required contraction of the actual quartic crossing test. It neither settles the total quartic coefficient nor bounds the physical stress moment.

## 1. The required matrix and the channels that vanish

Use the original (K=-\tfrac12\sum_e\Delta_e), (W=\sum_p\chi_p/2), (P=P_9), and (R=(9-K)^{-1}) off (P); (B=PWRWP), (N=PWR^2WP), (M=-PWP). Here (N) is the first eliminated block's squared norm in the [parallel-frame signed source](2026-12-18-wilson-quartic-signed-source.md); the transport itself is [Kato II §4](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/kato1.pdf#page=122). No model of the Hamiltonian or modified source replaces it.

Take diagonal momentum (k=(q,q,q)) and orient the Fourier phase as in the [complete quadratic symbol](2026-12-18-wilson-zero-slope-cube-symbol.md). For a real sum-zero direction vector (b=(b_0,b_1,b_2)), use the unnormalized inputs (r_{it}=b_t) and (f_{it}=b_i-b_j) for long/short rectangle axes (i,t) and the third axis (j). The active vector is (r), and (f) is its staggered short-axis-pair counterpart in the flat (E) copy. The same two unprojected rectangle columns agree before projection to the chair slope kernel, since their anchor offset difference is (-e_i+e_j) and the momentum is diagonal. Thus the rectangle–chair part of (Bf) is zero on **all** 12 chairs, not just those in the slope kernel. The antipodal cube hexagons are odd under the plaquette sign involution, while (B) commutes with it; they also have no matrix element to (f). The rectangle part is scalar. Hence (B_{o0}f=0) for the complementary slope space (o). At the crossing (f) and its dispersive partner have the same quadratic eigenvalue, so the (B_{0o}M_o^{-2}B_{o0}) metric contributes zero between them. In the Schur-path numerator the terms with a rightmost (B_{o0}f) also vanish. This does not remove the term with a rightmost cubic (C_{o0}f).

## 2. Actual (R^2) coefficients, not the (R) cancellations

In the [rectangle witnesses](2026-12-18-wilson-rectangle-quadratic-cancellation.md) and [rectangle–chair witnesses](2026-12-18-wilson-rectangle-cube-mixing.md), the forced singlet route yields (1/16) per order. Squaring the denominators turns (1/3,-1/3) into a **sum**, giving (1/72) on the previously cancelled (4,8) pairs and (5/576) on the (4,10) pairs with denominators (3,-6). The overlap proofs involve forced singlets on the doubled links, so replacing (R) by (R^2) does not reintroduce a missing common adjoint channel.

Write (x=\cos q,y=\sin q). For the rectangle-to-rectangle matrix, the two same-orientation neighbours only add a scalar (2x/72); the diagonal is also scalar. The four reversed-orientation offsets have phases with sum (2+2x), so (\langle r,Nf\rangle=(1+x)\|b\|^2/12), using $\sum_{i\ne t}b_t f_{ti}=3\|b\|^2$. For the chair vector the exact distinct-pair sum is
\[
 (Nf)_t(s)=\frac{(1+x)b_t+i y\sum_{j\ne t}b_j s_j}{24}.
\]
One reproducible derivation is to fix each omitted cube edge, enumerate the unique unordered face witness for each translated rectangle, and sum the offset Laurent coefficients after multiplying by 576. They are (24b_t) at zero offset sum, (12(b_t+\sum_{j\ne t}b_j s_j)) at +1, (12(b_t-\sum_{j\ne t}b_j s_j)) at -1, and zero elsewhere. The (4,10) terms drop out of this input sum because both surviving short-axis columns have equal phases. The fixture does the lookup in the local edge geometry rather than supplying the claimed Laurent coefficients as inputs. No omitted or distant witness can meet the two-edge overlap requirement; the same bounds as for (R) apply.

## 3. Contract with the actual dispersive eigenvector

Normalize neither vector. The dispersive vector (v) at the crossing is fixed by rectangle component (r), constant chair component $\mu b_t$, and its odd chair component. Set
\[
 \alpha=193/1344,\quad \beta=-31/1344,\quad
 \omega=\frac{y^2}{2\cdot96^2}(\alpha^{-1}+3\beta^{-1}),\quad
 \mu=\frac{2\omega}{(1+x)/48-2\omega}.
\]
The exact unnormalized odd components of (v) are (iy(1+\mu)/96) times the sum over (j\ne t) of ([ (b_t+b_j/2)/\beta-b_j/(2\alpha)]s_j). Indeed the two identical unnormalized active/constant-chair couplings to the odd coordinates are (-iy b_t/96); resolve (b_t=(b_t+b_j/2)-b_j/2) into the antisymmetric and symmetric direction swaps. The first even Schur equation gives $\mu$ above; the second vanishes at the [exact interior crossing](2026-12-18-wilson-diagonal-E-crossing.md). The squared coordinate norm of the symmetric odd field (\sum_j b_j s_j) is (8\|b\|^2); it is orthogonal to the antisymmetric one. Consequently
\[
\frac{\langle v,N f\rangle}{\|b\|^2}
=(1+x)(1/12+\mu/6)
  -\frac{y^2(1+\mu)}{576\alpha}
=\frac{8952813}{192589795}>0
\]
at (x=8539/20505, \mu=-7672/28177). These signs assume the displayed phases and vector orientations; invariantly the mixed map is nonzero. This is an exact Laurent-symbol calculation at the continuous resonance, not a sample from a finite torus.

## 4. Interpretation and next actual test

A symmetry that distinguishes the two crossing copies and commutes with (K,W) would also commute with (N). The nonzero metric rules out a selection rule of **that** type, and shows that dropping the first energy-dependent normalization is mathematically unjustified. It does **not** rule out dynamical cancellation in the full (D_*). In particular, the unshifted Schur-energy term and linked vacuum-relative normalization must be combined consistently; the metric result by itself is not an extensive or a physical-source contribution. The remaining true quartic numerator uses the linked four-insertion part jointly with the surviving cubic/nonzero-slope return. This calculation is not a lower bound on the full source, a continuum density-of-momenta assertion, or a solution to the inverse-5/2 physical moment. Maxwell and hidden-state controls are unchanged.

[Exact geometry and rational fixture](verify-wilson-crossing-metric-2026-12-18.mjs): 672 assertions, including the previous geometry classes, independent rectangle reversed-offset lookup, full chair Laurent coefficients on two spanning vectors and a third test vector, and exact Schur and metric arithmetic. The fixture does not evaluate the four-insertion numerator or replace the Haar contraction proof.
