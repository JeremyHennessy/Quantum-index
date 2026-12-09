# Positive ambient transported wires at one and two exact Wilson seams

December 9 UTC · Track A C/D1. The [nonflat conditional wire formula](2026-12-09-wilson-transported-wire-response.md) has signed weights at fixed exterior and cannot be controlled there by a small-twist argument on a physical torus. Here the full exterior is integrated with the **actual Wilson transfer**, without absolute values or an auxiliary period. At one temporal layer, and at two exactly antipodal temporal layers, this produces an exact nonnegative law on the wire configurations. It gives the two marked connected responses of the actual *bare temporal plaquettes* beyond the small-global-twist regime. The law retains a shared center sector and has large auxiliary counting noise; neither may be mistaken for physical infrared decay.

## 1. The physical one-step kernel as a positive frame

Use the nonaliasing finite spatial cubic torus and finite periodic time \(L\ge4\); all unmarked couplings are the original isotropic \(\beta>0\). A single temporal step may carry distinct nonnegative probe couplings \(b_e\) on its time-spatial plaquettes (one per spatial edge). As usual, the transfer with positive spatial half-factor \(M\) has the form \(T_b=M K_b M\) on the real gauge-invariant slice Hilbert space (or its complexification), with \(K_b\) obtained after integrating temporal links. We use the unnormalized weight \(\exp(b_e\Re P_e)\); the scalar \(\exp(-b_e)\) for the action convention cancels in normalized comparisons. The common \(M=\exp((\beta/2)\sum_{p\text{ spatial}}\Re P_p)\) is unchanged when using temporal probes. The product of slice kernels gives the actual periodic partition; see [Lüscher's physical transfer construction](https://bib-pubdb1.desy.de/record/396349). The untwisted sphere-pairing expansion is classical [Benassi–Ueltschi, §6](https://link.springer.com/content/pdf/10.1007/s00220-019-03474-9.pdf#page=14).

Let \(\omega\) contain the labeled edge multiplicities \(m_e\) and all the local sphere pairings of the conditional calculation. Set \(a_\omega(b)\ge0\) to the untwisted summand, including \(4\) per circuit, local moment denominators and \(\prod_e b_e^{m_e}/m_e!\). For slice configuration \(A\) define \(O_\omega(A)=\prod_{\gamma\in\omega}\Re A_\gamma\), using exactly the spatial oriented circuit for each strand loop. The ordered spin transport is left times inverse right, so its normalized four-dimensional trace is \(\Re A_\gamma\Re B_\gamma\) at the two endpoints. (Circuit direction or starting point is immaterial for these real traces.) Therefore
\[
 K_b(A,B)=\sum_\omega a_\omega(b)\,O_\omega(A)O_\omega(B),
 \qquad
 T_b=\sum_\omega a_\omega(b)\,|F_\omega\rangle\langle F_\omega|,
 \quad F_\omega=M O_\omega .                              \tag{1}
\]
Every spatial loop factor is a genuine gauge-invariant function, not a projected charge eigenvalue. The fields \(F_\omega\) are real and uniformly bounded by \(M\). Since \(\sum_\omega a_\omega(b)=K_b(\mathbf1,\mathbf1)\le e^{\sum b_e}\), (1) converges absolutely in trace norm. The same bound with any fixed number of derivatives follows by termwise comparison with the corresponding derivatives of the positive untwisted Taylor expansion at a slightly larger bond coupling. In particular it is valid even for a dense, strongly twisted exterior; no local closeness was used. For all positive \(b_e\) the operator obtained by multiplying each summand of (1) by \(\prod_e(m_e)_{j_e}\) is positive semidefinite, although the corresponding pointwise integrand contains products of signed plaquette cosines. The subtraction defining the scaled plaquette price does not preserve this operator positivity; it is kept explicitly.

## 2. Integrating the exact exterior and the antipodal second mark

Write \(T=T_\beta\) and \(Z=\Tr T^L\). Expanding only one seam and integrating all other original steps gives the probability
\[
 {\mathbb P}_1(\omega)
 =\frac{a_\omega(\beta)\,\langle F_\omega,T^{L-1}F_\omega\rangle}{Z}.
                                                                \tag{2}
\]
The numerator is nonnegative by positivity of the unmarked physical transfer, irrespective of the sign at a fixed exterior. If exactly two links of the *time cycle* are expanded, with \(r,s\ge0\) unmarked steps along the two arcs and \(r+s=L-2\), the coefficient in the partition is
\[
 a_\omega a_\eta\langle F_\omega,T^r F_\eta\rangle
                         \langle F_\eta,T^s F_\omega\rangle.     \tag{3}
\]
At \(L=2(p+1)\) and two antipodal layers, \(r=s=p\), so \({\mathbb P}_{\rm opp}(\omega,\eta)=a_\omega a_\eta|\langle F_\omega,T^p F_\eta\rangle|^2/Z\) is nonnegative and has both marginals (2). This follows also from the expansion of the *one* original \(T\) on the other marked seam. The two expansions cost precisely the original \(2p+2\) factors: no vacuum projection, changed period or full-heat-trace bound. The opposite-seam kernel on \(\ell^2({\mathbb P}_1)\) is positive semidefinite: for finitely supported \(h\) its quadratic form is \(Z^{-1}\|T^{p/2}(\sum_\omega a_\omega h(\omega)|F_\omega\rangle\langle F_\omega|)T^{p/2}\|_{\rm HS}^2\) for real \(h\); the general statement follows by boundedness of conditional expectation and finite-support approximation.

For arbitrary distinct marked plaquettes, all in one of these allowed configurations, set \(X_i=\Re P_i\), \(Q_i=\beta(1-X_i)\), and let \(m_i\) be its count in the seam carrying it. For real \(s_i<1\) put \(\Psi_s(m)=\prod_i e^{\beta s_i}(1-s_i)^{m_i}\). Varying just their marked couplings to \(\beta(1-s_i)\) in (1) and taking the exact ratio gives
\[
 \mathbb E_{\rm wires}\Psi_s
       =\mathbb E_{\rm Wilson} e^{\sum_i s_i Q_i}.                \tag{4}
\]
It is crucial that the denominator here is \(Z\), not an untwisted conditional comparison or a replica outside-law upper. Differentiation yields \(E m_i=\beta-E Q_i\), and
\[
  \operatorname{Cov}_{\rm Wilson}(Q_i,Q_j)
    =\operatorname{Cov}_{\rm wires}(m_i,m_j)
                              -1_{i=j} E_{\rm wires}m_i .        \tag{5}
\]
Disjoint signed packets (including ones on opposite time layers) retain the exact connected mark with **both actual single-source means** and no same-edge contact. The conditional and exterior parts of the physical covariance are not dropped or individually bounded; their sum is represented by (5) in the stated placement. Positivity at one seam does not assert nonnegative covariance for different spatial plaquettes.

## 3. Genuine retained center transmission, even after ambient integration

For \(h\in(\mathbb Z_2)^3\), multiply the spatial crossing links of chosen representative dual planes by center signs; \(T\) and \(M\) commute with the resulting operator \(U_h\). The function \(F_\omega\) transforms by \((-1)^{h\cdot q(\omega)}\), where \(q(\omega)\) is the sum of all circuit winding vectors reduced mod two. This is a direct crossing count. Thus the amplitude in (3) vanishes unless \(q(\omega)=q(\eta)\). Matched center flux is prior in the [filled-seam comparison](2026-12-03-full-seam-matched-center-and-winding-gram.md) and [de Forcrand–von Smekal's partition Fourier transform](https://arxiv.org/pdf/hep-lat/0107018#page=3); here it constrains the explicit positive pair law for temporal plaquette counts. If \(\Pi_q\) is the character projection on the physical slice, then summing the one-seam frame within that class gives \(\Pi_q T\Pi_q\), so marginal class weight is exactly
\[
 \pi_q=\frac{\Tr(\Pi_q T^L)}{Z}.
\]
For \(\beta>0\) each class is actually represented: for any nonzero coordinates of \(q\) choose one straight winding circuit in that axis, placed on mutually disjoint spatial lines (possible with each side at least four), and take one copy of each edge with the unique cycle pairing. The other class can use the empty pattern. The coefficient is positive and \(F_\omega\) is nonzero near identity. Since \(T\ge a_\omega |F_\omega\rangle\langle F_\omega|\), \(F_\omega\) is orthogonal to \(\ker T\), hence (2) is strictly positive for this pattern. In particular the opposite-seam transition has **eight** independent class-indicator fixed vectors, even at finite volume. No uniform contraction on all centered wire functions is possible at this regulator. For the actual marked counts, separate within-class covariance and covariance of class-dependent means. With a single marked activity on one seam, write \(Z_q(b)=\Tr(\Pi_q T_b T^{L-1})\). The class mean of the *normal-order estimator* \(\beta-m_i\) is exactly \(\beta-\beta\,\partial_{b_i}\log Z_q(b)|_{b=\beta}\). Thus the surviving class-mean term is a covariance of derivatives of true center-sector partition functions, not a term that disappears by subtracting a constant global mean. This statement is about the positive wire classes; it does not assert a positive conditional probability of individual gauge fields given a quantum sector. Neither class probabilities nor these derivatives have been estimated small. The trivial class still admits even winding and broad neutral configurations.

## 4. A quantitative obstruction to treating raw wire counts as physical marks

From (4) on one actual bond,
\[
 \Psi_s(m_i)^2=e^{\beta s^2}\Psi_{2s-s^2}(m_i)
 \quad\Longrightarrow\quad
 \frac{E_{\rm wires}\Psi_s^2}{(E_{\rm wires}\Psi_s)^2}
       =e^{\beta s^2}
         \frac{E_{\rm Wilson}e^{(2s-s^2)Q_i}}
                     {(E_{\rm Wilson}e^{sQ_i})^2}.
\]
For any fixed sufficiently small \(s>0\), the last ratio is bounded above and below by positive constants on the compatible original tori with \(\log(2+\beta)/L\) bounded. This uses the [unshifted marked Wilson moment](manuscript-partial-color/MIDPOINT-ACTION-PROOF-2026-12-03.md#1-uniform-marked-wilson-moment-at-unshifted-lattice-times) and \(Q_i\ge0\). Even the correct unbiased positive estimator then has relative second moment of order \(e^{\beta s^2}\); bounding the connected pair by its absolute single-marker \(L^2\) norm loses an exponential in \(\beta\). For the linear estimator the exact extra variance is \(E m_i=\beta-O(1)\) from (5), not a physical fluctuation of \(Q_i\).

More generally for any fixed number of distinct allowed marks, set \(s_i=1-e^{t_i/\sqrt\beta}\) in (4). The wire moment generating function for \((m_i-\beta)/\sqrt\beta\) factors as
\[
 \exp\!\left(\beta\sum_i(e^{t_i/\sqrt\beta}-1-t_i/\sqrt\beta)\right)
   \,E_{\rm Wilson}\exp\!\left(\sum_i(1-e^{t_i/\sqrt\beta})Q_i\right).
\]
With fixed real \(t_i\) the second factor tends to one with logarithmic error \(O(\beta^{-1/2})\) by the same original-law marked moments and Jensen, uniformly in the allowed placements. Thus the apparent asymptotic independence of the leading Gaussian count noise cannot prove any decay of the order-one connected price response. A sharp probability control takes a shared \(Q_1=Q_2\) equal to 0 or 2 with equal probability and gives conditionally independent counts with Poisson mean \(\beta-Q_i\), \(\beta\ge2\). The standardized counts have independent Gaussian limits and covariance \(1/\beta\), whereas the genuine price covariance is identically one. This is a comparator, not a representation of the Wilson variables.

Two limitations must remain explicit. First, (3) is not a proof of positive joint wires at unequal arcs. For the abstract positive transfer \(A=\mathrm{diag}(1,1/2)\) and real vectors \(v=(1,1),w=(-1,3)\), the inner products at powers 1 and 3 are \(1/2,-5/8\), so their product is \(-5/16\). They can be part of a positive rank-one frame for \(A\): subtract \(1/64\) times \(vv^*+ww^*\), leaving a positive definite residual. This disproves the inference from abstract positivity, not a theorem about an unequal Wilson placement. Second, (4) concerns the original **bare temporal plaquette** sources, not the complete renormalized stress trace, for which neither the embedding nor a bound on the connected, normally ordered pair has been obtained. Neither a finite-regulator frame nor the count central limit excludes Maxwell, logarithmically soft spectra or hidden low-energy weight. No missing spectral moment or mass-gap claim follows.

[Verifier](verify-positive-ambient-wilson-wires.mjs) checks 475 exact one-seam normalizations, 4275 opposite-seam marginals, 2850 connected-mark tests, 19000 rejected cross-sector entries, 192 winding supports, 3104 exact contact identities, and the signed unequal-arc example. Fixtures are not Wilson simulations or an external mathematical review.
