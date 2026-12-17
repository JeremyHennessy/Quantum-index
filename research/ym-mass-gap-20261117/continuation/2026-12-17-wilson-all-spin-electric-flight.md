# All-spin compact Wilson ballistic seed and uniform short-time electric comparison

December 17 UTC · Track A A2/C · actual continuous-time compact spatial SU(2) Wilson Hamiltonian. A local magnetic plaquette can be compared with its kinetic-only evolution for short real times at a cost \(O(a\kappa t^2)\), not the usual \(O(\kappa |t|)\). On the weak lattice convention \(a=(2\kappa)^{-1}\) this bound is uniform even at unbounded electric spin, on the unmodified interacting Hilbert space. It pays a short-time input, not the full infrared or physical-scale cone.

## 1. An electric flight estimate without a spin cutoff

Identify the unit quaternion group with the round unit \(S^3\), with coordinate multipliers \(X_i\), \(i=0,1,2,3\). Let \(D=-a\Delta_{S^3}\), \(a>0\). On the spherical harmonic space \(\mathcal H_n\) its eigenvalue is \(E_n=a n(n+2)\); write \(\delta_n=E_{n+1}-E_n=a(2n+3)\). We claim
\[
 \big\|[e^{itD}X_i e^{-itD},X_j]\big\|\ \le C\min(1,a|t|).
\]
Use the classical decomposition of solid harmonics by degree (see [Axler–Bourdon–Ramey, ch. 5, Proposition 5.5](https://www.axler.net/HFT.pdf#page=91)); the precise lowering coefficient below follows directly by applying the Euclidean Laplacian. For harmonic homogeneous polynomial \(F\) of degree \(n\),
\[
 X_i^- F=\frac{\partial_i F}{2n+2},\qquad
 X_i^+ F=x_iF-|x|^2\frac{\partial_iF}{2n+2}.
\]
Read the two terms on the sphere; their degrees are \(n-1,n+1\). At \(n=0\) the lower term is zero. Every graded factor \(X_i^\pm\) is a compression of a norm-one multiplier. In particular \(\|\partial_i F\|_{S^3}\le (2n+2)\|F\|_{S^3}\) and \(\|\partial_i\partial_j F\|\le (2n+2)2n\|F\|\) at \(n\ge1\).

Only three output bands occur in the commutator, shifted by \(0,\pm2\). For shift \(+2\), the products in the two orders are identical by \([X_i,X_j]=0\): the all-raising component is the only one reaching that band. Its phase difference is bounded by \(|t||\delta_{n+1}-\delta_n|=2a|t|\). The shift \(-2\) is identical in reasoning; absent negative labels have zero amplitude.

On the diagonal set \(B_{ij}=(X_i^-X_j^+-X_j^+X_i^-)|_{\mathcal H_n}\), with intermediate degrees as indicated by the order. For \(n\ge1\) the actual polynomial action, evaluated at \(|x|=1\), is
\[
 B_{ij} F
 =\frac{\mathbf1_{i=j}F}{2n+4}
 -\frac{2(x_j\partial_i+x_i\partial_j) F}{(2n+2)(2n+4)}
 +\frac{4|x|^2\partial_i\partial_j F}{2n(2n+2)(2n+4)} .
\]
The derivative estimates give norm \(O(1/(n+1))\); \(n=0\) is the explicit coefficient \(\mathbf1_{i=j}/4\). The opposite ordering difference \((X_i^+X_j^--X_j^-X_i^+)|_{\mathcal H_n}\) is \(-B_{ij}\) by the exact zero-time commutator. In the evolution their coefficients are \(e^{-it\delta_n}\) and \(e^{it\delta_{n-1}}\). Replacing the neighboring phases on the two reverse products incurs at most \(4a|t|\), and the remaining factor multiplying \(B_{ij}\) is at most \(\min(2,a|t|(4n+4))\). Hence the diagonal norm is \(O(a|t|)\) uniformly, including arbitrarily high spin. At \(n=0\) use \(\delta_{-1}=a\) as a bookkeeping phase only: both products requiring a negative intermediate degree vanish. Operator norm on each band is the supremum of its block norms since its domain and range blocks are separately orthogonal. The global trivial bound is 2. The linear order cannot generally be reduced: in the constant vector the \(i=j\) matrix element is \(-\tfrac{i}{2}\sin(3at)\), since the single coordinate has Haar mean square \(1/4\) and lies entirely at \(n=1\). This proof does not interchange a Taylor expansion in time with the unbounded label.

## 2. Actual interacting local comparison

On the finite periodic cubic spatial graph of side lengths at least three use \(H=T+\kappa\sum_q w_q\), \(T=-a\sum_e\Delta_e\), \(w_p=1-\tfrac12\operatorname{ReTr}U_p\) (original spatial [Kogut–Susskind convention](https://doi.org/10.1103/PhysRevD.11.395), with fixed metric here). Write \(\tau_G^t(A)=e^{itG}Ae^{-itG}\). The kinetic flow is a product of one-link flows. Expand the trace of the original ordered link product as a fixed finite sum of tensor monomials of real quaternion coordinates; inverses only change coordinate signs. A commutator of two products is a telescoping sum of commutators on shared links, with all spectator operator norms at most one. Thus
\[
 \|[\tau_T^s(w_p),w_q]\|
 \le C\mathbf1_{p\cap q\ne\varnothing}\min(1,a|s|),
\]
where the intersection is of link supports. This holds as a full-space bound and hence restricts to Gauss singlets: both actual marks and both evolutions preserve the physical subspace.

For each fixed finite box the potential is bounded. The bounded-perturbation Duhamel identity (strong integration suffices) compares the **true** evolution of the actual mark and the kinetic evolution:
\[
 \tau_H^t(w_p)-\tau_T^t(w_p)
 =i\int_0^t \tau_H^{t-s}\big([\kappa\textstyle\sum_q w_q,\tau_T^s(w_p)]\big)\,ds .
\]
Only finitely many neighboring plaquettes, a number bounded independently of the box, enter the norm of the integrand. Therefore
\[
 \|\tau_H^t(w_p)-\tau_T^t(w_p)\|
 \le C\kappa\min(|t|,a t^2).
\]
For \(a=(2\kappa)^{-1}\) the second estimate is independent of coupling and spatial volume. In particular for a bounded observable \(B\) with support disjoint from \(p\), the exact commutator \(\|[\tau_H^t(w_p),B]\|\le C a\kappa t^2\|B\|\): the electric support stays precisely on \(p\). This is stronger than the ordinary bounded-interaction short-time \(O(\kappa |t|)\) bound. No Gibbs or vacuum state is used, and no Boltzmann occupation or common-energy ceiling is needed.

## Scope and the next decisive test

The estimate is for one **unamplified** plaquette in lattice time. Multiplying the source by \(2\kappa\) multiplies its debit; summing over space via a triangle inequality would cost volume. At fixed physical time under spatial refinement, this estimate by itself may leave the short lattice-time regime. It does not yield a coupling-uniform cone speed or constrain the original low-frequency trace measure. A sharper next test is whether iterated connections retain an electric factor at each new spatial seam without a product of uncontrolled high-spin costs; merely iterating the ordinary interaction-norm estimate after this seed would bring back the coupling-dependent speed. For the fixed-resolution source comparison the required normalization and connected correlations still have to be paid separately. Compact U(1) has an analogous phase-difference bound on Fourier shifts; that control prevents interpreting the estimate as nonabelian mass generation. The hidden-state, gapless logarithmic and exterior covariance limitations are unchanged.

The exact polynomial fixture compares independent derivatives of harmonic polynomials to the two ladders, both extreme bands and the mixed cancellation. Analytic derivation and internal arithmetic only; no novelty or referee claim.
