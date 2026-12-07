# Full-strength magnetic pulses suppress the native connected Wilson action in buffered tubes

December 7 UTC · Track A C/D1. In the [previous actual-action tube](2026-12-07-native-wilson-action-deep-tube.md) all interior spatial prices were zero. Here the marked ends are unchanged, but any number of genuine interior Wilson spatial factors are inserted at arbitrary strengths, including strengths that diverge with refinement. Each is separated from its neighbors and the ends by an explicit kinetic buffer. The estimate is relative on the actual connected scale and retains all compact character modes. It neither assumes small magnetic perturbations nor identifies any auxiliary channel with the continuum Hamiltonian.

## Statement

Use the same open compact SU(2) one-square spatial tube. Keep actual end deficit marks 1−x with x=Tr(U)/2 and end prices t,u≥2. In time order the middle operator is T=D_0 B_1 D_1 ... B_k D_k, k≥1, with literal interior plaquette multipliers B_j=exp(s_j x), s_j≥0. Each D_i is a consecutive product of normalized time-like link convolution factors in geometry without a positive spatial price inside that buffer. Let q_i=(D_i)_(1,1) denote its n=1 character channel and assume 0<q_i≤1/16. As before, (D_i)_(n,n)≤q_i^n, (D_i)_(0,0)=1. Uniformly in every price and the number of insertions, the connected covariance C is strictly positive and
```
H = r_1(t) r_1(u) d_1(t) d_1(u) (∏_i q_i) (∏_j V(s_j)),
V(s) = 4 Var_s(x),      law_s(dx) = exp(sx) Haar_x(dx) / M(s),
M(s) = ∫ exp(sx) Haar_x(dx).
|log(C/H)| ≤ K Σ_i q_i .
```
Here r_n(v)=A_n(v)/A_0(v), d_n=∂_v log r_n, and K is an absolute finite constant, not a fitted numerical value. In particular one arbitrarily strong interior pulse costs a **factor** comparable to (1+s)⁻², on top of the same end factors comparable to t⁻²u⁻²; it does not produce an additive error or an exponential loss in s. The bound remains useful when the total magnetic price is unbounded and Σq_i is controlled.

## Exact centered numerator as a positive compact transfer

The actual connected covariance is the mixed derivative in the two end prices of log⟨r(t),T r(u)⟩. The denominator is Z² with Z=⟨r(t),T r(u)⟩; its numerator is
```
⟨ r(t)∧r'(t), (∧²T)(r(u)∧r'(u)) ⟩.
```
This is the two-by-two Gram pairing determinant, not a dropped centering term. The endpoint wedge coordinates for i<j are r_i r_j(d_j−d_i), all positive by the established Riccati comparison. Multiplication by x is the Jacobi operator J with off-diagonals 1/2 and zero diagonal, since 2x χ_n=χ_(n+1)+χ_(n−1), χ_(-1)=0. Thus B=e^(sJ). The additive generator on pairs (i,j) of distinct labels is J⊗1+1⊗J restricted to antisymmetric tensors. Each move changes one label by exactly one; attempted collisions give zero and labels cannot cross. Its entries in the ordered wedge basis are nonnegative, and so are those of the exponential for s≥0. This proves positivity of every 2-by-2 minor, including for strong pulses in infinite dimension (the generator is bounded). Ordinary entries of B are nonnegative too. This is the usual tridiagonal compound mechanism; compare [Schwarz's original total-positivity treatment](https://msp.org/pjm/1970/32-1/pjm-v32-n1-p20-s.pdf). It is not a sign claim for magnetic interactions in arbitrary spin-network bases.

## Relative path summation uniform in each magnetic strength

For any character label n, |χ_n(x)|≤n+1 and |χ_n'(x)|≤(n+1)n²: expand χ_n(cosθ) as the sum of cos((n−2j)θ) and use |sin(mθ)|≤|m|sinθ for 0≤θ≤π. Therefore B_(i,j)/M(s)≤(i+1)(j+1). For paired labels denote P_(ij)=(i+1)(j+1)(i²+j²). If X,Y are independent under law_s, let A_(ij)(X,Y)=χ_i(X)χ_j(Y)−χ_j(X)χ_i(Y); its magnitude is at most P_(ij)|X−Y|. The determinant identity
```
(∧² B)_(ij,kl)/M(s)² = (1/2) E_s[A_(ij)(X,Y) A_(kl)(X,Y)]
```
follows by expanding the four terms and factorizing between X,Y. The (01,01) entry is *exactly* V(s), since χ_0=1 and χ_1=2x. Every other entry is between zero and V(s) P_(ij)P_(kl)/4. This is a variance-weighted **all-mode** inequality, even when V(s) is tiny.

Expand Z over the labels carried in each buffer. Factor its all-zero path Z_0=∏M(s_j). Every other choice has nonnegative weight; the bound on B entries and r_n≤n+1 gives
```
1 ≤ Z/Z_0 ≤ ∏_i [Σ_(n≥0)(n+1)² q_i^n] ≤ exp(K_0 Σ_i q_i).
```
Likewise factor the all-(01) path from the wedge numerator. Its exact weight is N_0=Z_0² H. At each interior buffer the normalized paired weight is bounded by (P_(ij)/2)² q_i^(i+j−1); the leading pair has weight exactly one and all other terms start at q_i. At the end buffers replace one P_(ij)/2 by the ratio of the endpoint wedge entry to its (01) entry. The ratio is bounded by a universal polynomial in i,j using r_n≤n+1, d_n≤n(n+2)d_1/3, monotonicity, and r_1(v)≥2λ_1(2)>0. It equals one at (01). Every one of these polynomially weighted sums is at most 1+K_1 q_i at q_i≤1/16. Thus 1≤N/N_0≤exp(K_1 Σ_i q_i). Both expansions are justified by the resulting product of summable majorants (and positive terms), without limiting any internal label. Dividing by Z² gives the stated logarithmic comparison. Finally, s(1−x) under law_s converges through its first two moments to Gamma(shape 3/2, rate 1), by the square-root Haar density and elementary dominated convergence. Hence V(s)~6/s² as s→∞, and by continuity and strict variance it is comparable to (1+s)⁻² for all s≥0 (at s=0 it equals 1).

## What is and is not achieved

This genuinely inserts noncommuting full Wilson magnetic factors, not Gaussian surrogates or kinetic commutations. It controls repeated source-normalized centers with explicit buffer errors and no restriction on a pulse's own coupling. It does **not** control densely interacting isotropic stacks at logarithmic coupling: there a single-step buffer generally has q_i near one and these product estimates do not pay the return through typical retained exteriors. It is one physical gauge-singlet tube source, not the complete scalar stress trace. The bound can coexist with appropriate massless or logarithmically soft systems; it does not address hidden states, the original periodic low-frequency budget, or a common threshold. Next test a genuine contiguous magnetic block: seek a normalized paired-channel bound on the full block, rather than assuming another buffer between every interior insertion.

[Reproduction](verify-native-wilson-buffered-magnetic-pulses.mjs): 17,556 exact checks of the additive compound coefficients against the determinant series, 12,780 numerical checks of the relative minor bound, covariance and independent centering, including several pulses up to price 128. These tests use finite truncations; the proof uses the bounded generator, exact tilted law and explicit summable path bounds.
