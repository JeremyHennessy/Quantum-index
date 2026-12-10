# Coarse radial calibration fails for the actual dense compact Wilson innovations

December 10 UTC · Track A B/C/D1 · base 8f7985517c9c624a5f082dc1e23ab4e4bd255d86.

**Result.** The [exact quarter-link elimination](2026-12-10-wilson-dense-anisotropy-score.md) factors the discarded-link conditional law given the **actual** retained fields. Replacing its varying concentrations with any small dictionary of concentration values fails in joint total variation at fixed physical volume, even if the values and the per-link assignments are fitted from the entire retained configuration and directions are chosen optimally. The same failure holds under a positive weight derived from the physically normalized native mark. This rules out a specific dense replacement strategy, not the exact integration, not an estimate just for the retained marginal, and not a statement about physical excitation energies.

## 1. Exact candidate class and many separated physical star locations

Use an eligible isotropic compact \(SU(2)\) Wilson page and the selected link mask from the dense elimination theorem. The original marginal of the retained links \(B\) is unchanged throughout. With the same orientation convention, a selected star \(e\) stores six unit staple quaternions \(v_{ei}\), \(K_e=\sum_i v_{ei}\), \(R_e=|K_e|\in[0,6]\). The exact discarded-link conditional law at \(e\) has density proportional to \(\exp(\beta U_e\cdot K_e)\), and all discarded links are conditionally independent given \(B\). No estimate on independence of the different radii in \(B\) is assumed.

Test dictionaries of at most \(J\) concentration values for a collection of \(n\) original selected links inside a fixed physical window. The dictionary may depend arbitrarily and measurably on \(B\), and each link's assigned value and direction may also depend on all of \(B\). The candidate conditional distribution is the resulting independent product. Any independence assertion here is conditional on the retained fields in the exact factorization or a specified comparative replacement; no product law on those fields is used.

Take a set of selected stars at a fixed lattice packing distance, all at one of the allowed parity positions for a fixed direction \(i\); for example the \((0,1)\) parity pair permits a grid with step eight and the same parity origin. These sets can be taken of size \(n\asymp a^{-4}\) in any fixed positive-volume physical box with clearance from the seam. For each \(e\) designate the **retained** middle raw link of a particular three-link staple. It is parallel to the original selected link and one transverse spacing away. A given designated middle link occurs in exactly one of that star's staples: the middle links are distinct and the two sides of any staple have another direction. It is not selected by the original mask since its plaquette already has \(e\). With the chosen packing, no original plaquette contains two designated links and no star's staple uses another star's designated link. All \(6n\) original Wilson faces through the selected stars are distinct. This can alternatively be arranged in a buffered interior on odd pages without modifying any action.

Condition now on **all raw links except these designated retained middle links**, including the previously discarded links for this anti-concentration step. The designated links are exactly conditionally independent. Each is a compact heat-bath vector on \(S^3\) with concentration at most \(6\beta\); inversion and multiplication by the fixed surrounding link factors merely rotate or reflect its unit-sphere coordinate. Thus the mobile staple \(v\) per star is distributed as \(\exp(\kappa \xi\cdot v)/z(\kappa)\) for some unit \(\xi\), \(0\le\kappa\le6\beta\). The other five staples, hence their subtotal \(K_0\), are fixed in this conditioning.

## 2. Uniform radius anti-concentration with retained coherence

