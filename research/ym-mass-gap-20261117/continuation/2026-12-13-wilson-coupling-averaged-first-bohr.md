# A coupling-averaged first inverse Bohr moment of the actual signed Wilson rest source

December 13, 2026 UTC · Track A C/D1 · base 2220d44c62c83d7e56d32887e89d701d6d9ad53e. Actual compact SU(2) Hamiltonian after the ordered time-continuum limit, fixed finite spatial lattice, unchanged original Gibbs period. This is a different mechanism from approximate electric charges. It is not a fixed-coupling or continuum mass-gap theorem.

**Advance.** An average over the real common magnetic coupling pays a genuine inverse first power of **physical** Bohr frequency for the complete signed rest source, with all hot endpoint energies retained. In the stated finite regulators, almost every coupling has positive-band weight \(o(\Omega)\) near zero. The price is an explicitly nonlocal thermal level-rank expectation and an exceptional coupling set. A true compact Wilson product shows that the rank price can grow exponentially with volume even in a gapped, benign system. This rules out importing this bound unchanged into the main physical target.

## 1. Actual source and estimate

At fixed nondegenerate finite spatial torus, use the full Gauss space, \(H_t=\Delta(k+tV)\), \(V=\sum_p(1-w_p)\) with **all** true spatial Wilson faces and the same common dimensionless coupling \(t\) at all of them. The ordered signed rest source is \(S_t=\Delta(k-tV)\), normalized by \(\sqrt N\) for \(N\) spatial links/plaquettes. Neither the integer grade selection nor narrow total magnetic perturbation is needed. Keep a fixed physical period \(B>0\) and write \(b=B\Delta\). If \(e_i(t)\) are the dimensionless physical eigenvalues in increasing order with multiplicity, put \(p_i=e^{-b e_i}/Z_b(t)\). The actual balanced positive measure is
\[
 \mu_t(d\omega)=N^{-1}\sum_{e_j>e_i}\sqrt{p_i p_j}
       |\langle j,S_t i\rangle|^2\,\delta_{\Delta(e_j-e_i)}(d\omega).
\]
There is no independent hot-leg or vacuum cutoff. Since \(S_t=H_t-2\Delta t V\), only the bounded \(V\) contributes at unequal energies. Scalar shifts of \(V\), and hence of all levels, change neither \(\mu_t\) nor \(p_i\); choose \(M=\|V-cI\|\) after a scalar shift if convenient. Let \(R_b(t)=\sum_{k\ge1} k p_k(t)\), the original Gibbs expectation of ordered eigenvalue index. For every compact \(0<u<v\), with \(X=\max(u,v)\), the result is
\[
 \int_u^v \int_{(0,\infty)} \frac{\mu_t(d\omega)}{\omega}\,dt
 \le \frac{2\Delta X^2}{N}
  \left\{ M[R_b(u)+R_b(v)]+2b M^2\int_u^v R_b(t)\,dt\right\}.        \tag{1}
\]
The corresponding \(\int_u^v t^{-2}\int \mu_t/\omega\) satisfies the same right side **without** \(X^2\). In particular \(\int_u^v\mu_t((0,\Omega])dt\) is bounded by \(\Omega\) times (1), without a positive lower-frequency cutoff. In the original oriented Gibbs convention the bound on \((0,\Omega]\) costs the usual \(e^{B\Omega/2}\) on squared weight. No assertion about an exact-zero atom is needed.

## 2. Concave cumulative levels pay all positive transitions

