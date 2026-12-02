# True low Wilson energies do not concentrate on narrow magnetic profile codebooks

2026-12-02 UTC. This rules out one proposed carrier of the surviving neutral sector: concentration around a profile that predicts many resolved thermal plaquette readings. The targets can be nonzero and can use arbitrary data outside all private pivots. The result uses the actual interacting transfer at the unchanged isotropic coupling and a genuine physical energy band. Broad thermal fluctuations with a correlated coherent mean remain open.

## Uniform density for one true Wilson scaled price

Fix the exterior of a single physical edge U. Its actual SU(2) heat bath is a quaternion vMF density with concentration κ≤6β and unit mode n. For the price h=1−U·q of a marked face, the corresponding unit staple q is fixed by the exterior. With x=U·q, r=sqrt(1−x²), b=n·q and A=sqrt(1−b²), the exact scalar density on [−1,1] is proportional to
```
r exp(κ b x) sinh(κ A r)/(κ A r) / Z₃(κ).
```
Integrate the remaining two-sphere in the Haar disintegration; use the continuous value at zero argument, the [sphere integral](https://dlmf.nist.gov/10.32.E2), and Z₃(κ)≍exp(κ)/(1+κ)^(3/2). Relative to C(1+κ), the density is bounded by
```
sqrt(1+κ) r exp[−κ(1−b x−A r)]/(1+κ A r).
```
If r≤(1+κ)^(-1/2), the numerator pays. Otherwise if A≥r/2, divide by 1+κr²/2 to pay sqrt(1+κ)r. In the remaining regime 1−b x−A r equals one half of the squared distance between (b,A) and (x,r), at least r²/8. This gives a universal density bound C(1+κ). Therefore for β≥1 the **scaled price** βh has uniformly bounded density on its true one-link fiber. It applies to every exterior and any relative mode orientation, not just near one temperature-dependent angular center.

## Changing a genuine transfer only to prove a support bound

Choose k distinct marked spatial plaquettes and private pivot links on a slice so each marked face uses only its own pivot, and no ordinary spatial face contains two pivots. The targets t_p are arbitrary measurable gauge-invariant scalars of all the other slice links, **not** of any pivot. Let V count the mismatches |βh_p−t_p|>ε for fixed sufficiently small ε. Given the inactive links, each truly free pivot hits its own target interval with probability at most 1/4 by the density bound.

Repeat the identical nonnegative penalty δ V at every slice of the true periodic Wilson system, for 0<δ≤1. The deformed transfer is exactly
```
T_δ=exp(−δV/2) T exp(−δV/2).
```
On an even time circle use pivots on alternate slices, discarding all penalties on the other slices in the partition upper. No temporal face contains two active pivots on this selection. Conditional on the true remaining full field the active links therefore factor into actual single-link heat baths, and each active expectation of exp(−δ mismatch) is at most exp(−cδ). The partition ratio is at most exp(−cδk times the number of selected slices). Taking the trace-root limit at fixed spatial regulator gives Λ_δ/Λ≤exp(−c₀δk) for Λ=||T||, with the factor 1/2 in c₀. This is a genuine fixed-isotropic-transfer comparison, not a coupling average or a statement that the deformation is made in the eventual observable.

With K=T/Λ, congruence of T_δ≤Λ_δ I gives the form inequality K≤exp(−c₀δk) exp(δV). Set E={V≤ηk} with 0<η<c₀, and Π_u=1_[e^(−u),1](K) in the original gauge-invariant slice. Then
```
||1_E K 1_E|| ≤ exp[−δ(c₀−η)k],
||Π_u 1_E Π_u|| ≤ exp[u−δ(c₀−η)k].
```
The second uses Π_u≤e^u K and equality of the two projection-compression norms. It applies to all superpositions in the genuine physical transfer band, including Gauss singlets; no electric or stochastic relaxation eigenvalue is used. A normalized state actually supported on E has expectation of the physical transfer Hamiltonian −log K/a at least δ(c₀−η)k/a by spectral Jensen. This assertion is about physical energy and a resolved magnetic profile, not a pointwise field exclusion.

For two admissible target sets E,E' write q_E=||1_E K 1_E|| and q_E' likewise. Since 0≤K^j≤K for j≥1, factor through K^(j/2) to get ||1_E K^j 1_E'||≤sqrt(q_E q_E') on the **full** transfer; this uses the one-step K compression, not the Π_u compression. Fixed sequences of such visited sets multiply the costs, with half-weights on the ends. A family of exp(o(k)) admissible predictions also has exponentially small low-band mass by a union bound on the multiplication indicators, even if its centers adapt to nonpivot data. These estimates do not apply when the retained data reveal the very pivots used to make the prediction.

## Source cost with all original thermal energies

Already at one ordinary periodic cut, condition outside that slice's private pivots and apply the Bernoulli Chernoff bound. The same-profile event E has true bare probability ≤exp(−c k) for small fixed η. In a path version one can restrict to alternate visited slices of the same parity on an even circle, condition outside their pivots and multiply the same bounds, since targets are slice-local. For the balanced repeated source with complete signed F strictly inside the half slab and signed half-kernel N, the pointwise positive envelope gives
```
||1_E N||_HS²/Z ≤ ||F||∞² Pr_actual(E).
```
Thus a polynomially normalized true source still pays a single such narrow profile if k is sufficiently large relative to log(1/a); there is no vacuum selection or common energy identification. All the source factors remain the original ones.

## Limits

This is an actual magnetic support restriction in the physical transfer spectrum. It rejects narrow profile descriptions that determine almost all marked thermal-scale scalar readings, including nonzero profiles, rather than rejecting coherent means with ordinary microscopic uncertainty. The typical broad law and its long-distance normalized trace covariance are not bounded. No stronger inverse moment, physical threshold, or mass gap follows.

Internal review and independent operator verification checked the true conditional density, alternating-slice pressure comparison and full-transfer form sandwich. [47,848 finite checks](2026-12-02-verify-magnetic-profile-spread.mjs) support the density regimes and penalty, not dynamics of surviving broad profiles.
