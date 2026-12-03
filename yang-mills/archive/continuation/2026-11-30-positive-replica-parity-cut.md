# A positive replica parity cut for ordinary Wilson correlations

**2026-11-30. Exact finite open-time slab identity and sufficient infrared test. No rate established.**

This uses the untruncated ordinary SU(2) Wilson transfer, at any finite spatial lattice with distinct edges around each plaquette. The [preceding character cutoff](2026-11-30-character-cutoff-transfer-spectrum.md) compares low physical energies but does not explain their size. The following different reduction identifies an actual positive random event whose suppression would imply correlation decay. It is not an inference from positivity of the transfer alone.

## Two independent Wilson copies with open time endpoints

In temporal gauge write the real transfer kernel with its usual split spatial weights. Its vacuum \(\psi>0\) is unique at each finite lattice because the kernel is strictly positive and compact. It is gauge invariant by uniqueness and invariance under simultaneous spatial gauge transformations. Thus the stationary vacuum slab on layers \(0,\ldots,n\) is proportional to the open temporal-gauge Wilson weight times \(\psi(X_0)\psi(X_n)\). This statement follows directly by multiplying the vacuum-normalized transfer kernels; it does not exchange a periodic trace and the ordered continuum limit.

Take two independent such slabs. For each spatial link on each layer retain its *unordered* pair of link values. Pick measurable representatives \(u_+,u_-\) and write the ordering as \(s_v\in\{+1,-1\}\): the first replica uses \(\bar u+s_v d\), the second \(\bar u-s_v d\), where \(\bar u=(u_++u_-)/2\) and \(d=(u_+-u_-)/2\). Quaternions allow the oriented inverse to be replaced by conjugation, linear in these coordinates. Conditional on the pairs, product Haar supplies uniform ordering bits before weighting. Coinciding values can be ignored almost surely.

The two-replica temporal bond sum is \(2\bar u\cdot\bar v+2s_us_v d_u\cdot d_v\). The two-replica spatial plaquette sum is multi-affine and, because the sum is unchanged when all four bits are negated, has only the constant, the six two-bit terms and the four-bit term. Thus the conditional law of the ordering bits contains factors \(e^{J_A\prod_{v\in A}s_v}\) with only even sets \(A\), and the endpoint vacuum factors. The \(J_A\) depend on the retained pairs; signs can be frustrated. The two endpoint factors are each invariant under flipping *every* bit on their own layer (or flipping none); invariance under a partial flip of an endpoint layer is not assumed.

For each monomial use
\[
 e^{J_As_A}=e^{-|J_A|}\bigl[1+(e^{2|J_A|}-1)\mathbf1\{s_A=\operatorname{sign}J_A\}\bigr].
\]
This is a positive joint extension, even for frustrated signs. Given the actual ordered fields, open labels are independent; label \(A\) can be open only if the sign is satisfied, and then opens with probability \(1-e^{-2|J_A|}\). No comparison with an independent law for open labels averaged over the fields is implicit.

## Exact rank test for a one-end swap

Let \(L,I,R\) be link-bit coordinates at left endpoint, interior and right endpoint (\(n\ge1\)). For a sampled set of opening constraints let \(M\) be its incidence matrix over \(\mathbb F_2\), with blocks \(M_L,M_I,M_R\). A change \(s_v\mapsto(-1)^{x_v}s_v\) preserves every signed constraint if \(Mx=0\). In particular a global left swap and no right swap are possible exactly when
\[
 M_I x_I=M_L\mathbf1_L
\]
is soluble. Unsatisfiability is equivalent by finite-field duality to a combination of open rows with no interior residue and odd parity on the left boundary. Since every row is even, its right boundary parity is then odd too. This is a rank certificate of an odd parity bridge, not ordinary connectivity. For instance one active four-bit row joining left and right through two interior sites connects them in the incidence graph, but choosing one interior flip solves the required equation. Graph disconnection of the boundaries is sufficient for solubility but not necessary.

For any bounded gauge-invariant single-layer \(f,g\), let \(F=f(X_0)-f(X'_0)\), \(G=g(X_n)-g(X'_n)\). Conditional on unordered pairs and active labels the Gibbs weight of ordered bits is invariant under any solution of the specific boundary flip equation, even with the vacuum weights included. On the soluble event \(FG\) changes sign; its conditional expectation vanishes. Independence of the two replicas now gives the exact identity
\[
 \operatorname{Cov}(f(X_0),g(X_n))
   =\tfrac12\mathbb E[FG\,\mathbf1_{\{\text{odd parity bridge}\}}].
\]
In particular its magnitude is at most \(2\|f\|_\infty\|g\|_\infty\) times the bridge probability under the actual two-copy vacuum law. If the bridge probability admits essential bounds \(q_L,q_R\) conditional on the *ordered endpoint pair* at the two ends, applying Cauchy–Schwarz to the same identity yields
\[
 |\operatorname{Cov}(f,g)|\le\sqrt{q_Lq_R}\,
       \sqrt{\operatorname{Var}_{\psi^2}(f)\operatorname{Var}_{\psi^2}(g)}.
\]
That stronger condition controls the operator norm on the full mean-zero vacuum space (bounded functions are dense at fixed lattice). For a symmetric slab \(q_L=q_R=q\), applying the min-max/spectral theorem to the \(n\)-step transfer gives \(r_1^n\le q\) for the largest normalized nonvacuum eigenvalue. A uniform \(q<1\) at one fixed physical slab width would therefore pay a physical spectral separation for this transfer. This is sufficient, not necessary: a label bridge can exist while the residual expectation cancels; a mesh-uniform bound for renormalized observables or passage to the desired continuum representation would still need separate justification.

## Why uniform control after fixing all fields is too strong

Fix in temporal gauge each selected vertical wire in the two ordered replicas near the opposite constants \(+1,-1\), so along that wire every temporal coupling approaches \(2\beta\) and its sign is satisfied. At the exact constants the probability that it opens all \(n\) bonds is \((1-e^{-4\beta})^n\). The XOR of those rows leaves exactly the two endpoint bits and certifies the odd bridge, regardless of spatial labels. Along \(\beta\sim [11/(3\pi^2)]\log(1/a)\) and \(n\sim t/a\) that conditional lower bound tends to one, since \(4(11/(3\pi^2))>1\). Neighborhoods give the same obstruction to a fully conditioned uniform suppression: fix a small relative tolerance in \(J/\beta\) with the exponential exponent still greater than one. These are admissible positive-measure backgrounds at each finite mesh, not an estimate of their Wilson probability. In particular this does not refute a useful bridge bound after averaging the interior under the genuine Wilson law.

Exhaustive test: 200 seeded systems of 2- and 4-bit rows on eight variables checked existence of the specified flip against the boundary-only odd-span witness and verified admissible character cancellations. The next unresolved input is an estimate on averaged odd bridges or their signed contribution, not on fully fixed fields. This is a finite-lattice reduction, not a mass-gap or continuum claim.