The compact product rotor has finite heat trace at every positive period by Peter–Weyl; projection to Gauss and bounded perturbation preserve that property and compact resolvent via eigenvalue min–max. The self-adjoint analytic family has the common domain \(D(k)\). Define \(F_k(t)=\sum_{i=1}^k e_i(t)\), the infimum of the affine traces on rank-\(k\) orthonormal families with vectors in the form domain. This is the bottom-level form of [Ky Fan's variational principle, Theorem 1](https://doi.org/10.1073/pnas.35.11.652). Thus \(F_k\) is concave with \(|F_k'|\le kM\) a.e., and \(-dF_k'\) is a positive measure.

By [analytic eigenbranches for self-adjoint compact-resolvent families, Kato VII §3](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/kato1.pdf#page=415), on a local finite energy cluster choose differentiable physical branches. Away from isolated crossings of nonidentical branches,
\[
 -F_k''(t)=2\sum_{i\le k<j,\ e_j>e_i}
          \frac{|\langle j,V i\rangle|^2}{e_j-e_i}.                   \tag{2}
\]
Here the formula for each branch follows by differentiating its eigenvalue equation, projecting to the orthogonal complement of its entire current energy space and using its reduced resolvent. That resolvent is bounded for any one fixed eigenvalue of the finite-regulator compact operator. Within a persistently degenerate cluster the restricted \(V\) is the common derivative times the identity, by differentiating the equation within its projection; there is no division within it. Summing over the first \(k\) branches cancels all terms with two indices \(\le k\). This works even if a prefix splits a persistent eigenspace. A countable local cover of the finite-energy clusters makes the assertion a.e. simultaneously for the countably many prefixes; the curvature measure can also carry nonnegative atoms from crossings, which only help its upper accounting.

For every positive pair \(i<j\), the curvature sum \(\sum_k p_k(-F_k'')\) carries the original matrix element with coefficient \(2\sum_{i\le k<j}p_k\). This is \(\ge2p_i\ge2\sqrt{p_i p_j}\), paying the true two Gibbs legs. Positivity justifies Tonelli even before the finite bound is established. Restoring \(S_t\) and \(\omega=\Delta(e_j-e_i)\) gives
\[
 \int\mu_t(d\omega)/\omega
       \le (2\Delta t^2/N)\sum_k p_k(-F_k'').
\]
Compare this with differentiating the single ordinary Gibbs trace: that curvature weights a pair by the *difference* of occupations, which vanishes linearly near degeneracy and does not pay this inverse frequency. The ordered **prefix** is the additional operation here.

Each level is \(M\)-Lipschitz by min–max (after the scalar shift) and the original \(Z_b\) is correspondingly log-Lipschitz with constant \(bM\) by termwise inequalities. Thus \(p_k\) is locally absolutely continuous with \(|p_k'|\le2b M p_k\). Integrate by parts against the positive curvature measure on the open interval, using boundary one-sided slopes:
\[
 \int_{(u,v)}p_k(-dF_k')\le
 kM[p_k(u)+p_k(v)]+2b kM^2\int_u^v p_k(t)\,dt .
\]
The a.e. density on the left controls (2); a possible singular part is nonnegative. The sum is finite since
\[
 R_b(t)=Z_b^{-1}\sum_j\sum_{i\le j}e^{-b e_j}
       \le \frac12\left[1+\frac{Z_{b/2}(t)^2}{Z_b(t)}\right],
\]
uniformly finite on compact t intervals. This auxiliary partition ratio only bounds the **price** \(R_b\), not the spectrum, measure, normalizer or physical temperature used for (1).

There is an exact restricted improvement when fixed mutually orthogonal sectors reduce **both** \(k\) and \(V\). Then apply (2) within each sector, continuing to normalize by the full original \(Z_b\); sum over sectors, with \(R_b\) replaced by the mean of the within-sector rank. It is not permitted to replace sectors by noninvariant electric occupations or by a decomposition that ceases to reduce the coupled Hamiltonian.

## 3. What the averaged result establishes at one common parameter, and its limits

Equation (1) implies for almost every \(t>0\) a **finite** first inverse-Bohr moment and hence \(\mu_t((0,\Omega])=o(\Omega)\) as \(\Omega\downarrow0\): the normalized mass is bounded by the corresponding tail of the integrable positive inverse-frequency measure. By intersecting the full-measure sets for countably many finite tori, compact parameter intervals and positive rational \(b\), the assertion holds simultaneously for these regulators and rational \(b\) at almost every common \(t\). Extend to all \(b>0\) by factoring out the vacuum and using the pointwise decrease of \(e^{-b(e_i+e_j-2e_1)/2}\) for \(b\) increasing, with only the finite vacuum-normalized partition ratio. This is not a bound at every \(t\), is not a bound uniform in volume, and does not authorize a continuum parameter average or changing the chosen physical action.

Two falsifiers explain the precise boundary.

1. **A gapped vacuum does not raise the uniform linear power.** In a fixed three-state comparator take a vacuum of energy zero and an excited block \(E I+(t-t_*)\sigma_z+\delta\sigma_x\), with \(E>1\), bounded perturbation \(V=\sigma_z\) on the block, \(t_*>0\) fixed, and a short interval keeping a vacuum gap. Adding a scalar to \(V\) does not matter. Put \(\Delta=1\). At \(t=t_*\), the complete signed off-diagonal stress has amplitude \(2t_*\), even as its positive excitation difference \(2\delta\to0\) and its balanced finite-period probability stays positive. For \(|t-t_*|\le\delta/2\), the gap is \(\le\sqrt5\delta\) and \(|V_{+-}|=\delta/\sqrt{(t-t_*)^2+\delta^2}\) is bounded below. Thus the coupling-averaged weight in \((0,3\delta]\) is \(\ge c\delta\), ruling out a generic uniform \(\Omega^{1+\eta}\) estimate from bounded perturbation, covariance and concavity alone. This is a mathematical affine comparator, not a claim about the quantized Wilson kinetic operator. The earlier [actual compact crossing](2026-12-13-wilson-protected-crossing-soft-rest.md) remains a different inhomogeneous obstruction.
2. **The rank debit can already be extensive-exponential in a benign compact Wilson model.** Take \(L\) independent genuine Wilson squares, each in its exact Gauss law (class-character Hilbert space). At small fixed positive common \(t\) each has an isolated gapped vacuum by the free Casimir gap and bounded perturbation. For every fixed \(b>0\) let \(p_0\in(0,1)\) be a single-square Gibbs vacuum probability. The full product ensemble has each ordered eigenvector probability at most \(p_0^L\); even along degeneracies the count is by multiplicity. If \(K=\lfloor p_0^{-L}/2\rfloor\), probability of ranks \(\le K\) is at most \(1/2\), so \(R_b\ge K/2\). The partition-rank method without source-specific sector resolution therefore cannot be volume-uniform. This demonstrates a false required **upper budget**, not high physical stress in a product or a counterexample on the fully connected torus.

**Decision and checks.** This is an actual positive-frequency estimate without a lower threshold at fixed finite regulator and almost every coupling, by a standard variational/perturbative mechanism; no claim of mathematical priority for Ky Fan, Rellich or general curvature. It cannot close the normalized continuum \(s^{-5/2}\) target and does not improve it by relabeling \(s\). Any further version must price the curvature at **fixed** coupling by a local or source-weighted cost, not by the aggregate thermodynamic rank or another smooth average. Maxwell, logarithmically soft spectra, hidden states and actual singular near-degenerate transitions are not excluded. [Verification fixture](verify-wilson-coupling-averaged-first-bohr-2026-12-13.mjs) checks 26 prefix cancellations with persistent equal-level controls, 335 original two-leg payments, 20 partition-rank bounds, five actual affine comparator scales and nine exact product-rank instances. The proof, not those finite computations, establishes the compact infinite-dimensional finite-lattice result. Internal only.
