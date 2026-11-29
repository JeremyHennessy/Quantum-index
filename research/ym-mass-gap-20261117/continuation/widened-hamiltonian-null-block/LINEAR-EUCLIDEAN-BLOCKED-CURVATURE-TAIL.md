# Gaussian blocked curvature has no statistical area growth

This is a Euclidean four-dimensional *Gaussian reference calculation*, not an estimate for the compact Wilson law or its effective measure. It uses the iterated derivative of the [v7 side-two cutoff average, Definition 328 and Theorem 353(i)](https://hexagonmath.org/pdf/2610.00341v7#page=193). The preceding [constant commuting flux example](WILSON-CUTOFF-CONSTANT-FLUX-APPLICATION.md) is a deterministic obstruction; it does not prevent this probabilistic bound.

Let L=2^m be the fine torus side. With an orthonormal Lie-algebra basis take A a Gaussian real edge cochain with density proportional to exp(−β||dA||²/2) on (ker d)^⊥, where d is the oriented plaquette coboundary and the norm counts each positive plaquette orientation once. Pure gauges and harmonic edge directions are removed. Thus the fine curvature F=dA has covariance β^−1 Π_im(d) on all real plaquette coordinates (tensor the identity in the Lie-algebra components). This follows by changing variables from the orthogonal edge slice to im(d), an isomorphism with constant Jacobian. In particular every scalar fine curvature linear test has variance at most its squared coefficient norm divided by β.

## Exact iterates, then a variance bound

Let b=2^j≤L/2. Work first in a raw gauge. The linear side-two link map takes the mean of the two-edge straight paths at all sixteen starting offsets. Tree fixing changes this raw map only by a coarse gradient: for a fine gradient, telescoping each path gives the difference of the block means of the fine scalar potential. Therefore intermediate tree choices do not change the final curvature. On iteration the uniform offset is the sum of independent binary offsets at successive scales and ranges once over all b⁴ offsets; path lengths concatenate to b. The final oriented coarse curvature at root z in the (μ,ν)-plane is consequently
```
C_b(z;μ,ν) = b^(−4) ∑_{o∈{0,…,b−1}⁴} ∑_{i,l=0}^{b−1} F_{μν}(z+o+i e_μ+l e_ν).
```
This is broken-path Stokes applied to the four straight link sums at each common offset. The weights factor into triangular counts t_v=min(v+1,2b−1−v) for 0≤v≤2b−2 along each of μ,ν, and uniform counts 1 in the two transverse coordinates. No distinct support point aliases modulo L because 2b−2<L. Since ∑ t_v²=(2b³+b)/3, the squared Euclidean coefficient norm is exactly
```
b^(−8) b² [(2b³+b)/3]² = (2+b^(−2))²/9 ≤ 1.
```
Thus every scalar component at every scale has variance ≤1/β. This is an upper bound; the covariance projection can lower the actual variance. It does not add a fitted mass or create the excluded harmonic sector.

## Joint tails and constant cluster size up to fixed physical spacing

For s tests with disjoint fine coordinate supports, the coefficient vectors are orthogonal and each norm is at most 1. Thus for every sign pattern ε, the sum of the signed tests has variance at most s/β, even though the tests themselves need not be independent. An exponential Markov estimate and the union of the 2^s sign patterns give
```
P(all s tests have absolute value >u) ≤ (2 exp(−βu²/2))^s.
```
A coarse unit cube is called bad when any of its 24 plaquettes has blocked curvature norm >ρ, with three orthonormal components for su(2). Then one of at most 72 candidate scalar tests has absolute value >ρ/√3. Every candidate support is within 3b in periodic ℓ∞ distance of its coarse anchor (coarse plaquette anchors within b, reach at most 2b−2). From any r distinct bad cubes one can greedily extract at least ceil(r/13⁴) whose anchors have pairwise coarse distance >6, ensuring disjoint supports for all choices of tests. Below, on coarse tori of side 2 the cube can still be counted by its anchored list of at most 24 elementary faces; wrap or repeated faces can only reduce the union bound. For any specified set of r cubes the bound is therefore
```
P(all specified cubes bad) ≤ (144 exp(−βρ²/6))^ceil(r/13⁴)
```
whenever the base is ≤1. Counting connected sets in the ℓ∞ cube graph by 6400^r walks per root and summing over scales gives at most
```
m L⁴ · [6400 (144 exp(−βρ²/6))^(1/13⁴)]^r
```
for an r-cube connected cluster at any j=0,…,m−1. With β≥B log L for fixed B>0, every fixed integer r>24·13⁴/(Bρ²) makes this expression tend to zero. In particular the Gaussian reference reaches nonvanishing physical spacings when the total physical side is held fixed. Unlike the deterministic Wilson mask estimate, this proof uses a Gaussian tail directly on the *actual linear output*, not propagated seed labels.

To transfer this proof past the Gaussian reference, the precise replacement needed is a multiscale sub-Gaussian bound of the same type for signed sums of local, gauge-appropriate coarse curvature tests, with bounded variance proxy at block lengths proportional to L and control of the nonlinear cutoff remainder. The calculation does not establish either for Wilson SU(2).
