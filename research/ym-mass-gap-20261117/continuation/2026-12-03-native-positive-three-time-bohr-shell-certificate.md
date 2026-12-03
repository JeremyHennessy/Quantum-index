# Original-period positive three-time Bohr-shell certificate

December 3, 2026 UTC. Track A / D1, additive research note from base `9cfa56c7e9659c89e69cbd768bc9077be96300e9`. This supplies a conditional correlation-space reformulation of the positive-Bohr inverse-seven test, not the missing interacting estimate or a new mass-gap mechanism. It follows the [same-period signed-source comparison](2026-12-03-native-same-period-vacuum-source.md), the [critical derivative counterexample](2026-12-03-local-triple-derivation-finite-period-critical-bohr-obstruction.md), and the [positive-time spectral diagnostic](2026-12-01-contact-free-positive-time-spectral-test.md). No originality claim for the elementary finite-difference or dyadic spectral calculus.

## Exact original-period identity

At one finite spatial regulator take the actual vacuum-normalized positive compact Wilson transfer A=T/Λ, H=−a⁻¹ log A on its positive spectral support, the complete signed source block B of d steps with its unchanged normalization, and N the original number of time steps. Write M=a(N−2d) for the unmarked physical time and Z=Tr A^N. For positive compatible lattice gaps g and M−g use

```
C_B(g)=Tr(A^(g/a) B A^((M−g)/a) B*)/Z
      = Σ_ij exp(−g E_i−(M−g)E_j)|B_ij|²/Z .
```

Use the same B, Z, N, and spatial regulator in each term. The actual periodic disconnected mean product is independent of g, and subtracting it does not change the following second difference. With τ>0, t>0 and M≥2τ+4t on compatible pages,

```
D_B(t)= C_B(τ+t) − 2 C_B(τ+2t) + C_B(τ+3t).
ν_B(dω)= Σ_ij exp(−τ E_i−(M−τ)E_j)|B_ij|² δ_(E_i−E_j)(dω)/Z.
K(x)=exp(−x)(1−exp(−x))².
D_B(t)=∫_R K(tω) ν_B(dω) ≥ 0.
```

The trace identity follows termwise from the three legitimate placements. Every exactly degenerate pair is killed, not just the vacuum diagonal. There is no requirement that B be self-adjoint or entrywise positive. All time gaps remain positive; no coincident norm or alternative transfer is introduced.

## Exact reverse-transition accounting

Let ν_B^+ and ν_(B*)^+ denote the restrictions to ω>0 with the same reference τ. Swapping the two energy indices gives the reflected negative-frequency measure ν_B(−dω)=exp[−(M−2τ)ω]ν_(B*)^+(dω). Since K(−x)=exp(4x)K(x),

```
D_B(t)=∫_(0,∞) K(tω)[ν_B^+(dω)
          +exp(−(M−2τ−4t)ω)ν_(B*)^+(dω)].
∫ K(tω)ν_B^+(dω) ≤ D_B(t)
 ≤ ∫ K(tω)[ν_B^+(dω)+ν_(B*)^+(dω)].
```

At M=2τ+4t the last bound is an equality. Longer original periods only reduce this mirror multiplier for a fixed positive frequency, not necessarily the underlying period-dependent measures. This pays the reverse orientation exactly, without assuming self-adjointness, small global Gibbs heat, or a vacuum gap. It does not suppress all nearly degenerate transitions uniformly at fixed M.

## Dyadic shell certificate and vacuum criterion

Fix a positive physical reference t₀ (compatible with the lattice pages), t_j=2^j t₀, and I_j=(1/(2t_j),1/t_j]. On I_j, K(t_jω)≥c=e⁻¹(1−e^(−1/2))²>0. Hence at every eligible original period

```
ν_B^+(I_j) ≤ c⁻¹ D_B(t_j).
∫_(I_j) ω^(−7)ν_B^+(dω) ≤ (2^7/c)t_j^7 D_B(t_j).
```

For every fixed positive measure ν with finite total mass (the positive-delay source budget must be justified), the vacuum forward test D_v(t)=∫ K(tω)ν(dω) has the equivalence

```
Σ_(j≥0) t_j^7 D_v(t_j)<∞
  iff ∫_(0,1/t₀] ω^(−7)ν(dω)<∞ .
```

Proof: positivity allows Tonelli. For 0<ω≤1/t₀, choose j with t_jω in (1/2,1]; the sum of t_j^7 K(t_jω) is at least 2^(−7)c ω^(−7). For all ω>0, write the sum as ω^(−7)Σ_j x_j^7 K(x_j), x_j=2^j t₀ω. On x_j≤1, K(x_j)≤x_j² and the geometric sum of x_j^9 is bounded by 1/(1−2^(−9)). On x_j>1, x_j^7 K(x_j)≤(14/e)^7 exp(−x_j/2) and the dyadically growing arguments give a universal convergent upper bound. At ω>1/t₀ the bound is therefore ≤C t₀^7 and costs only the stated finite mass. This proof works for any positive inverse exponent in place of seven with the corresponding powers. Second difference, not an eighth difference, suffices.

