# Gap-independent electric tails for the full low-energy Wilson band

December 18 UTC · Track A, continuous Hamiltonian time on a finite periodic cubic spatial lattice (all lengths at least three). Actual compact SU(2) Hamiltonian H=T+κΣ_p h_p, T=−aΣ_e Δ_e, h_p=1−Re Tr(U_p)/2, a>0, κ≥0. The link degree n=2j has kinetic energy a n(n+2). This result improves the electric-cut error, not the physical low-energy spectral weight.

## A local energy reference, with no vacuum gap

Fix a link e and let q be the number of incident plaquettes (four). Delete its kinetic term and only these plaquettes. The remaining H_out acts on the other link coordinates; write E_out for its **ambient** bottom, before Gauss restriction. Its strictly positive ground function is gauge invariant by uniqueness and gauge equivariance (compact connected product, elliptic heat kernel and bounded potential). Extend it by the constant e mode; this is a physical trial state for H. Alternatively the bottom of H on the ambient product equals its physical bottom E by the same uniqueness argument. No lower bound on either spectral gap enters. Haar averaging on e makes each incident loop trace zero, since e occurs once. Thus
```
E_out ≤ E ≤ E_out+qκ.
```
The first inequality is the ambient variational lower bound using h_p≥0. A bottom restricted to only the exterior Gauss-neutral subspace cannot be used for the lower bound without justifying the charged fibers; the ambient reference avoids that issue.

Let R=1_[0,B](H−E) on physical states, B≥0, and Q_k=1_{n_e≥k}. These electric projections commute with gauge actions and preserve the kinetic domain. Compressing H to Q_k yields a self-adjoint A_k there (commuting kinetic part plus bounded compressed potential), with A_k≥E_out+a k(k+2). D=H restricted to Ran R is bounded self-adjoint, D≤E+B. Define X_k=Q_k restricted to Ran R. The domain identity
```
A_k X_k − X_k D = −Q_k H(1−Q_k)|Ran R
```
has bounded right side. Only the incident trace multipliers connect the two sides, and fundamental Clebsch–Gordan selection forces input degree k−1. Consequently its norm is at most qκ∥X_(k−1)∥. When d_k=a k(k+2)−qκ−B>0, integrate the derivative of exp(−tA_k) X_k exp(tD) to get
```
∥Q_k R∥ ≤ (qκ/d_k)∥Q_(k−1) R∥.
```
The endpoint vanishes in norm by ordered spectral separation d_k; the entire right band, including arbitrary superpositions and degeneracy, is covered. The integration can be differentiated on the domain, or strongly first and then bounded in norm; no separation between eigenvalues inside the physical band or across its upper edge is assumed.

Take K≥1 such that a K(K+2)≥2(qκ+B), and put u_(K−1)=1. For k≥K we may use u_k=min(1,(qκ/d_k)u_(k−1)) or the explicit bound
```
∥Q_k R∥ ≤ min(1,(2qκ/a)^(k−K+1) (K−1)!(K+1)!/[k!(k+2)!]).
```
For κ=0 the recurrence gives zero above the kinetic threshold whether or not the physical spectrum has an edge. This is volume-uniform **per link**, not a claim of a volume-uniform all-link error at fixed cutoff.

## Consequence for the actual low-energy component of the source

With N links and P retaining every n_e≤L, commuting projections give δ=∥(1−P)R∥≤min(1,√N u_(L+1)). For the exact low-band part u_0=R FΩ of any already normalized bounded finite-regulator source F (one can omit the vacuum from R without changing the estimates), compare u_t=exp(−tG)u_0, G=H−E, with w_t=exp(−tPGP)P u_0 as a state in Ran P. Since both clocks are contractions, differentiating P u_t and applying Duhamel in Ran P gives
```
∥u_t−w_t∥ ≤ (1+t∥PH(1−P)∥) δ ∥u_0∥
          ≤ (1+t√(52N) κ) δ ∥u_0∥ .
```
The last bound is the [exact support-orthogonality estimate](2026-12-18-wilson-electric-boundary-source-residual.md). The reference energy here is the exact E; using E_lo would retain the earlier explicit shift debit. This is genuinely relative to the actual band component, but it **starts with that unknown component**. It does not give its norm, an implementable projection onto it with prescribed precision, a physical threshold, isotropic finite-period transfer control, or the inverse-fifth moment. A local bounded source of electric bandwidth d on e also satisfies ∥Q_k FΩ∥≤∥F∥ u_(k−d) by exact selection, for k>d, using B=0 for Ω. This bound retains any regulator dependence in ∥F∥; it is not a bound for the full stress merely by naming F.

## Falsification and next step

The same ordered-block mechanism can hold for a gapless or arbitrarily soft spectator of electric degree zero, including a source entirely in that spectator. It is consistent with Maxwell and hidden low-energy weight. In a gapped independent product the union error can grow with N at fixed per-link cutoff, so the explicit √N cost is not dropped. No conditional means, coherent sectors or rare fields were projected out of the original model. Unlike a bound using the total vacuum energy as electric budget, the relevant local threshold is set by qκ+B. The next test is an upper estimate for the actual normalized projected source norm or a genuine fixed-period comparison, not a smaller factorial prefactor. [Literature comparison](manuscript-partial-color/PAPER-I-SEAM-SINGLET-PRIORITY-2026-12-18.md).

[Exact arithmetic consistency fixture](verify-gap-free-electric-tail-and-singlet-priority-2026-12-18.mjs).
