# Optimizing the Wilson spatial–temporal balance cannot remove the acoustic thermal logarithm

December 7 UTC · Track A C/D1. On the connected adjacent-path Wilson strip with acoustic modes, the previously established inverse-fifth thermal logarithm survives **every scalar balance** between the actual global spatial and temporal scores, even if the coefficient is chosen separately for each width and period. At the original short thermal period the optimal adjustment only saves a finite \(O(N^{-2})\) part. The compact statement is an ordered lower bound in this geometry, not a four-dimensional inverse moment.

## Same two actual scores and Gauss twisting

Keep the [connected compact Wilson strip](2026-12-06-isotropic-adjacent-path-full-log-score.md), fixed path length \(g\ge2\), \(h-1\) faces, and original even period \(N\ge2\). Use the [balanced-score thermal conventions](2026-12-07-balanced-score-thermal-width-log.md), including its projection on the simultaneous adjoint Gauss singlet and both orientations of each nonzero energy difference. Write
\[
\varepsilon_j=2\operatorname{arsinh}(\sqrt g\sin(\pi j/2h)),\
z_j=4\sinh^2(\varepsilon_j/2),\
v_j=\tanh(\varepsilon_j/2),\
b_j=e^{-N\varepsilon_j}.
\]
Let S be the actual spatial bond mark, D the common temporal bond deficit; multiples of the unmarked transfer have no effect at unequal energies. At Gaussian midpoint the spatial pair-creation coefficient on \(S_j^\dagger=\sum_{\alpha=1}^3(a^\dagger_{j\alpha})^2\) is \(v_j(2+z_j)/4\). The temporal coefficient is \(v_j/2\). One way to verify these is to divide the [bond vacuum matrix elements](2026-12-07-two-square-spatial-temporal-two-pole-balance.md) by the midpoint factor \(e^{-\varepsilon_j}\) and by \(\sqrt6\); the same coefficients multiply the full Gaussian quadratic raising and lowering operators by the oscillator algebra, with the rest diagonal in occupations. Equivalently these coefficients result directly from the squares of the two endpoints and their difference. Thus on nonzero Bohr transitions \(S-cD\) has coefficient \(v_j (z_j-d)/4\), where \(d=2(c-1)\). This is a single scalar for the two specified native scores, not a different spectral filter at each mode.

Use the exact positive twist average \(\Gamma_j\) of the conditional pair occupation in the previous thermal theorem. In particular \(2/(1-b_j)^2\le\Gamma_j\le6/(1-b_j)^2\) with the same projected thermal normalization; it does not depend on c. The total per-face inverse-fifth cost is
\[
I(d)=\sum_{j=1}^{h-1}w_j(z_j-d)^2,\qquad
w_j=\frac{b_j v_j^2\Gamma_j}{256(h-1)\varepsilon_j^5}.
\]
Thermal occupation alone does not change the matrix-element ratio of the two fixed insertions; it changes the weights in the optimization. Degeneracies within a Gaussian energy cluster do not change this positive sum by Hilbert–Schmidt invariance; unequal mode occupations remain accounted for.

## Exact optimizer and lower bound uniform over every single coefficient

Let \(W_l=\sum_j w_j z_j^l\), \(l=0,1,2\). Completion of the square gives \(d_*=W_1/W_0\),
\[
I(d)=W_2-\frac{W_1^2}{W_0}+W_0(d-d_*)^2 .
\]
Along \(N/h\to0\), \(\varepsilon_j\asymp_g j/h\), \(v_j\asymp_g\varepsilon_j\), \(z_j\asymp_g\varepsilon_j^2\) uniformly over the strip. Because \(b/(1-b)^2=[2\sinh(N\varepsilon/2)]^{-2}\le (N\varepsilon)^{-2}\), the upper bound \(w_j\le C_g/(hN^2\varepsilon_j^5)\) holds for all j. This gives \(W_0\le C_g h^4/N^2,\ W_1\le C_g h^2/N^2\) by summing powers \(j^{-5},j^{-3}\) respectively. The first mode only, through the lower bound on \(\Gamma_1\) and bounded \(N\varepsilon_1\), proves matching lower bounds for both. Hence \(d_*\asymp_g h^{-2}\), and the maximal saving \(W_1^2/W_0\asymp_g N^{-2}\). The prior exact twist log law gives \(W_2=[3/(512\pi\sqrt g)]N^{-2}\log(h/N)+O_g(N^{-2})\). Therefore
\[
\inf_{c\in\mathbb R} I(2(c-1))=
\frac{3}{512\pi\sqrt g}\,N^{-2}\log(h/N)+O_g(N^{-2}).
\]
No coefficient depending on h,N can remove that leading logarithm; when N is fixed the optimal ordered cost still diverges. The exact excess term \(W_0(d-d_*)^2\) also quantifies the price of poor tuning. It is not inferred from just two mismatched poles.

## Carry the infimum back to the actual compact law in the stated order

For fixed \(h,g,N\), choose the same continuous nonnegative frequency cutoff as in the earlier thermal argument, below the inverse-fifth weight everywhere and equal to it on each nonzero Gaussian score frequency. Apply the fixed-geometry compact convergence to both original marks. By polarization the two-by-two positive cutoff quadratic form in S,D converges entrywise. Its limiting D² coefficient is strictly positive because the physical pair-raising matrix element and its thermal weight are nonzero. Minimizing with unit S coefficient is a scalar Schur complement continuous in these entries. The optimized **cutoff** bound therefore converges to the displayed optimized Gaussian result. Since the uncut compact cost is at least the cutoff cost simultaneously for every c, this gives an ordered compact lower bound even for choices \(c=c(\beta,h,N)\) which were not fixed before taking β large. It does not give a uniform width tolerance, nor an uncut compact upper bound.

## Independent checks and limitations

An independent angle quadrature retains the Gauss twist and evaluates the completed-square identity directly as a positive sum at multiple alternative coefficients. Across \(g=2,3,5\), \(N=2,4,8\), and two growing widths it checks the preserved log slope and the scales of the optimum and finite saving (41,607 checks). It is a diagnostic, not evidence of a native physical threshold. These are original-period thermal lattice frequencies in a special connected strip. They are not identified with invariant mass, and neither the model nor the calculation replaces the normalized spatially complete stress trace. A massless model can share the obstruction. Further scalar tuning of this geometry cannot close the physical obligation.

[Reproducible diagnostic](verify-acoustic-wilson-optimal-thermal-balance.mjs).
