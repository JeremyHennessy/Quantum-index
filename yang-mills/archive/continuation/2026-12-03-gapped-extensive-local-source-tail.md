# A strictly positive gapped transfer with large global heat and small local source error

December 3, 2026. Thermodynamic control required by the updated Physical Infrared mandate. This is a genuinely interacting finite-range model with a strictly positive transfer and a uniform spectral gap. Its global Gibbs weight above every fixed absolute energy tends to one, but local signed reflected sources have a vacuum approximation uniform in volume. The exact reason is a local energy-difference cancellation, not smallness of the global heat ratio. This is a comparator, not a representation asserted for the Wilson Hamiltonian.

## Interacting gapped reference and failure of the global criterion

On any finite graph of maximal degree d put binary occupations n_i and
```
H(n)=m Σ_i n_i + J Σ_(ij edge) (n_i−n_j)^2 ,
m>dJ>0; μ=m−dJ.
```
The vacuum is the unique empty configuration; (H≥msum_i n_i) gives a volume-uniform gap ≥m. The interaction J is nonzero, the finite-temperature joint law is not a product. In the Hadamard basis (n_i=(1-X_i)/2), (e^{-aH}) is a common positive scalar times the product of commuting factors (e^{amX_i/2}) and (e^{aJ X_i X_j/2}). The single-site factors give strictly positive matrix entries for their product; the edge factors are entrywise nonnegative with positive diagonal. Thus this comparator has a real symmetric strictly positive transfer kernel as well as a positive operator.

For physical period P and V sites the normalized heat trace (empty energy zero) satisfies
```
(1+e^(−P(m+dJ)))^V ≤ Z(P) ≤ (1+e^(−Pm))^V .
```
Each edge penalty is at most (J(n_i+n_j)). Hence at fixed P the trace is exponentially extensive. For fixed absolute cutoff M, the number of configurations of energy ≤M is at most Σ_(j≤M/m) C(V,j), polynomial in V, so Gibbs weight above M tends to one. A global criterion that requires that weight to be small cannot detect this actual uniform gap. Sending P to infinity with V can make the heat trace usable, but an energy lower bound obtained merely by dividing a fixed trace criterion by P may then vanish.

## Exact local source cancellation, despite the global thermal mass

Take a bounded (B=B_S⊗I) on a fixed site set S and a reflected pair with short arc g and long arc h, g+h=P. Outside S the two configurations in each matrix element are identical, say η. Put
```
p_i(η) = H(i_S,η)−H(0_S,η).
```
Then the source weights in the occupation basis factor exactly as
```
e^(−P H(0_S,η)) e^(−g p_i(η)−h p_j(η)) |B_ij|² .
```
The possibly extensive common outside energy cancels from the transition difference, which is p_i(η)−p_j(η). Actual conditional deletion of one occupied site lowers energy by at least μ, hence (p_i(η)≥mu |i|) by repeated additions. The same one-site energy inequality gives (Pr_P(n_i=1)≤e^{-Pmu}) uniformly in the entire outside configuration.

Let (D=S∪partial S). Allow a nonnegative bounded Bohr test (0≤f≤1) multiplying the pair weight at its genuine difference; (f=1) means an unfiltered correlator. If the long-arc state is empty on S and the outside boundary is empty, the short forward source sum is exactly its vacuum counterpart, because all interactions touching S depend only on (partial S). The multiplier from these exterior configurations is precisely (Pr_P(n_D=0)). The remaining terms cost as follows.
- For j occupied on S, the sum of (e^{-h p_j(η)}) is at most ((1+e^{-hmu})^{|S|}-1), and (sum_i e^{-g p_i(η)}|B_{ij}|²≤|B|²). The remaining exterior partition restricted to S-empty is at most the true partition.
- For j empty on S and an occupied outside boundary, the bound is (|B|²|partial S|e^{-Pmu}), by the exact restricted Gibbs probability.
- Missing the good-probability factor costs at most (|B|²|D|e^{-Pmu}).

It follows that the difference between the true normalized periodic source value and its optional-filter vacuum forward value is bounded by
```
||B||² [ (1+e^(−hμ))^|S|−1 + (|D|+|∂S|) e^(−Pμ) ] .
```
All constants are independent of V for fixed support. To subtract the means in the unfiltered connected result, the exact local diagonal expectation differs from the vacuum mean by at most (2|B||S| e^{-Pmu}), adding at most (4|B|²|S| e^{-Pmu}) to the bound. For filters (0<|Delta|<mu) the short vacuum term is zero, so the same estimate bounds the actual small positive **local** Bohr weight; this does not use a projection on raw global energies where almost all the thermal states are high.

## Consequence for compact Wilson

The [balanced-cut heat and vacuum certificates](2026-12-03-balanced-wilson-cut-renyi.md) remain valid sufficient tests, but small global heat at fixed P cannot be a necessary gate for a physical gap. Nor can absolute Gibbs energy by itself be the obstruction to a fixed local source. This comparator removes common energy **only because** the exact Hamiltonian is diagonal in occupation and has a finite spatial interaction boundary. Neither property is assumed for the logarithm of the compact Wilson transfer. The Wilson task is an analogous **source-weighted** error estimate using actual cut paths, or control of the change of genuinely active neutral energies, retaining the full stress source normalization; subtracting an arbitrary reference energy from all high thermal rows is not a proof.

The result is a distinct gapped control alongside massless Maxwell, not an interacting upper on the Wilson covariance. The local thermal correction stays controlled here even though the global small-tail requirement fails. Internal review checked strict positivity, volume-extensive heat and the exact active/exterior split. [240 finite checks](verify-gapped-extensive-local-source.mjs) cover nonzero interactions, mean corrections and bounded filters.
