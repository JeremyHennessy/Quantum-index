# Actual Wilson rest stress: virtual-process suppression on every weak-magnetic kinetic cluster

December 13, 2026 UTC · exact research base 929db6f2c9d6e9ef2aabe26f78430224fc25bbd8 · Track A C/D1 · ordered time-continuum, fixed spatial graph.

**Result.** Use the complete signed rest cell \(K-gU\) of the original compact gauge-invariant Wilson Hamiltonian \(H_g=K+gU\). If the *total* magnetic perturbation is small compared with the electric Casimir spacing, every true physical transition with positive difference below half that spacing stays in a single kinetic cluster. For this source the entire original-period low-band thermal weight is fourth order in the perturbation amplitude, not the naive second order, uniformly over **all common electric energies, multiplicities and temperatures** at the stated global-smallness condition. The amplitude is controlled by an explicit virtual intercluster operator. Inside a kinetic cluster whose compressed first-order magnetic interaction is scalar the corresponding weight is sixth order. This is a quantitative source bound in a genuine interacting regime. The smallness condition is not uniform in the required continuum and volume limit.

## 1. Scope and full thermal weight

On a fixed finite nonaliasing spatial lattice or chosen compact Wilson graph let \(K=-(2\kappa)^{-1}\sum_e\Delta_e\), \(U=\sum_{p}(1-\operatorname{Re}{\rm tr}_{2}U_p)\) with normalized fundamental trace, and \(g>0\). Keep the full Gauss-invariant Hilbert space. Metric convention is \(-\Delta=j(j+2)\) on highest weight j; \(K\)'s physical eigenvalues lie in the \(\Delta=1/(2\kappa)\) grid. Multiplicities are finite but unrestricted. The potential is invariant and bounded with \(M=\|U\|\le2\#\{\text{spatial faces}\}\). Assume \(gM\le\Delta/8\). K is self-adjoint on the compact elliptic domain restricted to the physical subspace; the bounded potential preserves its domain. The positive heat partition \(Z_B=\operatorname{Tr}_{\rm G} e^{-BH_g}\) is finite for every \(B>0\), by the compact product heat trace and bounded perturbation.

As in the [previous rest-source analysis](2026-12-13-wilson-rest-stress-current-debit.md), the complete ordered Hamiltonian rest source is \(S_g=K-gU=2K-H_g\), up to its specified common source multiplier. For exact eigenpairs \(H_g\psi_n=E_n\psi_n\), define the positive oriented weight of this cell
\[
 \mu_{B,g}(J)=Z_B^{-1}\sum_n e^{-BE_n}
   \sum_{\{m:\ E_m-E_n\in J\}}|\langle\psi_m,S_g\psi_n\rangle|^2
\]
for \(J\subset(0,\Delta/2)\). The split excludes all exactly equal-energy blocks, without interpreting these blocks as positive-frequency signal. Multiplicity bases do not affect the sums. An additional common source multiplier must be squared on the right of all bounds below. The weight uses the original Gibbs law of \(H_g\), the same period and the lower-energy endpoint; the balanced midpoint only decreases these positive-window weights. No heat-trace smallness or high-energy cutoff is invoked.

## 2. An exact in-cluster kinetic debit

For a kinetic eigenvalue \(\lambda\), \(P=P_\lambda(K)\), \(Q=1-P\), set \(P_g\) to the actual spectral subspace of \(H_g\) in \([\lambda-gM,\lambda+gM]\). Bounded perturbation and the separation imply that these clusters cover the spectrum, with between-cluster distances at least \(\Delta-2gM>\Delta/2\). On \(P_g\) the exact estimate \(\|(K-\lambda)P_g\|\le2gM\) follows by writing \(K=H_g-gU\). On Q the inverse of \(K-\lambda\) has norm at most \(1/\Delta\); so \(\|Q P_g\|\le 2gM/\Delta\), with no eigenvector derivative or gap *inside* the cluster. Since \(K-\lambda\) kills P,
\[
 \|P_g(K-\lambda)P_g\|
 \le \|P_gQ\|\|(K-\lambda)P_g\|\le4g^2M^2/\Delta .
\]
For each input eigenvector, on unequal energies the source is \(2K\), and subtracting \(2\lambda I\) does not change its selected amplitudes. The sum of squares over any subset of in-cluster output vectors is at most \(64g^4M^4/\Delta^2\). Summing **all** actual input Gibbs weights therefore gives
\[
                        \mu_{B,g}(J)\le64g^4M^4/\Delta^2.
\]
The proof does not obtain a bound by comparing positive traces at a different coupling or deleting resonant energy pairs. First-order magnetic splitting does not produce first-order rest-source transitions inside a cluster: the piece that diagonalizes the splitting is absent from the unequal-energy readout. A source chosen independently of \(K-gU\), or a nonzero-momentum cell with no exact \(2K-H_g\) identity, does not receive this improvement automatically.

## 3. Explicit virtual operator and scalar-first-splitting improvement

