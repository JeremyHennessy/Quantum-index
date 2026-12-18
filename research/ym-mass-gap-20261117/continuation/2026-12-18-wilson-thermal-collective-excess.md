# A two-ended Wilson rare-field bound with all common thermal energies included

December 18, 2026 UTC · Track A A3/D1 · compact periodic SU(2) Hamiltonian, ordered time refinement, fixed spatial lattice units. The usual weak-physical source limit and ordinary-field covariance are unpaid.

**Result.** The actual [collective-excess operator bound](2026-12-18-wilson-collective-excess-low-band.md) extends beyond its original two fixed energy bands to an original-Gibbs estimate on a *macroscopic count* of excessive patches: for a union event that at least \(m\) of \(M_*\le C V\) compatible patches are bad, the forward source weight in a bounded positive Bohr band is exponentially small in \(\kappa m\) at fixed period once \(\kappa m\) dominates the thermodynamic entropy cost displayed below. This retains **all** common energies; the hot portion is bounded rather than removed. It neither pays a single shrinking patch at large volume nor rules out neutral transport in the good region.

## 1. From compatible patches to the full exceptional count

Use the exact \(H=K+\kappa W\), \(K=-a\Delta,\ a=(2\kappa)^{-1}\), \(L=H-E_0\), and Gauss-invariant spectral projector \(P_E=1_{[0,E]}(L)\). Take the same size-bounded disjoint active link sets, no plaquette meeting two active sets, and the same positive excess cutoff \(\tau\) as in the earlier estimate. No restrictions on overlapping inactive data are added. For each \(m\)-subset \(S\) of the \(M_*\) patches, let \(Q_S\) be the multiplication projector that every patch in \(S\) exceeds the cutoff. The earlier actual two-ended proof gives
\[
 \|Q_SP_E\|\le\min(1,e^{E-c\kappa m})
\]
with \(c>0\) fixed by the patch size and cutoff, for \(\kappa\) large enough independently of \(m,V\). Let \(Q\) be the multiplication projector for **at least \(m\)** excessive patches. The indicators are ordinary commuting field multipliers here, not partial-color operators. Since \(Q\le\sum_{|S|=m}Q_S\), positive form comparison and \(Q^2=Q\) give
\[
 \|QP_E\|\le\min(1,e^{E-r}),\qquad
 r=c\kappa m-\tfrac12\log\binom{M_*}{m}.
\]
For \(r>0\), a bounded gauge-invariant multiplication source \(F\) commuting with \(Q\) obeys
\[
 \|P_{E'}FQP_E\|\le\|F\|\min(1,e^{E-r})\min(1,e^{E'-r}).
\]
This is a true two-ended bound on all states in the two physical bands, not a product on thermal paths. Keep the literal normalization: for \(F=2\kappa Z_\ell V^{-1/2}\sum_p W_p\) with fixed or varying calibration \(Z_\ell\), its operator norm is bounded by \(C\kappa |Z_\ell|\sqrt V\). Subtracting a specified mean changes only the constant in that norm; applying \(Q\) to the centered or uncentered multiplicative packet must be done as defined, not interchanged silently.

## 2. A free heat-tail estimate used only for the hot debit

For the full interacting model, \(0\le E_0\le C V\) uniformly in \(\kappa\ge1\) in these lattice units. The upper bound follows by a product trial wavefunction supported on link balls of radius \(c_1/\sqrt\kappa\) about the identity, with smooth rescaled compact bump and unit \(L^2\) norm per link. Each link's squared gradient norm is \(O(\kappa)\), paid by \(a=1/(2\kappa)\), and a product of four such links or inverses has plaquette defect \(O(\kappa^{-1})\) pointwise on the support, paid by \(\kappa\). The trial is for the full tensor Hilbert space; the unique strictly positive compact Schrödinger ground state is gauge invariant, because the full ground projection is simple and gauge transformations preserve positivity and norm. Thus this indeed bounds the physical energy. This step does not assert uniform weak-field closeness of the real Gibbs state.

