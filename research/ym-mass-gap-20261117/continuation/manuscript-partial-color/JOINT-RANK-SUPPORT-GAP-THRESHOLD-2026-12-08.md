# A support-gap threshold for the two-shift interior rank correction

December 8 UTC · Track B, additive. The [first interior correction](JOINT-RANK-FIRST-INTERIOR-CORRECTION-2026-12-08.md) found a genuine new relation at J=5 for one minimal opposing-triangle corner. It did not classify how the admissible window depends on the gap between triangles. Here the uncorrected rank is proved in a larger, growing parameter region, without assuming that known coordinate-face relations always exhaust the kernel.

## Exact theorem

Use that report’s two consecutive shifts, q≥1, 0≤s≤q, a≥q+2 and c≥q+1, with 0≤t≤T, 0≤j≤J and J≥1. Set
```
g = a+c−q,    m = g−q−2 = a+c−2q−2 ≥ 1,
h = binom(q−s+2,2),    h′ = binom(q−s+1,2).
```
Here m counts the missing total degrees q+2,…,g−1 in M=VV₀+UV₁, where U=1−X, V=1−Y and V₀,V₁ are the original supported coefficient spaces. If **T≤m, J≤2m+2, or m>q**, the full two-shift bracket rank is exactly
```
2(T+1)(J+1)h − J(2T+1)h′.
```
In particular, the J=5 correction is confined to the minimal corner a=q+2,c=q+1. The theorem does not give its dimension at all minimal corners; the earlier exact counterexample survives. It excludes new relations for arbitrary T through J=6 when m≥2, and analogous windows as m grows. The first possible interior effect for a given m requires T≥m+1 and J≥2m+3; necessity is not sufficiency. No correction exists for these two shifts at any T,J if the gap length exceeds q.

## Divisibility along all missing degrees

Use the earlier change of variables b=B/(1−B). A lifted relation has a coefficient polynomial c_B in A,b,X,Y with deg_A≤T−1, deg_b≤J−1. Its first and last b coefficients are in V₀∩V₁. By that report’s exact quotient equation,
```
(αU+γV)c_B ∈ M[A,b],
α=A+(A+1)b,    γ=b[(A−1)+Ab].
```
Write c_e for its homogeneous X,Y component of degree e. On each of the m missing degrees, the identity is
```
D c_e = H c_(e−1),    D = α+γ = A(1+b)^2,    H = αX+γY.
```
In Q[A,b,X,Y], neither A nor 1+b divides H: at A=0 it is b(X−Y) and at b=−1 it is Y−X. Therefore D and H are coprime. Iterating all m equations and clearing powers gives D^m c_(g−1)=H^m c_(q+1), so **A^m(1+b)^(2m) divides c_(q+1)**. In addition c_(q+1) has zero first and last b coefficients by the known endpoint condition: V₀∩V₁ has total degree ≤q or ≥g. Thus bD^m divides it, and its b-degree is at most J−2. A nonzero such component would require both T−1≥m and J−2≥2m+1, proving the asserted threshold. When c_(q+1)=0, the missing-degree recurrence forces all components from degree q+2 through g−1 to vanish. This uses a polynomial identity, not an inference from a finite rank sample.

## Both coordinate caps also force m≤q

The support at total degree ≤q or ≥g is not enough by itself. Since αU+γV has nonzero X and Y top coefficients and M has X-degree≤a and Y-degree≤c+1, the coefficient polynomial must have X-degree≤a−1 and Y-degree≤c. This follows by comparing top coordinate degree over an integral domain; no cancellation can come from the other two terms in the multiplier. All coefficients of M vanish to order at least q+s+2 at (1,1). The multiplier is homogeneous of order one in (X−1,Y−1), with nonzero linear part over Q[A,b]; the associated graded is an integral domain. Thus c_B vanishes to order at least q+s+1. From the same coordinate caps, put P=c_(q+1)/D^m so c_(g−1)=H^m P. Since H has degree one in each of X,Y with nonzero leading coefficient, coordinate degrees add: P has X-degree≤a−1−m and Y-degree≤c−m. It is homogeneous of degree q+1 and is therefore divisible by X^(a−q−1) Y^(c−q), of total degree m+1. This leaves no nonzero P if m>q; if m≤q the allowed homogeneous slots have dimension q−m+1 before the remaining lift constraints.

Whenever c_(q+1)=0 by either mechanism, the total-degree support, coordinate caps and Taylor-order conditions put every A,b coefficient in V₀∩V₁, precisely the common space in the previous rank proof. That proof’s explicit mixed lift and zero-image fiber then give JTh′+(T+1)Jh′ relations. The case T=0 simply has c_B=0 and the same fiber formula.

For comparison, the supporting invariant algebra is classical ([Howard, Millson, Snowden and Vakil](https://arxiv.org/abs/math/0607372)); its global generator relations do not by citation alone calculate this rank for bounded shifts, two opposing supports and independent A,b cutoffs. This note makes no novelty determination. No inference is made to the full 25-cut rank, surviving physical energies, frozen manuscript theorem or external readiness.

Verification: analytic factorization and support proof; an independently constructed integer fixture checked 2,800 support corners, 19,825 admissible monomial slots and 45,360 recurrence identities. The earlier exact characteristic-zero correction remains the negative control. These fixtures do not replace the all-parameter proof. Next test the permitted divisibility witness at the first nonexcluded window for m≥2, or show it cannot lift because of the simultaneous support and Taylor-order restrictions.