For a unit vector \(\omega\) and \(t=v\cdot\omega\), let \(u=\sqrt{1-t^2}\), \(c=\xi\cdot\omega\), \(b=\sqrt{1-c^2}\ge0\). The normalized Haar marginal on \(t\) is \((2/\pi)u\), and the other three coordinates are a uniform \(S^2\) at fixed \(t\). Integrating those directions gives the exact conditional density
\[
 f(t)=\frac{2u}{\pi z(\kappa)}e^{\kappa c t}
             \frac{\sinh(\kappa b u)}{\kappa b u}.
\]
The last factor is 1 at zero. The scaled one-coordinate radial integral gives \(z(\kappa)\gtrsim e^\kappa/(1+\kappa)^{3/2}\); e.g. integrate \(1-t\le1/(1+\kappa)\). For \(\kappa\ge1\) the numerator is at most a constant times
\[
  e^{\kappa(ct+bu)}\min\{u,(\kappa b)^{-1}\},
\]
where the second entry is infinite for \(b=0\). If \(b\ge\kappa^{-1/2}\) the second entry is at most \(\kappa^{-1/2}\). Otherwise \(1-ct-bu=((t-c)^2+(u-b)^2)/2\); use \(u e^{-\kappa(u-b)^2/2}\lesssim\kappa^{-1/2}\) when \(b\le\kappa^{-1/2}\). The remaining bounded-\(\kappa\) case is direct. Thus
\[
 \sup_{t,\xi,\omega} f(t)\le C(1+\kappa).
\]
This is uniform in relative orientation, including strong coherent alignment with the subtotal.

With \(k=|K_0|\ge2\), use \(\omega=K_0/k\). The radius \(R=\sqrt{k^2+1+2kt}\) has \(dR/dt=k/R\ge k/(k+1)\ge2/3\). Conditional radius density for these stars is therefore at most \(C\beta\) for \(\beta\ge1\). If \(k<2\), then \(R<3\) independently of the chosen link, and the sum of the six actual positive face deficits is at least \(6-R>3\). On pages covered by the original [joint Wilson face moments](2026-12-02-native-bare-joint-scaled-energy-exponential-moment.md) for the \(6n\) distinct faces, the probability that more than \(n/4\) of the subtotals obey \(k<2\) is at most \(\exp(-c\beta n)\) for sufficiently large \(\beta\). Indeed the excess implies \(\sum_{p}h_p>3n/4\); a fixed positive scaled exponential moment costs at most \(C_0^{6n}\). This is not a deterministic flatness assumption or an exterior-tail bound under a comparison law.

Take \(\Delta=\epsilon/(\beta J)\) with fixed small universal \(\epsilon>0\), and a grid in \([0,6]\) of mesh at most \(\Delta\) with at most \(C\beta J\) points. Given a deterministic tuple of \(J\) grid points and the specified complement on the event of at least \(3n/4\) good subtotals, each good radius has conditional probability at most \(C J\beta\Delta<1/256\) of lying within \(2\Delta\) of some grid point. Conditional independence gives probability at most \(\exp(-c n)\) that \(n/4\) or more good radii do so, by the subset union bound. If \(n/2\) of all radii are within \(\Delta\) of any observed tuple of \(J\) real centers, choose its nearest grid tuple componentwise: at least \(n/4\) good radii are within \(2\Delta\) of this grid tuple. The event can thus be tested against **all** fitted centers at once. For the actual retained marginal, with exception probability
\[
 p_{\rm exc}\le (C\beta J)^J e^{-c n}+e^{-c\beta n},
\]
every dictionary leaves at least a fixed fraction of the sample at distance \(\ge\Delta\) from its nearest center. Harmless integer rounding in the fractions can be handled by lowering the fraction left uncovered, e.g. to \(n/3\) for large \(n\). Both the weights \(R_e\) and this exceptional event depend only on \(B\), even though its proof conditioned on more variables.

## 3. Original-law Hellinger obstruction, also with the native projected source weight