At a fixed finite M the admissible j stop at 4t_j≤M−2τ; thus a finite-period partial certificate cannot be promoted to the full infinite inverse moment. No exchange of unbounded filters with the continuum or period limit is justified here.

For a vacuum-first route, suppose the qualifying, physically normalized separated correlation differences converge for each fixed compatible physical t_j in the prescribed ordered limits to the forward D_v(t_j) of the appropriate positive-Bohr vacuum measure. A sufficient new quantitative target is a nonnegative summable envelope a_j such that, for every fixed j, on all sufficiently late eligible pages in those ordered limits,

```
D_B(t_j) ≤ t_j^(−7) a_j,     Σ_j a_j<∞.
```

Page thresholds may depend on j; first pass the fixed-j tests, then sum the vacuum series. For example a_j=C(j+1)^(−1−ε) is sufficient. Alternatively, an independently bounded vacuum comparator plus a genuine three-time comparison with summable t_j^7 errors gives the same conclusion. An error at most δ_j in each of the three correlation values costs at most 4δ_j in the difference. A single selected finite period per j with no proven comparison or late-period envelope is insufficient. Qualify the physical smears, compatible placements, source budgets and spectral-to-invariant-mass identification from the actual program; pointwise unsmeared convergence and equivalence to the stress measure are not new consequences of this note.

The exact advantage over sharp frequency-bin reconstruction is that the upper certificate uses three ordinary separated correlations, each at its own true gap but the SAME original period. The signed finite difference is nonnegative only because of the common reflected spectral expansion. A small noisy numerical second difference is not a rigorous upper enclosure; control all three errors or enclose the difference jointly.

## Reproducible exact arithmetic check

Python 3 standard library only. This finite spectral fixture exercises non-symmetric real B, exact degeneracies, varied times and periods, and the mirror equality at minimal period. It is not a numerical Wilson field calculation.

```python
from fractions import Fraction as F
from itertools import product
l=(F(1),F(3,4),F(3,4),F(1,2),F(1,3))
n=len(l)
checks=0
for seed,tau,t,extra in product(range(12),[1,2,3],[1,2,4],[0,1,5]):
    d=2; M=2*tau+4*t+extra; N=M+2*d
    B=[[F(((seed+3)*(i+1)+(j+2)**2+i*j*3)%13-6,5)
        for j in range(n)] for i in range(n)]
    Z=sum(x**N for x in l)
    def C(g):
        return sum(l[i]**g*l[j]**(M-g)*B[i][j]**2
                   for i in range(n) for j in range(n))/Z
    D=C(tau+t)-2*C(tau+2*t)+C(tau+3*t)
    def w(i,j,transpose=False):
        return (l[i]**tau*l[j]**(M-tau)
                *(B[j][i] if transpose else B[i][j])**2/Z)
    def K(i,j):
        q=(l[i]/l[j])**t
        return q*(1-q)**2
    plus=sum(w(i,j)*K(i,j) for i in range(n) for j in range(n)
             if l[i]<l[j])
    reflected=sum(w(i,j,True)*K(i,j) for i in range(n) for j in range(n)
                  if l[i]<l[j])
    mirror=sum(w(i,j,True)*K(i,j)*(l[i]/l[j])**(M-2*tau-4*t)
               for i in range(n) for j in range(n) if l[i]<l[j])
    assert D==sum(w(i,j)*K(i,j) for i in range(n) for j in range(n))
    assert D==plus+mirror and 0<=plus<=D<=plus+reflected
    if extra==0: assert D==plus+reflected
    checks+=1
print('exact rational cases:',checks)
```

Observed output: `exact rational cases: 324`. The analytic dyadic bound above is proved separately; no independent referee has reviewed this additive note.

## Disposition

Conditional diagnostic and exact finite-regulator identities, not D1 closure. The actual native three-time decay, source-local late-period comparison and uniform physical limits remain unpaid. In particular the local fixed-period critical inverse-seven counterexample is not evaded by a finite number of three-time tests. A scalar inverse moment, even if established, does not establish a positive mass threshold on a dense physical family. Next test: use the true native separated source and matched-absolute-energy estimates to seek a summable envelope for these three-time differences; preserve the original period, normalization, and all failed mechanisms. No changes to the frozen manuscript, existing receipt, register, scheduler, or main. The existing research writer should assess this note before changing the authoritative register.
