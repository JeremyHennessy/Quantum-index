# A memory test for marginalizing the replica boundary

30 November 2026. A follow-up to [the absolute corridor spectator failure](ABSOLUTE-REPLICA-CORRIDOR-SPECTATOR-TEST-20261130.md). Before attempting a Markov estimate on a spatially reduced boundary, one must quantify excursions into the variables that were integrated out. This is a one-cut, stationary finite-box diagnostic for the gauge-invariant Wilson transfer (the same regime as [the thermal diagonal test](TRACE-BOUNDARY-THERMAL-DIAGONAL-TEST-20261130.md)); it does not replace the required finite periodic ordered-limit geometry.

## Exact return from eliminated boundary variables

In the vacuum Hilbert space with its invariant probability, fix a positive physical width w=m a (positive integer m at a cutoff). Let T be the vacuum-normalized Markov transfer through that width. Keep a prescribed gauge-invariant boundary subalgebra, for example all gauge-invariant functions of the links in a given spatial region, and let E be orthogonal conditional expectation onto it. Write Q=1−E, S=ETE, C=QTQ, B=QTE; let f=Ef be the centered retained part of a source. For the genuine stress trace one must first identify its exact diffused boundary source and estimate the omitted part Qf_full separately. Merely starting with Ef_full does not prove that estimate.

The fitted one-block kernel is S. Propagating it twice omits the positive return
```
ET²E−S² = B*B,
<f,T² f>−||S f||² = ||B f||².
```
Thus a genuine source-weighted memory test at the declared width is computable as a separated two-block correlation minus the squared one-block response. This subtraction uses the true invariant conditional law, not the unweighted replica cross ratio. In particular exact removal on the whole retained algebra means B=0 by this identity; then E commutes with self-adjoint T and the Markov closure is exact. Removing independent spectators when the source lives in the retained factor satisfies that condition.

There is an exact recursion for longer blocks. Starting at f, set u_j=ET^j f. Iterating the Q part of the block dynamics gives
```
u_(j+1) = Su_j + Σ_(k=0)^(j−1) B* C^(j−1−k) B u_k .
```
No signs or interactions in the eliminated sector have been discarded. T is positive as an operator in this Wilson representation, so C is positive and each memory kernel B* C^r B is positive as a quadratic form. The full series still has arbitrary source matrix elements and does not automatically yield a decay bound. For z∈[0,1) the compressed generating function is exactly
```
E(1−zT)^−1 E = [(1−zS)−z² B*(1−zC)^−1 B]^−1
```
on the retained space. This follows by solving the two component equations, not by replacing the original marginal with the fitted one-block chain. The two-block diagnostic detects Bf for this f but not B acting on the later u_j or a long-lived return through C.

## Exact periodic-to-stationary countercheck with an arbitrarily small memory defect

Take independent fair spins x,y whose reversible transitions have nonvacuum eigenvalues 0<λ_f<λ_s<1 (fast and slow respectively). At each slice independently use a hidden selector of probability π to report y, or report x with probability 1−π. The only retained feature is the reported ±1 spin F. The full process is Markov, positive as an operator, and has the specified independent-product stationary law. For distinct slices in the stationary chain its actual correlation is
```
C_F(j) = (1−π)² λ_f^j + π² λ_s^j,  j≥1,
C_F(0)=1.
```
The symmetric observed one-block fitted kernel S has nontrivial eigenvalue κ=(1−π)²λ_f+π²λ_s. Its predicted correlation is κ^j. The two-block memory discrepancy (1−π)²λ_f²+π²λ_s²−κ² is positive and O(π), uniformly in λ_s in [λ_f,1]. But for every π>0 the rate of the true correlation is governed by λ_s, which can be arbitrarily close to one, while κ stays near λ_f. No implication from arbitrarily small finite-time memory to the same long-time rate follows. If the independent spins are instead put on the actual N-step periodic ring, each λ^j factor for j>0 becomes (λ^j+λ^(N−j))/(1+λ^N), giving a separate explicit finite-period formula, before taking any stationary limit.

For λ_f=1/2, λ_s=99/100, π=1/1000, exact formulas give κ=0.49900149 and the two-block discrepancy about 0.0004987430778. For j=60, the true correlation is about 5.47×10^−7 and the fitted one about 7.69×10^−19. This is a hidden-mode control, not evidence of another Wilson phase or of a slow stress-trace mode.

**Practical filter:** before replacing actual reduced spatial-cut data by a chain of fitted slab kernels, bound both the omitted source part and *time-distributed* returns into the retained source orbit (or keep the exact signed full trace). A two-block check alone can falsify closure but cannot certify a physical rate. No convergence or mass gap for the interacting system is claimed.