In the physical space \(H\ge K\). Compact Peter–Weyl gives one-link eigenvalue \(a n(n+2)\) with multiplicity \((n+1)^2\) in the unit round-sphere normalization. Dropping the gauge restriction for this heat upper bound and summing the Gaussian series gives
\[
 Z_L(\mathcal B/2)\le e^{C\mathcal B V}\,[C(1+(\kappa/\mathcal B)^{3/2})]^{3V},
 \qquad \log Z_L(\mathcal B/2)\le C_0V[\mathcal B+1+\log(1+\kappa/\mathcal B)].
\]
Indeed \(\sum_{n\ge1}(n+1)^2e^{-u n(n+2)}\le C(1+u^{-3/2})\) by integral comparison. This uses standard [compact SU(2) spectral theory](https://arxiv.org/abs/hep-lat/9608101), the same normalization as the previous collective-excess theorem, and the full unconstrained tensor heat trace **only as an upper bound**, not as a substitute for the Gibbs law in a spectral weight. Normalizing always in the original Gauss Gibbs state \(\rho_{\mathcal B}\), use \(Z_L(\mathcal B)\ge1\) to obtain
\[
 \operatorname{Tr}(\rho_{\mathcal B}1_{(r/2,\infty)}(L))
 \le e^{-\mathcal B r/4+C_0 V[\mathcal B+1+\log(1+\kappa/\mathcal B)]}.
\]
This is suppression above an **extensive or mesoextensive cutoff**, not a claim that the total excited partition function is small.

## 3. Separate both endpoints at the exact original period

For any \(I\subset(0,r/4]\) define the actual forward Gibbs transition measure of the exceptional component \(FQ\): sum the original \(\rho_{\mathcal B}\) diagonal weights of initial states times all \(|(FQ)_{ji}|^2\) for \(E_j-E_i\in I\). If \(E_i\le r/2\) then the actual final energy lies below \(3r/4\), and \(\sum_{j:\,\omega\in I}|(FQ)_{ji}|^2\le\|P_{3r/4}FQP_{r/2}\|^2\le\|F\|^2e^{-3r/2}\). The thermal initial weights of this whole group sum to at most one. For all \(E_i>r/2\), simply bound the per-initial sum by \(\|F\|^2\) and retain the original thermal tail. Consequently
\[
 \nu_{FQ,\mathcal B}(I)\le \|F\|^2
 \left[e^{-3r/2}+\min\{1,e^{-\mathcal B r/4+C_0 V[\mathcal B+1+\log(1+\kappa/\mathcal B)]}\}\right].
\]
There is no count of states per energy band or uncontrolled sum over pairs. For commutator weights the same estimate gains at most the explicit factor \(\min(1,\mathcal B\sup I)\) by detailed balance; this was derived from forward, not by dividing an insufficient commutator bound.

For example if \(\mathcal B\ge1\) and \(m\ge C_1 (V/\kappa)[1+\log(1+\kappa/\mathcal B)/\mathcal B]\), then for \(\kappa\) large and \(C_1\) chosen from the constants, \(r\ge c\kappa m/2\) (use \(\binom{M_*}{m}\le(e M_*/m)^m\)) and \(\mathcal B r/8\ge C_0 V[\mathcal B+1+\log(1+\kappa/\mathcal B)]\). Thus a fraction of order \(\log\kappa/\kappa\) at a fixed original period already suffices in this bound. This admissible density can shrink as the coupling increases but the proof **does not** replace the sparse cutoff \(m=O(1)\) by a useful thermodynamic estimate. The \(\|F\|^2\) cost remains explicit. For each \(I\), the error in the square-root forward weight comparing \(F\) and \(F(1-Q)\) is at most \(\sqrt{\nu_{FQ,\mathcal B}(I)}\) by the common spectral seminorm; nothing has been assumed about conditional mixtures, coherent-minimizer fields or signals traveling entirely outside \(Q\).

## 4. Mechanism audit

This genuinely bounds the actual Wilson rare-field debit despite integrating all common thermal energies, but only for the declared extensive-count event. It does not require a vacuum gap or a small global heat trace. It is compatible with the gapped extensive and [gapped rest interband](2026-12-18-gapped-rest-forward-commutator-threshold.md) counterexamples, which concern ordinary surviving transitions. It is also compatible with massless Maxwell, logarithmic-soft and hidden-state controls, since none is eliminated by counting large excesses. There is no gain in \(I\)'s size at fixed \(\kappa,V\) for the forward bound, so do not sum it against inverse fifth uniformly in arbitrarily deep dyadic bins. Any use of thermodynamic vanishing at fixed frequency requires just that order of limits and the actual physical clock and source calibration. The next central obstacle is the ordinary-field connected covariance, including the correlated exterior means, or a source-selective small-count estimate that replaces the extensive heat debit.
