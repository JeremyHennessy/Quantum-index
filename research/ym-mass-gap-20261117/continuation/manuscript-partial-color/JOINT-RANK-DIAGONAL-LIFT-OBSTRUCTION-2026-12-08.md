# Lift membership forces diagonal vanishing in the two-shift rank problem

December 8 UTC · Track B · additive. The [support-gap calculation](JOINT-RANK-SUPPORT-GAP-THRESHOLD-2026-12-08.md) employed only the missing homogeneous degrees of M and the coordinate caps to bound the possible correction to the two-shift rank. The actual membership in M gives a stronger, all-parameter restriction. In particular the first wider-gap edge m=q=2 has no correction, even above the previously admissible first window T=3, J=7.

## Statement

Keep q,s,a,c,T,J, V₀,V₁,U,V, g, m, c_B and α,γ,D,H exactly as in that calculation. Over Q, the correction (baseline rank minus actual rank) is nonnegative and bounded by
```
max(T−m,0) max(J−2m−2,0) max(q−m,0).
```
In particular the exact baseline rank now holds for m≥q, all T,J. The new factor q−m, not q−m+1, comes from the diagonal X=Y, and cannot be recovered by merely checking the recurrence as written in the earlier report.

## Derivation

Actual lift membership gives v₀∈V₀[A,b] and v₁∈V₁[A,b] with
```
Uαc_B + Vγc_B = Vv₀ + Uv₁.
```
Since U,V are coprime in Q[A,b,X,Y], this gives a polynomial h with αc_B−v₁=Vh and v₀−γc_B=Uh. Unlike the support of their sum, the supports of both v_i miss every total degree e=q+1,…,g−1. Taking such a degree gives
```
α c_e = h_e − Y h_(e−1)
−γ c_e = h_e − X h_(e−1)
D c_e = (X−Y) h_(e−1).
```
Now X−Y is prime and coprime to the nonzero parameter polynomial D. Thus X−Y divides all the missing-degree c_e, including c_(q+1). By the previous recurrence c_(q+1)=D^m P and c_(g−1)=H^m P. Therefore X−Y divides P. The coordinate divisors X^(a−q−1) and Y^(c−q) are also coprime to X−Y, so the general necessary form is
```
P = b (X−Y) X^(a−q−1) Y^(c−q) Q.
```
The remaining XY homogeneous degree is q−m−1. The number of allowed A powers in Q is at most max(T−m,0); the number of allowed b powers at most max(J−2m−2,0). These follow from the exact degrees of D^m in the separate variables, the endpoint vanishing of c_(q+1), and b coprime to D. If c_(q+1) vanishes, the earlier support recurrence and common-lift lemma identify precisely the known baseline kernel; conversely any coefficientwise common c_B belongs to that kernel after adding the zero-image fiber. Hence the quotient of new relations injects into this Q-space, proving the bound. This does not assert that every such Q lifts; Taylor-order and full support at other degrees can lower rank correction further.

## Checks and scope

Exact integer fixture: 8,080 support corners, 14,950 diagonal-kernel slots and 94,325 lift equation checks. This is an algebraic estimate for two constrained shift families. For the earlier m=1, q=2, J=5, T=2 nonzero correction it gives upper bound one, matching the exact characteristic-zero witness there; it does not generalize that witness to other corners. The [classical invariant-algebra source](https://arxiv.org/abs/math/0607372) treats equations of the ambient ordered-point quotient; the argument here is about the additional bounded coefficient subspaces, with no claim of priority. No full mixed-cut rank, physical energy inference, or readiness change. Next, analyze the first still-eligible wider-gap class m=2, q≥3 for actual lift existence, not just necessary divisibility.
