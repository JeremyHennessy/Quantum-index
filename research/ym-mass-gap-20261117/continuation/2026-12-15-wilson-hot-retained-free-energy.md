# An actual retained Wilson free-energy field is slow without a volume penalty

December 15, 2026 UTC · Track A C/D1 · Base da46adfbdd6bec6b0bb48d754ad1f83d1b55edf8. Compact SU(2) on the same filled nonaliasing cubic tori, actual reduced Gauss Gibbs law, original thermal period and the existing ordered time-continuum then hot-electric comparison at fixed graph. No continuum claim.

**Advance.** The nonlinear angular free energy of the **actual** tilted Gibbs law defines an invariant-on-angle-orbits, center-even, collective field whose full interacting derivative has norm \(O(z^3\sqrt{|\Lambda|})\). Its angularly retained derivative vanishes exactly, but its angular innovations need not vanish. On any genuine strict hot-clock band away from zero, the normalized field has norm bounded by \(C |z|/\eta\) for a frequency floor \(\eta\). The bound retains all interactions and all actual momentum lengths. This field is *not* the magnetic mean in the original stress, and an explicit counterexample shows why differentiating it in \(z\) does not automatically pay that mean.

## 1. Exact Gibbs identity on the angular quotient

Use the [actual Gauss angle orbits and conditional Gibbs law](2026-12-15-wilson-hot-dense-angular-covariance.md). Write \(P=\sum_p F_p\) for the magnetic trace, \(L_0=\{\cdot,K\}\), \(V=\{P,\cdot\}\), \(L_z=L_0+zV\), with \(H=K-zP\) up to a constant. Let \(\Pi\) be product Haar averaging on the link Hamiltonian circles, viewed as a Reynolds operator on the regular Gauss phase space, and
\[
 \mathcal W_z=\log\Pi e^{zP},\qquad
 Q_z H_1=\frac{\Pi(H_1 e^{zP})}{\Pi e^{zP}} .
\]
Here \(Q_z\) is the actual conditional expectation on all orbit invariants. Away from zero individual lengths \(\mathcal W_z\) is smooth at fixed volume. For any smooth orbit-invariant \(B\), the canonical circle flows and invariance of \(B\) imply \(\Pi\{u,B\}=\{\Pi u,B\}\). The bracket on the right is the genuine bracket of invariant functions, not a claim that these functions mutually commute. Since \(L_0B=0\),
\[
 Q_z L_z B
 =\frac{\Pi\{e^{zP},B\}}{\Pi e^{zP}}
 =\{\mathcal W_z,B\}.
\]
With \(B=\mathcal W_z\) this gives \(Q_z L_z\mathcal W_z=0\) exactly. This statement is about a compression of the actual generator, not invariant evolution under that compression.

## 2. A derivative estimate under the unchanged law

Write \(R_\theta(U,p)\) for the product circle rotations on links. Use a regular ambient chart in stored tail coordinates, holding \(U\) fixed when differentiating a particular momentum \(p_e\); all identities restrict to the actual Gauss law via the established gauge-invariant ambient extension. On a face containing \(e\),
\[
 \big|\partial_{p_e}(F_p\circ R_\theta)\big|\le C/I_e,\qquad I_e=|p_e|.
\]
Indeed the rotation uses the unit momentum axis and the angle lies in one bounded period; the derivative of the axis costs \(1/I_e\). Other faces have zero derivative. Every such differentiated mark has zero unweighted Haar average in the four face angles: the original face is odd in every center half turn, the operation of differentiating at fixed \(\theta\) preserves that identity, and the denominator is independent of \(\theta\). In the actual conditional Gibbs law, condition further on angles outside that face; at most sixteen magnetic terms enter this local tilt, each bounded. Its density relative to four Haar angles differs from one by at most \(C|z|\) uniformly for small \(|z|\). Differentiating the full partition function and using the local zero average thus give
\[
 |\partial_{p_e}\mathcal W_z|\le C |z|^2/I_e .
\]
In particular no derivative of the momentum-projection covariance, nor a cutoff on low lengths, has been assumed.

