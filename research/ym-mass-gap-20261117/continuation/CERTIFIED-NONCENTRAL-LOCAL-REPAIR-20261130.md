# One genuine noncentral local repair with a boundary certificate

November 30, 2026. This follows [the sparse center-twist note](ADAPTIVE-CENTER-TWIST-DENSITY-20261130.md). It changes actual SU(2) link magnitudes/directions, not merely center signs, on a certified subset of rare defects. It is a deterministic coupled comparison starting from a Wilson sample, not a Wilson-preserving averaging procedure.

## Single-link certificate

Use unit quaternions, with their spherical angle d and normalized real trace. Fix the exterior of one link e. After cyclically ordering each of its six plaquette factors with the link placed first and oriented positively, the six terms in the local Wilson action have the form 1−⟨u,q_i⟩, where q_i is the unit quaternion given by the inverse oriented staple, all transforming in the same endpoint frames as u. This is the usual Wilson conditional geometry (see [Bhattacharjee et al. v6, Proposition 82 and Theorem 110](https://hexagonmath.org/pdf/2610.00341v6)); factors from the inverse plaquette can be reversed without changing the action. In particular each incident plaquette's angle to I equals d(u,q_i). If the six target points have pairwise angle at most r<π/2, put v=(1/6)sum_i q_i and u_*=v/|v|. For every i,
```
⟨q_i,v⟩ ≥ cos r > 0,  |v|≤1,
⟨q_i,u_*⟩ = ⟨q_i,v⟩/|v| ≥ cos r.
```
Thus v is nonzero and replacing u by u_* makes all six affected plaquette angles at most r, without changing any other plaquette. It is the unique action-minimizing replacement on that link, by Cauchy–Schwarz. The energy decreases by exactly 6|v|(1−⟨u,u_*⟩), in action normalization sum_p(1−Re tr U_p/2). The replacement is gauge covariant: v transforms by left and right unit multiplications and the norm is invariant. It needs no coordinatewise logarithm. The certificate is strictly stronger than marking a rough plaquette: a boundary with two targets more than 2r apart cannot have any one-link repair to angle ≤r, by the triangle inequality.

## Simultaneous sparse repair and genuine Wilson input

Choose a deterministic class of links no two of which lie on a common plaquette (one residue class in all coordinates, one direction, on a torus divisible by four is sufficient). For each e in that class replace u by u_* only when (a) some incident angle exceeds a fixed nonzero threshold r_0, and (b) the staple-diameter certificate holds at some r<min(r_0,π/2). Since a changed link occurs in none of the other checked surfaces, its replacement changes none of their staples and these operations commute. All affected certified plaquettes become angle≤r and total action decreases. Uncertified and unvisited defects are untouched.

If U has the actual isotropic Wilson law, the expected number of changes is ≤C V exp(−cβ r_0²), by union over the six incident plaquettes and the fine tail; convert angle to Hilbert–Schmidt distance by 2√2 sin(angle/2). No lower bound on the number of certified repairs is claimed. Local roughness can come from mutually inconsistent staples, in which case this method does not repair it.

For a stronger conclusion that does not depend on statistical independence between repair locations, let U^r denote the repaired field and use the same nested origins in B^k U and B^k U^r. Their summed link distance at the input is bounded by the group diameter times the number of changes. Apply the scale-independent ℓ¹ Lipschitz bound K of [the prescribed-twist note](PRESCRIBED-CENTER-TWIST-FINITE-DEPTH-20261130.md) and the six incident plaquette bound. The expected coarse distance per plaquette is at most
```
C (16K)^k exp(−c β r_0²),
```
uniformly over each fixed grid origin, hence also after randomization. This vanishes for k≤c'(r_0)β with c' small enough and when 2^k≤L/4. No claim of pointwise decay for an isolated aligned defect is made: the bound uses the actual Wilson small density of links modified. No statement about the joint law of repaired and unrepaired observables beyond this Lipschitz coupling bound follows.

The useful next question is quantitative: among sites flagged under the Wilson measure, what fraction has consistent exterior staples, and can the remaining configurations be handled by a genuinely local multi-link repair? Large-site abundance alone does not answer that. No continuum, effective-action or mass-gap claim.
