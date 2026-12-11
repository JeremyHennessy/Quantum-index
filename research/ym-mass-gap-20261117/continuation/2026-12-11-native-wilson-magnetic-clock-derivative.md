# A source-weighted magnetic derivative of the exact Wilson relative clock

December 11, 2026 UTC · Track A C/D1 · base 11330b5b87b2ca6434cc031d691ddbd8ec047cc3.

**Result.** For the actual positive Wilson site transfer with a genuine spatial magnetic interpolation, the original physical-time **relative** clock has an exact derivative involving only the magnetic commutator and bounded two-clock filters. It holds on the full compact physical Hilbert space, with no common-energy cutoff, no inverse heat bound and no restriction to a weak-field expansion. It gives a specific source-weighted endpoint integral that would pay the interacting comparison if shown small. It does not yet show that the full normalized stress satisfies that estimate.

## 1. Interpolate the actual magnetic action, not a fitted auxiliary generator

Keep the compact Wilson kinetic operator and the gauge projection at the same regulator. Let \(V\) be a bounded real gauge-invariant multiplication by a spatial Wilson plaquette action difference on one slice; take the sign in \(V\) to match the convention in the exponential. At each fixed finite box \(V\) can be a sum over marked faces or the entire spatial action variation. Because all spatial multiplication operators commute with each other, the genuine native site transfer under the interpolation is exactly
\[
 T_\theta=e^{\theta V/2}T_0e^{\theta V/2}.
\]
This is the usual spatial half-action splitting of the positive Wilson transfer; see [Lüscher's §II site construction and Proposition 1](https://bib-pubdb1.desy.de/record/396349/files/7611148.pdf#page=7). The gauge-invariant multiplier preserves the physical Hilbert space. On its positive support \(T_\theta\) is bounded, positive, injective, and norm differentiable in \(\theta\), even if its eigenvalues accumulate at zero. Its own scalar vacuum normalization can be omitted for the following ratio, since both legs carry it. The site physical spectrum is the same as at the corresponding genuine midpoint through its polar identification; to compare a native midpoint **source** across \(\theta\), that identification and the original-period normalization still have to be matched. No equality of sources across different geometries is asserted here.

On Hilbert–Schmidt operators on this physical Hilbert space define left and right multiplication \(X=L_{T_\theta^h}\), \(Y=R_{T_\theta^h}\), \(Q=(X-Y)/(X+Y)\). Fractions use bounded joint spectral calculus (the axes have no mass at a simultaneous zero on the positive support). Choose any integer \(h\ge1\); the physical interval of the previous annulus test uses \(ah=1\). Then \(Q\) is the exact relative frequency \(\tanh(\omega/2)\) there. Let
\[
 B=L_V-R_V,\qquad F_t=\frac{X^tY^{1-t}}{X+Y}\quad (0\le t\le1).
\]
Each \(F_t\) is a bounded positive self-adjoint contraction by the scalar weighted geometric mean bound. Prime on a sum below means half weight at each endpoint. The exact strong derivative is
\[
 \boxed{\displaystyle Q_\theta'
   = 2 \sum_{j=0}^{h}{}' F_{j/h}\,B\,F_{1-j/h}. }\tag{1}
\]
For \(h=1\), this is \((B-Q B Q)/2\). Common scalar energies and vacuum normalizations have canceled; there is no multiplication by an absolute difference of extensive heats.

## 2. Proof through a bona fide strong compact-operator limit

Differentiate the ordinary product of \(h\) steps:
\[
   (T_\theta^h)'=\sum_{j=0}^{h}{}' T_\theta^j V T_\theta^{h-j}.
\]
For right multiplication reversal of order just reindexes the symmetric sum. First replace the ratio by \(Q_\eta=(X-Y)(X+Y+\eta)^{-1}\) for \(\eta>0\); then all operations are bounded in norm. The noncommuting product rule gives the exact identity
\[
 Q_\eta'=(I-Q_\eta)X'(X+Y+\eta)^{-1}-(I+Q_\eta)Y'(X+Y+\eta)^{-1}.
\]
For the first sum, \(Y\) commutes with \(L_V\), so distribute the factor \(Y+\eta/2\) between the two sides to get
\[
 2\sum_j{}' F^{L}_{j/h,\eta}\,L_V\,F^{L}_{1-j/h,\eta},
 \quad F^L_{t,\eta}=\frac{X^t(Y+\eta/2)^{1-t}}{X+Y+\eta}.
\]
Similarly, after reindexing, the right term is \(2\sum_j{}' F^R_{j/h,\eta}\,R_V\,F^R_{1-j/h,\eta}\), \(F^R_{t,\eta}=(X+\eta/2)^tY^{1-t}/(X+Y+\eta)\). These two terms have the displayed opposite signs. The contraction bounds are uniform in \(\eta,\theta\): each denominator is at least the sum of the two scalar bases in its corresponding numerator. There is no approximate inverse \((X+Y)^{-1}\) applied separately to a large vector.

As \(\eta\downarrow0\), joint spectral dominated convergence gives the strong limits \(Q_\eta\to Q\), \(F^{L,R}_{t,\eta}\to F_t\). For a fixed vector, integrate the bounded identity over a finite \(\theta\) interval and use dominated convergence in that vector's Hilbert norm. The limit integrand in (1) is strongly continuous: continuous functions of the two norm-continuous commuting operators are norm-continuous on the compact joint spectral range after removing a small region \(X+Y<\zeta\); at any fixed \(\theta\) that removed projection tends to zero on every vector by injectivity. More explicitly bound its action near \(\theta\) by a continuous cutoff of \(X+Y\) supported on \(X+Y<2\zeta\), whose function norm varies continuously with \(\theta\). This proves the fundamental identity and its strong derivative without finite-rank approximations that drop near-zero transfer states. Ordinary divided-difference calculus is classical; see [Peller, §1.5, Eq. (1.5.1)](https://d-nb.info/1110611307/34#page=23). The exact Wilson congruence and factorized clock here are the ingredients of this particular formula.

## 3. Sharp relative bounds and a physical source norm to investigate

For \(w=\log(x/y)\), the trapezoidal sum of the squared scalar filters is exactly
\[
 \sum_j{}'\left(\frac{(x/y)^{j/h}}{1+x/y}\right)^2
       =\frac12\frac{\tanh(w/2)}{\tanh(w/h)}
       \le C_h,\qquad
 C_h=\begin{cases}1/2&h=1,\\ h/4&h\ge2.\end{cases}\tag{2}
\]
At \(w=0\) the sum is \(h/4\); for \(h=1\) the bound is attained in the large-\(|w|\) limit. For \(h\ge2\) use concavity of \(\tanh\) on the positive axis. The formula follows by summing the geometric progression with half endpoint weights. Both (positive) denominator scales are retained. Applying the row operator Cauchy–Schwarz to the sum (1) yields, for every actual Hilbert–Schmidt source vector \(z\),
\[
 \boxed{\displaystyle
 \|Q'_\theta z\|_{\mathrm{HS}}\le
 2\sqrt{C_h}
 \left(\sum_{j=0}^h{}'\|[V,F_{j/h}z]\|_{\mathrm{HS}}^2\right)^{1/2}. }\tag{3}
\]
In particular \(\|Q'_\theta\|\le 2C_h\|L_V-R_V\|\le2C_h\,\operatorname{osc}(V)\), with equality possible in the latter two-level bound for commuting coincident clocks (for \(h\ge2\) the derivative coefficient is \(h/2\) times their potential difference). The source-weighted bound and the same operator estimates are uniform in the volume except for the cost of \(V\) itself. An extensive action difference has a large norm, and even one bounded marked face can come with a bare factor \(\beta\). The time factor \(h\) is necessary in general and is not removed by passing from bare time to physical time; \(h a=1\) helps only when the local action difference has an independently justified \(a\) factor or suitable cancellation. Thus (3), not just the crude operator norm, is the practical object to estimate.

For a multiplication \(V\) the term is precisely
\[
 \|[V,F_t z]\|_{\mathrm{HS}}^2
   =\int |V(x)-V(y)|^2 |(F_t z)(x,y)|^2\,dx\,dy
\]
in the gauge-invariant kernel representation (with the appropriate invariant variables/range). For a sum of affected plaquettes keep the sum of their signed endpoint differences **inside the square**; squaring separate bare means would discard correlated curvature. This is an actual two-endpoint, source-weighted requirement, including the exceptional fields in the physically scaled kernel. It is not an instantaneous expectation of the Wilson action in the unmarked Gibbs law, nor the norm of the raw multiplication alone.

In the [previous direct comparison](2026-12-11-wilson-relative-clock-intertwining.md), if the two theories are on the same physical site Hilbert space and the interpolation preserves translations, \(J=I\) on the matched momentum band and the subtracted spatial clock is constant. Integrate (3) on each genuine reference vector \(z=e^{\mp t L_0}1_{\{\pm L_0>r\}}v_0\) in its \(\theta\)-ordered clock, then pay the indicated \(e^{\delta t}\,dt\) integral. This controls the true relative-frequency debit **without cutting high common modes a priori**. If the modification breaks spatial translation, the momentum mismatch of that comparison is separate. Changing the kinetic operator or identifying a Gaussian flat reference on a different Hilbert space is also not supplied merely by this spatial-action path. The source itself varies with the physical state and its normalized body; that mismatch still requires its own actual original-period endpoint and scale estimate. The [endpoint conditional ideal norm](manuscript-partial-color/ENDPOINT-LP-SIGNED-PERIOD-PRIORITY-2026-12-11.md) can only help if its true conditioned source is actually bounded; it cannot be applied to the rotated filters as if they were ordinary local plaquette multipliers.

## 4. Hot-energy test and precise sufficiency boundary

One may append any independent genuine compact Wilson spectator cell with positive transfer \(C\). On an active Hilbert–Schmidt source tensored with a diagonal function of \(C\), the two clocks on each spectator component acquire the **same** factor from \(C^h\). The functions \(F_t\), \(Q\), and (1) with a magnetic change supported only in the active factor are exactly invariant under that common factor, however small it is. Thermal normalization of the spectator multiplies the underlying unmarked partition and the squared anchored source norm by identical factors and cancels. This explains a concrete benefit over globally throwing out every state of high total common energy. It uses actual tensor factorization for the control, not such a factorization of the interacting Wilson exterior. With general coupled high-energy spectators there is no cancellation theorem just from positivity or shared Gibbs denominators. The earlier near-cone thermal counterexample involved a change of active relative transitions and is not contradicted.

The estimate tracks the full magnetic path at its actual finite regulator; it is not a local Taylor truncation around the Gaussian configuration. The unbounded-volume, weak-coupling task is still to pay (3) **for the complete normalized physical source**, including coherent field changes, rare amplification, collective neutral channels and the actual source/conditional endpoint covariance. The Maxwell and gapless logarithmic controls are still compatible with the norm inequality itself; it cannot imply a mass gap. Hidden physical states are neither discarded nor assumed absent. No progress is claimed on a common dense threshold, outside-group continuum existence, or Track B's frozen manuscript/readiness.

**Reproduction.** [Fixture](verify-native-wilson-magnetic-clock-derivative.mjs) compares 17,920 independent numerical derivatives of positive heat congruences (including the regularized identities), 3,360 source-vector estimates on noncommuting examples, 910 exact-trapezoid evaluations, 30 sharp commuting limits and 540 extremely hot spectator clock scales. These tests corroborate the analytic derivation, not a separate referee or a computation of the interacting physical stress.