The local vector derivative \(\partial_{p_e}\mathcal W_z\) is independent of all other rotation angles on its orbit. Indeed \(\mathcal W_z\) is invariant under every other edge rotation, and those maps are independent of \(p_e\); differentiate that equality at fixed ambient coordinates. It may depend on the angle on \(e\), and its coefficients may depend on **all** orbit invariants. The actual magnetic force \(V\) is vertical in these coordinates with bounded \(e\)-component supported on the faces touching \(e\). Thus \(V\mathcal W_z=\sum_e X_e\), each \(X_e\) a bounded-footprint angular mark with invariant envelope \(C z^2/I_e\). No locality of the retained orbit variables was needed. Apply the true conditional angular covariance estimate from the preceding cycle, then the [three-loop inverse-radius estimate](2026-12-15-wilson-hot-three-cycle-angular-gradient.md) at exponent two:
\[
 \|(1-Q_z)V\mathcal W_z\|_2^2
 \le C z^4\sum_e E_{\pi_z}I_e^{-2}
 \le C' z^4|\Lambda|.
\]
Since \(L_0\mathcal W_z=0\) and \(Q_z L_z\mathcal W_z=0\), this proves the full derivative bound. For domain justification at fixed graph, use a smooth cutoff near the finitely many zero lengths. \(|\mathcal W_z|\le C z^2|\Lambda|\) because \(Q_t F_p=O(|t|)\) by the same local comparison. The new derivative cutoff terms have \(L^2\) norm tending to zero by \(E I_e^{-s}<\infty\) for \(2<s<3\), using the magnetic force bound and cutoff derivative \(O(1/\epsilon)\) on \(I_e\lesssim\epsilon\). The terms with the cutoff multiplying the true derivative converge by its square integrability. The leafwise smooth chain formula followed by closedness of the Gibbs generator yields the identity in its domain; the final bound is uniform in graph size. No derivative of a conditional expectation is smuggled through a spectral projector.

Set \(\mathcal M_z=(\mathcal W_z-E\mathcal W_z)/(z^2\sqrt{|\Lambda|})\), \(0<|z|\ll1\). By the spectral theorem for the **actual** generator,
\[
 \|\mathbf1_{\{|u|\ge\eta\}}(-iL_z)\mathcal M_z\|_2
 \le C |z|/\eta .
\]
At \(\eta\asymp\sqrt{|z|}\) this pays this exact center-even field at order \(\sqrt{|z|}\); it says nothing about the stationary atom or spectral weight much below \(|z|\).

## 3. Why this does not yet pay the original stress

For the original flat profile the signed cell is, off the stationary band, \(2zP\) (the Hamiltonian and constant remove the difference). Its retained magnetic observable is \(Q_zP=\partial_z\mathcal W_z\), not \(\mathcal W_z/z\). Even complete control on the normalized free-energy field above does not justify interchanging a \(z\)-derivative with the \(z\)-dependent conditional law, generator or spectral projector. In fact
\[
 Q_z L_z Q_zP=\{\mathcal W_z,\partial_z\mathcal W_z\}.
\]
This expression is not forced to vanish by angle invariance. In a canonical comparator with a retained pair \(\{x,y\}=1\) and two independent angles, set \(P=x\cos\theta_1+y\cos\theta_2\). The angular free energy has expansion \(z^2(x^2+y^2)/4-z^4(x^4+y^4)/64+O(z^6)\), directly from the elementary Haar moments (also [the defining Bessel series](https://dlmf.nist.gov/10.25)). Its bracket with its \(z\)-derivative has leading coefficient \(z^5xy(x^2-y^2)/16\), generically nonzero. This is a negative control on the proposed differentiation step, not a nonvanishing claim for that exact coefficient in the Wilson model.

A direct bound on the pressure derivative's paired retained term, or a Wilson-specific control of this commutator together with its angular innovations, remains necessary. The free-energy bound alone is compatible with Maxwell, log-soft spectra and hidden singlets. It does not establish a positive-frequency threshold, physical source normalization, or the inverse-\(5/2\) moment.

[Independent algebra fixture](verify-wilson-hot-retained-free-energy-2026-12-15.mjs): 289 exact dyadic Poisson checks of the comparator, including 224 nonzero derivative commutators and the quartic Haar coefficient. Internal check only; no external peer review or claim of originality for the generic Gibbs identity.
