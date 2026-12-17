# Opposite-invariant electric endpoints and a stationary full-stress commutator cone

December 17 UTC · Track A A2/C · actual continuous-time compact SU(2) spatial Wilson Hamiltonian. This extends the [magnetic cone](2026-12-17-wilson-all-distance-magnetic-cone.md) to the electric-electric and mixed magnetic-electric **retarded commutators** of the actual local signed Hamiltonian source. The electric quadratic densities are controlled in stationary-state forms, not as bounded operators. The argument does not bound ordinary equilibrium correlations or the original finite-step isotropic trace moment.

## 1. Opposite-invariant elementary endpoint

Use the preceding finite regular cubic lattice, Hamiltonian \(H=a\sum_{e,i}L_{ei}^2+\kappa W\), \(W=\sum_pw_p\), and link graph distance \(\operatorname{dist}\). Normalize \(P_{ei}=\sqrt a\,L_{ei}\). On the opposite endpoint use \(Q_{fj}=\sqrt a\,R_{fj}\) with opposite invariant fields; \([L_{ei},R_{fj}]=0\) on every link, while \(\sum_i L_{ei}^2=\sum_iR_{ei}^2\). Both assertions follow directly from the commuting left/right group actions and the round invariant metric, using the same normalization as the [canonical Wilson Hamiltonian](https://doi.org/10.1103/PhysRevD.11.395). Choice of which action is called left is immaterial. These endpoint components need not themselves be physical observables.

Fix \(f,j\), and take the bounded right-invariant rotation \(U_u=\exp(iuR_{fj})\). The starting coordinate column commutator with \(U_u\) is bounded by \(C|u|\mathbf1_{e=f}\), since the rotation acts on its real quaternion coordinates by a fixed norm-preserving matrix. The initial force variable commutator is **identically zero everywhere**, including at \(f\). In the preceding unitary-column proof, integrating the same force/control pair with this nonzero initial coordinate and zero initial force commutator gives
\[
 \|[X_e(t),U_u]\|_{\rm col}
 \le C|u|\sum_{k\ge0}(a\kappa)^k(A^k)_{ef}
                \frac{|t|^{2k}}{(2k)!}.
\]
The matrix \(A\) has the same uniform range-one and row-sum bounds after absorbing fixed factors. Iteration is justified by the uniform bounded remainder for the rotated coordinates at every fixed \(u\); the displayed bound, not the remainder, is then divided by \(|u|\). The force identity gives the complementary sine-hyperbolic series
\[
 \|[P_{ei}(t),Q_{fj}]\|
 \le C a\kappa
      \sum_{k\ge0}(a\kappa)^k(A^{k+1})_{ef}
                \frac{|t|^{2k+1}}{(2k+1)!}
 \le C_\mu a\kappa|t| e^{-\mu\,\operatorname{dist}(e,f)
              +c_\mu\sqrt{a\kappa}|t|}.
\]
Here matrix factors can include diagonal and are chosen to dominate the force incidence. Derive it first by commutating the force integral with \(U_u\), dividing by \(u\), and differentiating on smooth vectors. This identifies the bounded extension of the actual commutator despite the otherwise unbounded momentum; the same method controls \([w_p(t),Q_{fj}]\) by \(C_\mu\sqrt a\,e^{-\mu\operatorname{dist}(p,f)+c_\mu\sqrt{a\kappa}|t|}\). The reverse electric-magnetic estimate follows by time reversal of the commutator under stationarity, or by conjugating bounded elementary commutators. No differentiation in the operator norm of the original unbounded rotations is required. Using the same invariant fields at both endpoints instead would put the unbounded Lie bracket into the initial term of the recursion; taking the opposite system is legitimate because the actual electric energy is the Casimir at both ends.

## 2. Pay actual squared electric endpoints using the original stationary state

Take an upstairs smooth normalized eigenvector \(\psi\) with \(H\psi=E\psi\), including eigenvectors on the physical Gauss subspace. Let \(D=P_{ei}(t)\), \(F=Q_{fj}\), \(K=[D,F]\) be its bounded extension. On the smooth core,
\[
 [D^2,F^2]=DKF+DFK+KFD+FKD .
\]
The first and fourth terms cost \(\|D\psi\|\|F\psi\|\|K\|\). The remaining terms cost \(\|FD\psi\|\|K\|\); this is not bounded by a product of two first-moment norms. Instead,
\[
 \|FD\psi\|^2\le\langle D\psi,H D\psi\rangle
 = E\|D\psi\|^2+\langle D\psi,[H,D]\psi\rangle
 \le E^2+C\sqrt a\,\kappa\,\sqrt E .
\]
Indeed \(F^2\le H\) as a form on the **whole** link space, and \(D^2\le H\) by conjugating the analogous inequality at zero time. The key is the actual bounded equation \(\|[H,D]\|\le C\sqrt a\,\kappa\), from the incident Wilson force and Casimir. It is not a bound on \(D\), and no charged states have been removed from the intermediate products. The signed term is bounded in absolute value before discarding its sign.

Write \(\mathcal E=\operatorname{Tr}\rho H\) for a stationary state assembled from such eigenvectors (general density commuting with \(H\) can be diagonalized within each finite eigenspace). Since \(\sqrt{E^2+d\sqrt E}\le E+\sqrt d\,E^{1/4}\), averaging costs at most \(C(\mathcal E+a^{1/4}\kappa^{1/2}\mathcal E^{1/4})\) by Jensen. Thus one obtains rigorous absolutely convergent stationary diagonal commutator forms, without a fourth thermal energy moment or a common-energy cutoff:
\[
 |\operatorname{Tr}\rho [D^2,F^2]|
 \le C_\mu a\kappa |t|\bigl(\mathcal E+a^{1/4}\kappa^{1/2}\mathcal E^{1/4}\bigr)
 e^{-\mu\operatorname{dist}(e,f)+c_\mu\sqrt{a\kappa}|t|}.
\]
The mixed term with \(\kappa w_p(t)\) follows directly from the two-term form of \([F^2,\kappa w_p(t)]\), with prefactor \(C_\mu\kappa\sqrt{a\mathcal E}\); no product \(FD\) is needed there. The magnetic-magnetic term is the previous bounded estimate, with the expected \(\kappa^2\) multiplying the unamplified endpoint bound. The trace notation here refers to the indicated forms (or their stationary specializations), not an assertion that the composed unbounded density products are bounded operators.

## 3. Full signed Hamiltonian source and remaining obligations

Sum components and the finitely many links/plaquettes in a local cell for the actual signed energy source (magnetic minus electric, fixed convention). Apply the same bounds to smoothed/summed cells, keeping the product of coefficient \(\ell^1\) norms and the minimum support distance. In particular, for true vacuum and cold Gibbs states use the [original weak-coupling energy bound](2026-12-17-wilson-weak-rest-fsum.md) \(\mathcal E/V\le C\) in its stated regime. At \(a=(2\kappa)^{-1}\), the real-time speed constants are uniform in coupling and box size. The electric prefactor is **not volume-uniform**; on a fixed physical torus undergoing spatial refinement it is only polynomial, enough to survive an exponential spacelike margin with the prescribed Hamiltonian clock, including polynomial amplifications and sums at both endpoints. No thermodynamic-limit bound at fixed lattice distance is asserted. The argument keeps the complete local Hamiltonian source for this real-time commutator and never replaces low physical frequencies by electric spin labels.

This does not identify a nonperturbative continuum Hamiltonian, approximate the original isotropic log-transfer over arbitrarily many steps, or bound the Euclidean positive spectral measure near zero. In particular retarded spacelike smallness occurs for massless Maxwell theory and cannot exclude neutral long-lived states, inverse-moment logarithms, or an unobserved low-energy band. The bounded-retarded versus stationary-covariance distinction persists even at zero temperature. Next use this full-source real-time input only in a genuinely frequency-resolved estimate or isotropic-clock comparison; repeatedly tightening the same cone cannot pay the missing inverse-5/2 moment. No novelty, independent referee acceptance, scalar threshold or common gap is claimed.

The exact fixture checks commuting opposite quaternion actions and independently expands the quadratic commutator/energy identity. The all-label domain reasoning and stationary Jensen step are analytic.