Let \(R=Q(K-\lambda)^{-1}Q\). Map \(P\mathcal H\) isometrically onto \(P_g\mathcal H\) by the polar subspace identification \(\Omega=P_g P(PP_gP)^{-1/2}\), with inverse on \(P\mathcal H\). The circle \(|z-\lambda|=\Delta/2\) and resolvent series give
\[
 \Omega=P-g RUP+O((gM/\Delta)^2),\qquad
 \Omega^*U\Omega=PUP-2g\,PURUP+O(g^2M^3/\Delta^2)
\]
in bounded operator norms, uniform across \(\lambda\). The linear correction in \(PP_gP\) vanishes. For the unbounded K do **not** insert the first series into \(K\) with an uncontrolled remainder. Instead set \(H_{\rm eff}=\Omega^*H_g\Omega\) and use the exact equation
\[
 (K-\lambda)Q\Omega=Q\Omega(H_{\rm eff}-\lambda)-g QU\Omega
                  =-g QUP+O(g^2M^2/\Delta).
\]
Here \(\|H_{\rm eff}-\lambda\|\le gM\) is the actual spectral cluster width. Multiplying by \((Q\Omega)^*\) gives the bounded in-cluster kinetic matrix
\[
 Z_\lambda=\Omega^*(K-\lambda)\Omega=g^2W_\lambda+O(g^3M^3/\Delta^2),
 \qquad W_\lambda=PURUP .
\]
The exact effective Hamiltonian is \(\lambda P+gPUP-g^2W_\lambda+O(g^3M^3/\Delta^2)\). In the *exact* physical basis of this cluster, the unequal-energy rest-cell amplitude is consequently given by \(2g^2W_\lambda\) plus the stated bounded remainder. The signed values of the resolvent (above/below the shell) remain; no entrywise positive magnetic approximation occurs.

If \(PUP=u_\lambda P\), the relation gives \(Z_\lambda+H_{\rm eff}-(\lambda+gu_\lambda)P=O(g^3M^3/\Delta^2)\). The two new subtractions are diagonal in the exact physical energy basis and do not contribute. Thus the contribution from these clusters to the same original-period weight is at most \(C g^6 M^6/\Delta^4\), times their actual total Gibbs input probability if desired. This argument needs no bound on individual denominators within the split cluster. It does not sum an inverse power of those differences. Exact degeneracy is handled separately even here.

## 4. True shared-edge test and limitations

On the [actual shared-edge Wilson two-square graph](2026-12-13-wilson-shared-edge-relative-propagation.md), collapse each exclusive three-link chain by Gauss invariance at its two interior vertices. The physical spin networks have admissible highest weights \((j,k,\ell)\) on the two chains and the common link, triangle/parity at both endpoints. The kinetic shell is
\((3j(j+2)+3k(k+2)+\ell(\ell+2))/(2\kappa)\).
The magnetic factors are the two actual fundamental plaquette characters with coefficient \(-1/2\) plus the constant. Their fusion changes the respective exclusive and common labels by one and leaves the other exclusive label fixed. In the shell of numerator 12 the only configurations are \((1,0,1)\) and \((0,1,1)\); accordingly \(PUP=2P\), and this is an actual qualifying cubic-amplitude cluster (not a claim of nonzero sixth-order weight). Other shells are not all scalar: at numerator 96 the configurations \((0,4,4)\) and \((1,4,3)\) have identical kinetic energy. Multiplying the pure second plaquette character \(\chi_4\) by the first fundamental character has its actual shared label \(\ell=3\) projection of squared norm \(4/(2\cdot5)=2/5\) by the referenced independent Haar fusion calculation. Hence \(|\langle 1,4,3|U|0,4,4\rangle|=1/\sqrt{10}\) in that original shell. Even this genuinely interacting first-order resonance is covered by the fourth-order **rest-source** upper. It cannot be erased by assuming all first-order magnetic blocks scalar.

The [fixture](verify-wilson-rest-kinetic-cluster-selection.mjs) checks the literal kinetic/fusion selection and 72 directed same-shell resonances in the parameter grid; independently diagonalizes 120 finite matrices for whole-band quartic bounds and 480 original Gibbs comparisons, including 60 scalar-block amplitude tests. A generic four-level control gives the predicted nonzero quadratic amplitude, so a universal cubic improvement is not a consequence of the block arguments. It is not an actual interacting lattice lower bound. Classical canonical gauge Hamiltonian and direct-rotation calculations are attributed to [Kogut and Susskind](https://journals.aps.org/prd/abstract/10.1103/PhysRevD.11.395) and [Bravyi, DiVincenzo and Loss §§2–3](https://arxiv.org/pdf/1105.0675). The physical original-period and all-cluster estimate here is the specified application, not a novel general perturbation method.

The condition \(gM\le\Delta/8\) consumes the total volume-sized magnetic norm; it is not the native logarithmic-coupling interacting continuum regime. The exact ordered Hamiltonian rest cell is not the complete independently normalized four-dimensional trace at nonzero momentum. A finite shell can carry arbitrarily small nonzero differences; the quartic total weight, even if small, does not pay an inverse moment below unknown splitting scales. This argument does not rule out the gapless Maxwell/log-soft controls, coherent curvature, rare relative amplification, hot near-null lines, or surviving hidden neutral states. Actual fixed-distance late covariance, the inverse-5/2 moment, physical null exclusion and a common mass gap remain open. The decisive question is whether an analogous **source-local** virtual cost can be justified at true interacting coupling without an extensive operator norm or an artificial kinetic energy label cutoff.
