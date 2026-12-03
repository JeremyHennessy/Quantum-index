# Growing-order temporal transport: exponential on thermal labels, stretched exponential for the full step

December 3, 2026. The [fixed-order temporal plaquette-to-Casimir expansion](2026-12-03-actual-wilson-temporal-plaquette-casimir-transport.md) for a single true scaled temporal price can be truncated at growing order. For highest weights n≤B√β the error is e^(−c_B β) in the normalized actual projected one-step norm. For the **full** one-step face insertion, replacing high labels by a paid error gives a uniform e^(−c√β) estimate with a declared kinetic cutoff. This is an improvement beyond any fixed inverse power of β, not the arbitrary mesh-power precision needed for the complete physically amplified native trace.

## A coefficient recurrence on the true kinetic face

For b>0 write c_n(b)=2 e^(-b) I_(n+1)(b)/b, the original unnormalized kinetic coefficient. The true face price b(1−Re U) has coefficient −b c'_n(b)=c_n(b)H_n(b). By the modified Bessel equation,
```
c''+(2+3/b)c'+(3/b−λ/b²)c=0,     λ=n(n+2),
b H'=H²−2H+b(3−2H)−λ.
```
Set ε=1/b, x=λ/b. With b d/db at fixed λ equal to −ε∂_ε−x∂_x, the coefficient recurrence is
```
h₀(x)=(3−x)/2,
h_(j+1)(x)=[Σ_(i=0)^j h_i(x)h_(j−i)(x)+(j−2)h_j(x)+x h'_j(x)]/2 .
```
For example h₁=(x²−4x−3)/8, consistent with the prior first correction including the sign convention L=−x. Every h_j has degree at most j+1. In the weighted coefficient norm ||Σa_k x^k||_w=Σ|a_k|w^k for w≥1,
```
||h_j||_w ≤ A^(j+1) j! w^(j+1)
```
for an absolute A: product uses ||fg||≤||f||||g||, derivative x∂_x costs at most degree, and Σ_(i=0)^j i!(j−i)!≤3 j!. Substitute these in the recurrence and enlarge A to absorb the linear term (the convolution gains the factorial j+1 after advancing one index). This is a factorial growth estimate, not convergence of the formal expansion.

## Stable truncation and uniform ranges

On b∈[β/2,β] let w≥1 bound x=λ/b and put r=floor(ηβ/w), assuming r≥1, with small fixed η. For G(z,x)=Σ_(j=0)^(r−1) z^j h_j(x), the weighted norm at |z|=2/b is O(w); the sums with factors j or j+1 are also O(w). Indeed the coefficient majorants successively shrink by (2/b)Aw(j+1)≤4Aη. The polynomial residual
```
2G−3+x−z(G²−2G+z∂_z G+x∂_x G)
```
vanishes through order z^(r−1) by the recurrence. The same weighted estimate bounds the sum of its absolute coefficient contributions at radius 2/b by C(w+w²/b), so at z=1/b its value is ≤C(w+w²/b)2^(−r). Thus Hhat(b)=G(1/b,λ/b) satisfies the same Riccati equation in ordinary b derivative, up to this residual.

By the ordinary ratio recurrence, H_n=b(1−I_(n+2)/I_(n+1))−n has |H_n|≤C(n+1) for **all** n and b≥1. In the specific cutoffs below, n+w=o(β). The difference H_n−Hhat solves a scalar linear equation with damping coefficient −2+(H_n+Hhat−2)/b≤−1 on the whole interval for large β and a forcing bounded by the displayed residual. Its starting size is O(n+w+1) at β/2. Integrating over the interval bounds the final error by
```
C(n+w+1)e^(-β/2) + C(w+w²/β)2^(-r).
```
At n≤B√β choose w=C_B and r proportional to β, giving exp(−c_B β) (fixed B). At n≤β^(3/4) choose w=C(1+sqrtβ) and r proportional to sqrtβ. The bound, absorbing polynomial prefactors, is exp(−c sqrtβ) uniformly over that larger retained band.

## Actual same-period application, including the omitted tail

At a true temporal mark place the resulting central multiplier Hhat on the selected edge of the original kinetic midpoint, and cut it to n≤β^(3/4). All other factors including M, Π, and closure remain original. On the retained central projection the normalized operator and S_N error are paid by the bounded relative multiplier: ||R* E R||_(S_N)≤||E|| ||T||_(S_N), with the analogous operator norm. Both open label sides are projected in the central multiplier; no commuting of the cutoff with magnetic M is used.

For n>β^(3/4) the true omitted H_n is not discarded for free. Use the [strengthened unnormalized kinetic comparison](2026-12-02-actual-positive-kinetic-midpoint-electric-tail.md#an-operator-priced-selected-electric-tail) on the marked link: c_n/c_n^+≤C exp(−c min(n²/β,n)). Multiplying by |H_n|≤C(n+1) costs at most C exp(−c' sqrtβ) in supremum there. Sandwich this relative defect with R_+ and use T_+≤T in nonnegative coordinate kernels, hence the original S_N and operator normalization as before. Adding the two estimates gives the full marked-step error C exp(−c sqrtβ), with original partitions and with any separately paid signed windows untouched. The true transfer has not been truncated.

The balancing here reflects two different errors: r of order β/(1+x) and a paid omitted tail of order exp(−c x). This method does not give e^(−cβ) on the full label range, much less arbitrary a powers when β grows like log(1/a). The thermal-band e^(−c_B β) has a fixed B-dependent exponent and pays neither the complementary labels with the same exponent nor the full native temporal stencil. There is no mass threshold or bound on long-distance stress correlations. The proof was independently checked internally; [33 exact coefficient orders](verify-wilson-temporal-optimal-truncation.mjs) check the recurrence arithmetic, not the analytic estimate.
