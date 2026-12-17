# An original-law exceptional-field bound for the full low Wilson band

Track A C/D1 · December 17 UTC · exact base c8b27f04429e412d1330093a6e3b6cf8ca748b2b. Stronger than a Chebyshev estimate on the average plaquette defect: an exponentially small **operator norm** from the full physical low band to configurations with excessive total magnetic energy, and a corresponding absolute debit for the original signed rest source. Includes coherent configurations with high total Wilson curvature. Does not suppress the remaining low-band signal on ordinary fields.

## 1. Positive reference and estimate

On the compact finite three-dimensional spatial SU(2) lattice of the [unchanged ordered-time rest model](2026-12-17-wilson-weak-rest-fsum.md), set \(H=-a\Delta+U\), \(a=(2\kappa)^{-1}\), \(U=\kappa W\), \(M=2U/\sqrt V\). Here \(V\) is the number of sites; \(E\) below is **unshifted** physical lattice Hamiltonian energy. Take the true Gauss restriction. The exact plaquette-gradient budget gives \(a|\nabla U|^2\le16U\). It is pointwise for the actual compact action, including coherent nonflat fields. Let \(P_E=1_{[0,E]}(H)\), \(Q_u=1_{\{U\ge u\}}\), \(\theta(t)=\tfrac14\tanh(4t)\). Then for every \(t\ge0\)
\[
 \|e^{\theta(t)U}e^{-tH}\|\le1,\qquad
 \|Q_uP_E\|\le e^{tE-\theta(t)u}.
\]
In particular for \(0\le E<u\),
\[
 \|Q_uP_E\|\le e^{-I(u,E)},\qquad
 I(u,E)=\tfrac14\left[u\sqrt{1-E/u}
   -E\,\operatorname{artanh}\sqrt{1-E/u}\right],
\]
with the continuous value \(I(u,0)=u/4\). A simple lower bound is \(I(u,E)\ge (u-E)^2/(16u)\). This is an operator estimate for **all** superpositions of the genuinely low physical states, not a per-eigenstate Agmon bound summed against a state count.

## 2. Derivation without any gap or common-energy cutoff

Use the time-dependent version of the weighted integration-by-parts identity underlying [Helffer's notes, Eq. (5.1)](https://www.imo.universite-paris-saclay.fr/~bernard.helffer/GLorsay2_03_2006.pdf#page=46); this standard device is not new. For \(g(t)=e^{-tH}f\), \(v=e^{\phi}g\), \(\phi(t)=\theta(t)U\), the original product metric gives
\[
 \tfrac12\partial_t\|v\|^2
 =-a\|\nabla v\|^2 +\langle v,(\partial_t\phi +a|\nabla\phi|^2-U)v\rangle .
\]
There is no boundary term; the product space is compact without boundary. First use the smooth heat range, then extend the norm estimate by density (the multiplier is smooth and bounded on each finite box). Positivity of \(U\) and \(\theta'+16\theta^2=1\) make the last term nonpositive; \(v(0)=f\). Both the exponential weight and heat evolution commute with gauge transformations, so the physical restriction preserves the estimate. Factor \(Q_uP_E=Q_ue^{-\theta U}(e^{\theta U}e^{-tH})e^{tH}P_E\). The maximum of \(\theta(t)u-tE\) has \(\tanh(4t)=\sqrt{1-E/u}\) when \(E>0\). For the weaker elementary price, the subsolution \(\theta_*(t)=t/(1+4t)\) has \(\theta_*'+16\theta_*^2\le1\). Setting \(t=(u-E)/(8u)\) and using \(1/(1+4t)\ge1-4t\) gives the quadratic lower bound. Both estimates include the original full magnetic interaction.

For Gibbs \(\rho_B=e^{-BH}/Z(B)\), at \(0<t<B/2\) the exact full law likewise satisfies
\[
 \operatorname{Tr}\rho_B Q_u
 \le e^{-2\theta(t)u}\,Z(B-2t)/Z(B).
\]
Use \(\|Q_u e^{-BH/2}\|_{HS}\le\|Q_u e^{-tH}\|\|e^{-(B/2-t)H}\|_{HS}\). This retains all high common thermal energies. The ratio costs at most \(\exp\{2t\,\langle H\rangle_{B-2t}\}\) by thermodynamic monotonicity. At \(B\ge 2+c\log(2+\kappa)\) one may take \(t\le1\) with \(\langle H\rangle_{B-2t}\le C_c V\) by the prior original-law estimate. No tiny global heat trace or dilute-box assumption is used. The estimate is not a thermal-to-vacuum comparison.

## 3. Actual source debit and precise limitation

Since \(W\le6V\), the exceptional part \(R=MQ_u\) satisfies \(\|R P_E\|\le12\kappa\sqrt V\,e^{-I(u,E)}\) and \(\operatorname{Tr}\rho_B R^2\le144\kappa^2 V\,\operatorname{Tr}\rho_B Q_u\). In the vacuum, or from any normalized \(P_E\) input, the error in every outgoing projected **amplitude norm** from replacing \(M\) by \(M-R\) is at most that same bound. At any Gibbs period, the norm of \(R\) in the positive oriented commutator spectral seminorm on any band is bounded by \((\operatorname{Tr}\rho_B R^2)^{1/2}\); expand in true energies and use \(0\le p_i-p_j\le p_i\) on positive differences. The corresponding difference of band square roots follows by the triangle inequality. These are absolute estimates for the *actual* rest source, not relative error estimates for exponentially suppressed loops. For \(\omega_{\rm phys}=c_{\rm phys}\omega\), \(M_{\rm phys}=ZM\), multiply the amplitude debit by \(|Z|\) and convert the cutoff to the same Hamiltonian units; no uniform statement is made for arbitrary \(Z\) or arbitrarily fine inverse-moment integration.

For the explicit extensive center-flux background, \(U=2\kappa V\). The sector \(U/V\ge\tau>0\) containing it has \(\exp[-c\kappa V]\) amplitude suppression at weak coupling when \(E/V\) remains bounded, uniformly in all superpositions. This pays a genuine exceptional high-density part of the coherent-field concern exposed by the [previous pointwise-curvature failure](2026-12-17-wilson-ground-curvature-flux.md). It does not bound a fixed-size exceptional patch inside otherwise ordinary volume, normalized roughness at threshold \(U=O(V)\), ordinary neutral transmission, or correlated conditional means. A decoupled soft spectator and the harmonic/Maxwell comparator explain why control of excessive potential energy need not suppress a low-energy signal. The absolute remainder has no power of \(\omega\); it cannot be integrated down to zero against \(\omega^{-5}\) merely because it is exponentially small at a fixed regulator. The D1 moment and common mass gap remain open. Next seek a genuinely local or scale-resolved source debit (subtracting exterior ground energy without losing gauge compatibility), or pivot to low-neutral dynamics rather than optimizing this global high-density tail.

[Exact arithmetic fixture](verify-wilson-exceptional-source-band-2026-12-17.mjs): 18,015 rational inequalities, 5,915 optimum checks, and 181 plaquette gradient scalar controls. These check constants and signs independently of the analytical heat identity; they are not a simulation or external review.
