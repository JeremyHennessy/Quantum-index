# Closed spin paths give an actual fixed-cut Wilson Gibbs tail at every common energy

December 21 UTC · Track A C/D1 · Original isotropic compact SU(2) time step, finite periodic regulator. This pays the thermal **occupation and source-cut debit** for a fixed link patch without labeling cutoffs by absolute common energy. It does not bound the retained physical neutral source.

## Original interacting transfer and localized expansion

Use the [native transfer and Gauss normalization](manuscript-partial-color/MANUSCRIPT.md#2-compact-wilson-soft-proper-subset-deletion), and the [standard one-link Clebsch–Gordan matrix elements](https://scoap3-prod-backend.s3.cern.ch/media/files/84451/10.1103/PhysRevD.109.074501.pdf#page=8), Eq. (58). Work at β>0 with nondegenerate plaquettes and probability Haar. Let S be a fixed nonempty patch of links. Normalize each temporal link coefficient by the trivial one, giving r_j=I_(j+1)(β)/I_1(β), 0<r_j≤1. Let Q_m be the maximum label ≥m among links of S; Q_0=1. Write A=C^(1/2) M² C^(1/2) on the physical space. Raw A or A divided by its actual top eigenvalue give the same Gibbs weights: no reset of the clock or transfer. Temporarily split M² into M_ext² e^V, dropping an irrelevant scalar from all touching spatial faces, V=βΣ_touch Re U_p, J=β times their count. Exterior faces retain their actual interactions. Put R=C^(1/2) M_ext and A0=RR*. Both R and R* preserve **every separate** S link-label block and the Gauss space. Their kernels vanish as linear maps and their ranges are dense, so write R=A0^(1/2)U with U unitary on the physical space and preserving all these blocks. Hence
```
A = A0^(1/2) exp(W) A0^(1/2),   W=UVU*,  ||W||≤J.
```
Multiplication by a fundamental plaquette changes each touched link by ±1 in highest weight, since every link occurs once; untouched links are unchanged. Thus W changes the maximum label in S by at most one. No sign is assumed for any matrix element of W.

For integer original period N≥1, expand each of the N exponentials in Tr Q_n A^N. In a term with total k insertions the trace path starts and ends with maximum label at least n. After i insertions its label is at least n−min(i,k−i), or the term vanishes. This can be proved without summing absolute spin paths: insert 1=Q_m+(1−Q_m) at each position with m=max(0,n−floor(k/2)); a low insertion is unreachable by at least one of the two routes back to Q_n. A0 commutes with Q_m. All A0 factors may therefore be restricted to Q_m. Schatten Hölder with exponents allocating the original fractional powers of A0 then bounds the absolute trace term by J^k Tr(Q_m A0^N), including the original Q_n as a contraction. All coefficients at fixed k sum to N^k/k!. Absolute trace summability already follows with Q_0 and exp(NJ). Since A≥e^(−J) A0, positive compact min–max gives Tr A^N≥e^(−NJ) Tr A0^N; no operator monotonicity of powers is assumed.

## Exact gauge-normalized exterior estimate

On the full link product A0=C_S⊗A_ext. The Gauss-averaged trace is the integral over site gauges of the product of the two twisted traces. Twisted exterior trace is nonnegative: A_ext has the same twisted integer traces as the usual exterior spatial sandwich M_ext C_ext M_ext (cyclicity; transfer factors commute with the exterior gauge representation), and that sandwich has nonnegative kernel. Its gauge integral is the exterior physical partition Z_ext, with all actual exterior faces. The cut local rotor twisted trace has absolute value at most the trace of its positive cut density Q_m C_S^N, since gauge rotations are unitary and preserve Q_m. The full denominator Tr_phys A0^N is at least Z_ext by keeping just the constant local link functions. Therefore
```
T_m := Tr_phys(Q_m A0^N)/Tr_phys A0^N
 ≤ min(1, Tr_links(S) Q_m C_S^N).
```
The unprojected link trace on the right is bounded for m≥0 by
```
|S| [Σ_(j≥0)(j+1)² r_j^N]^(|S|−1) Σ_(j≥m)(j+1)² r_j^N.
```
In particular no ratio of charged or shortened extensive heat traces enters.

With ρ=A^N/Tr A^N the **actual thermal occupation bound** is
```
p_n = Tr ρ Q_n ≤ e^(NJ) Σ_(k≥0) (NJ)^k/k! · T_max(0,n−floor(k/2)).
```
Use the ordinary [Bessel series](https://dlmf.nist.gov/10.25#E2): coefficientwise comparison with I_1 gives r_j≤(β/2)^j/(j+1)!, since (s+1)!/(s+j+1)!≤1/(j+1)!. For fixed β,N,|S| this implies log T_m≤−N m log m+O(m+1), with T_0≤1 and the standard 0 log 0 convention. For N≥2 and k<2n, k+2m≥2n, and convexity gives k log k+2m log m≥(k+2m)log((k+2m)/3). The 2n terms and the k≥2n factorial remainder give
```
 log p_n ≤ −2n log n + O_(β,N,S)(n+1),   N≥2.
```
The constants are independent of exterior volume and hot common energies, not uniform in β,N or refinement. The two-way closed path is necessary for the coefficient 2; a one-way estimate only gives a weaker factorial exponent.

## Transfer the debit for the unchanged original mark, not the original signal

Use original physical eigenenergies E_i=−log(λ_i/Λ)/a_t and original weights w_i=λ_i^N/Tr A^N; thus w_j/w_i=exp[B(E_i−E_j)] with B=N a_t. For a bounded signed original operator insertion O, set F_η(O)²=Σ_(0<E_i−E_j≤η) w_j|O_ij|², optionally multiplied inside by any filter 0≤f≤1 including the dissipative factor. Use the same filter and labels for O and P O P, P=1−Q_n. For O−POP=Q_n O+P O Q_n, the second term is paid by its unrestricted initial weighted Hilbert–Schmidt norm. For the first term take the adjoint, exchange input and output weights by ≤exp(Bη), and pay the unrestricted norm of O*Q_n ρ^(1/2). Thus
```
 |F_η(O)−F_η(POP)| ≤ (1+exp(Bη/2)) ||O|| sqrt(p_n).
```
Projection is on the **same** Hilbert space and labels, before the spectral test; neither the spectrum nor partition is compressed. No summation over separate high common energies is omitted. For dyadic η=2^−j and fixed regulator, n=ceil(c j/log(j+2)) with c>(5/2)log2 (enlarge finitely many low shells) pays this error in the weighted inverse-fifth square norm. Bounded single-patch insertions have a volume-independent bound. A raw extensive source may bring an explicit extensive ||O|| and conditioning an insertion across a true full Wilson time window requires its own operator comparison; neither issue is hidden here.

The [fixture](verify-wilson-closed-thermal-spin-path-2026-12-21.mjs) passed 17,471 checks on exact integer two-link closed paths and positive-window matrix comparisons with noncommuting Q, including saturation of the combinatorial depth. It does not simulate the original transfer or replace the gauge/trace proof. This is distinct from [previous anchor-dependent dressed transport](2026-12-21-wilson-all-common-energy-dressed-debit.md): the cutoff in this direct Gibbs bound is independent of the common energy and there is no clock lift, but it does not preserve a reduced spectrum or bound the surviving jointly retained trace.

No coarse-grained gap, vacuum gap, long-distance covariance, or continuum estimate follows. Maxwell criticality, hidden low-energy neutral states, exterior-mean covariance and the full source normalization remain active controls. The required next step is the low-frequency weight of the **unmodified retained neutral contribution**, not raising the local cutoff or improving the factorial prefactor.