For two heat-bath vectors with concentrations \(x,y\ge0\), their Hellinger affinity is
\[
 \frac{z(|x\xi+y\zeta|/2)}{\sqrt{z(x)z(y)}}\le
 \frac{z((x+y)/2)}{\sqrt{z(x)z(y)}}.
\]
This is the exact exponential-family integral; aligned directions maximize the affinity since \(z\) increases on positive arguments. Compare [Kitagawa–Rowley, §3.3](https://arxiv.org/abs/2202.05192) for general von Mises–Fisher divergence formulas. The negative logarithm of the aligned expression is the Jensen gap of \(\log z\). Its curvature satisfies \((\log z)''=\operatorname{Var}_x(u_0)\ge c/(1+x)^2\): the radial calculation in the dense score report gives \(x^2\operatorname{Var}_x(u_0)\to3/2\), and on each compact parameter interval variance is continuous and strictly positive. Thus for \(x=\beta R,\ y=\beta r,\ r\in[0,6]\), \(-\log A(x,y)\ge c(R-r)^2\), including small \(R\). Concentrations above \(6\beta\) cannot improve this conclusion: in the aligned formula its loss is increasing in \(y\) for \(y\ge x\), directly by monotonicity of \((\log z)'\). Clamp the comparison radius to \(6\) for the lower bound.

On the good retained event the conditional joint affinity on the tested selected links is at most \(\exp[-c n/(\beta^2 J^2)]\), since product affinities multiply and even the nearest-center choice leaves the stated fraction uncovered. This also bounds the affinity when more independent replaced links are included, or one can simply project to the tested links. Integrate over the identical \(B\)-marginal, giving
\[
 \mathcal A(P,Q)\le\exp[-c n/(\beta^2J^2)]+p_{\rm exc},\qquad
 \|P-Q\|_{\rm TV}\ge1-\mathcal A(P,Q).
\]
Here \(P,Q\) are genuine joint measures on retained and tested selected variables. The same statement applies on gauge-invariant sigma-algebras to gauge-equivariant comparison choices: the density ratio, hence the maximizing total-variation event, is then gauge invariant. There is no need to inspect a noninvariant color signal. In the conditional law \(R=0\) gives Haar; exceptional orientation choices there do not affect the formula. If \(J\log(C\beta J)=o(n)\) and \(n/(\beta^2J^2)\to\infty\), TV tends to one. For \(n\asymp a^{-4}\), \(\beta\asymp\log(1/a)\), this prohibits a fixed dictionary and even many dictionaries growing with refinement. It does not assert the optimal dictionary size at the boundary scale.

More pointedly, take the fixed real signed, physically normalized native reflection-even mark \(F\) with its actual mean removed. Use fixed separated support for \(\vartheta F\) and an already qualified nonzero separated anchor \(E[F\vartheta F]\ge c>0\). Condition on the same full \(B\). By disjoint raw support the selected variables in the two marks are conditionally disjoint, so \(E[F\vartheta F]=E[f(B)g(B)]\), \(f=E[F\mid B]\), \(g=E[\vartheta F\mid B]\). The literal [native polynomial envelope](2026-12-10-native-thin-magnetic-barrier.md) \(|F|+|\vartheta F|\le C a^{-m}\) for a fixed \(m\) and the anchor imply
\[
 E f^2\ge c' a^{2m},\qquad \|f^2/E f^2\|_\infty\le C'a^{-4m}.
\]
Thus for the source-weighted common marginal with density \(f^2/E f^2\), the very same affinity bound holds with \(p_{\rm exc}\) multiplied by at most \(C'a^{-4m}\); the good-event contribution is still uniformly bounded by the displayed exponential. It again tends to zero in the stated fixed-volume, logarithmic regimes where the exceptional exponent dominates \(\log(1/a)\). This is a source-weighted obstruction under an actual retained conditional mean, not under an unnormalized small bare trace. It does **not** infer that a particular normalized separated two-point has a large difference. In fact, all purely \(B\)-measurable expectations are identical by construction. The lesson is to keep the actual retained-law structure and pay the desired signed observable directly, rather than try to prove it by a uniformly accurate coarse dictionary for the dense discarded law.

## Verification and decision

The [fixture](verify-wilson-dense-radius-dictionary-obstruction.mjs) checks 95,792 exact incidence/grid assertions and 260 numerical checks of the arbitrary-direction projected density and aligned Hellinger curvature, including large concentration and almost-aligned axes. This is an analytic interacting-law result using genuine resampling conditionals and published face moments, not a numerical full Wilson ensemble or a separate referee. The avoided action replacement does not create a mass gap in the Maxwell comparator either; no elimination of neutral harmonic propagation, coherent curvature, log-soft spectra or hidden states follows. Next compare source-specific signed loop covariances in the **exact** retained marginal, rather than designing another coarsened innovation law.
