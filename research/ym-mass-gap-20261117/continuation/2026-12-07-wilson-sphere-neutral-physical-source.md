# Neutral transmission survives physical normalization on a closed compact Wilson sphere

December 7 UTC · Track A C/D1 · exact lower-dimensional interacting control, not a four-dimensional result. This tests whether small bare errors or local equilibration can by themselves make the ambient collective term negligible. They cannot, even for the undifferenced action of an actual compact Wilson measure.

## Exact connected response in the original law

On a connected oriented regular cellulation of the two-sphere with F faces and probability Haar on links, let each face have weight exp(β_p Re U_p), with Re the half-trace in the fundamental SU(2) representation. Additive factors exp(−β_p) implement the equivalent action H_p=1−Re U_p. No exterior data are fixed. Write d_n=n+1 and
```
a_n(β) = 2 I_(n+1)(β)/β,
r_n(β) = a_n(β)/a_0(β) .
```
Class integration gives the Fourier coefficient a_n under the convention exp(β Re g)=Σ_n d_n a_n χ_n(g). Indeed normalized SU(2) Weyl integration and sine orthogonality give χ_n-integral I_n−I_(n+2)=2(n+1)I_(n+1)/β. On each edge the two oriented representation factors are paired, imposing equal labels and one factor d_n⁻¹. The remaining vertex loops give one d_n per vertex, so the total dimension factor is d_n^(V−E+F)=d_n². Equivalently prune the dual tree by central convolution. Thus after dividing out one-face scalar factors the actual partition is
```
Z_red = Σ_(n≥0) d_n² ∏_p r_n(β_p).
```
Compare the standard surface character partition in [Lévy, §1.4](https://arxiv.org/pdf/1912.06246) and [Nguyen–Tanizaki–Ünsal](https://arxiv.org/abs/2104.01824). The present derivative uses literal Wilson factors, not a heat-kernel discretization assumed exact at nonzero mesh.

At the homogeneous point, independently differentiate in two distinct faces p,q, before setting the two couplings equal. One-face scalar factors have zero crossed derivative. Termwise differentiation holds locally since the Bessel series has factorial decay in n at each bounded positive β interval. The derivative of the original link partition equals Cov(H_p,H_q). Differentiating the label sum now proves
```
Cov(H_p,H_q) = Var_{w}(b_n),       b_n = ∂β log r_n(β),
w_n = d_n² r_n(β)^F / Z_red,       p≠q .
```
These are representation weights of the partition, not a claim of independence of the original links conditional on a hidden random label. In particular, two linear sources on disjoint face sets have covariance proportional to the product of their total weights. Exactly zero total weight removes this channel and says nothing about an uncentered local stencil. All separated positions share the same retained mode.

## Positive normalized fixed-area lower bound

Take β→∞ and F/β→T>0 on a refining family. For each fixed n, the standard Bessel expansion [DLMF 10.40.1](https://dlmf.nist.gov/10.40#E1) and recurrences give
```
r_n = 1 − λ_n/β + O_n(β⁻²),
β² b_n → λ_n,                  λ_n=n(n+2)/2 .
```
For the derivative one need not differentiate an asymptotic error: use b_n=I_(n+2)/I_(n+1)−I_2/I_1+n/β and the ratio expansion at each fixed order.

To justify the full normalization limit uniformly in labels, put t_k=I_(k+1)/I_k for k≥1. It is the tilted mean of x under density proportional to exp(βx)(1−x²)^(k−1/2) on [−1,1], hence t'_k=Var(x)>0. The Bessel differential equation gives t'_k=1−t_k²−(2k+1)t_k/β, so t_k≤exp[−asinh((k+1/2)/β)]. Thus r_n=∏_(k=1)^n t_k and r_n^F≤exp(−c_T n) for sufficiently large β, since F asinh(1/β)≥c_T>0. Dominated convergence yields Z_red→Z_T=Σ_(n≥0)d_n² exp(−Tλ_n), without assuming a uniform expansion at n growing with β.

The local source for the inverse-coupling face area τ_p=1/β_p is the derivative of the face log weight with respect to τ_p, namely β_p² H_p in the action convention. Centering it changes no cross covariance. Taking only labels 0 and 1 in the positive pair expansion of its covariance gives
```
liminf Cov(β²H_p,β²H_q)
   ≥ (3/2)² (1/Z_T)(4 exp(−3T/2)/Z_T)
   = 9 exp(−3T/2)/Z_T² > 0 .
```
The estimate holds for every distinct pair, including those at a prescribed nonzero distance on the fixed area sphere. It does not assert the full variance limit: the size-dependent derivative tail is deliberately not taken through the limit. There is also no uniform positive lower bound as T→∞. The source is defined by a true area parameter of these Wilson factors, not a four-dimensional renormalized stress tensor.

## Decision and checks

This is an actual interacting falsifier of the inference from independent local fluctuations or small absolute plaquette errors to small ambient normalized covariance. The global neutral channel is exactly rank one across disjoint face sets and survives mesh refinement at fixed area. A massless comparator is not needed to prove a lower-dimensional obstruction; neither a lower-dimensional interacting control nor the earlier Maxwell falsifier constitutes a result for the native four-dimensional stress trace. The next meaningful test is to isolate and charge a source-weighted global neutral mode in the actual four-dimensional exterior law with its coupled magnetic transitions, not to tune an arbitrary zero-sum local contrast.

The companion script executed 5,672 depth-stability, ratio, positive-pair variance and signed-rank checks. Bessel fixtures are numerical, not certificates; the proof uses orthogonality, a positive label-pair decomposition and a uniform normalization bound. Representative fixed-area limiting **lower bounds** at T=1 and 2 are 0.47031259 and 0.31004562. No novelty, production, or phase activation claim.
