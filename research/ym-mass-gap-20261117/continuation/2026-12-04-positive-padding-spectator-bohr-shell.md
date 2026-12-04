# Genuine positive-time padding can leave an entire shrinking Bohr shell above the moving ceiling

December 4, 2026 UTC. Track A C/D1, falsification control. The [moving-energy signed window](2026-12-04-wilson-moving-ceiling-bohr.md) requires control of an independently charged source residual. This example shows that even fixed positive physical clearances on both sides, a bounded signed source, bounded reflected moments at the same period, a uniformly gapped vacuum, and a strictly positive interacting local transfer **do not imply** smallness of that residual. The whole signal in a shrinking positive Bohr band can lie above the moving ceiling. This is not a Wilson realization; it tells us why a proof using only the padding and moment bounds cannot settle the joint endpoint tail.

## A local positive transfer with a uniform gap

Let the spectator system be a bounded-degree lattice cube of V sites, degree at most d, with occupations n_i∈{0,1} and Hamiltonian
```
H_s = m Σ_i n_i − J Σ_(i~j) n_i n_j,    J>0, m>dJ.
```
It has nearest-neighbor interactions and a unique empty vacuum. Adding one occupation costs between m−dJ and m, so H_s≥μ Σ_i n_i, μ=m−dJ>0. In the product Hadamard basis n_i=(1−X_i)/2; the coefficients of X_i and X_iX_j in −H_s are respectively m/2−J deg(i)/4>0 and J/4>0. The factors commute, and the single-site factors give strictly positive entries in e^(−aH_s) for every a>0. Thus this is not an obstruction using a reducible or nonpositive transfer.

Include a separate active three-level site. Let u have all three coordinates equal and positive with unit norm, and choose fixed orthonormal v,w perpendicular to u. Take
```
H_0 = m_0(1−|u><u|) + ε_a |v><v|,     ε_a=a^γ, γ>0.
```
Its energies are 0,m_0,m_0+ε_a, on u,w,v. For all fine pages −H_0 has strictly positive off-diagonal entries in the coordinate basis, due to the baseline m_0/3 and the small perturbation. Thus the full A=e^(−a(H_0+H_s)) is an entrywise positive, positive-semidefinite local transfer with spectral norm one and gap at least min(m_0,μ). Only the split of the active excited doublet varies with refinement. Let B=|v><w|+|w><v|+|w><u|+|u><w| on the active site, and identity outside. It is real, bounded, signed as an operator and has a nonzero vacuum anchor. The vacuum anchor's transitions are separated from ε_a.

## The original signed packet and shell mass factor exactly

Choose even N and integers g,h>0 with g+h=N/2, aN=P_a→P>0 and ag,ah bounded away from zero. Use the actual original-period packet H=A^g B A^h (a strictly site-local, zero-step B with genuine blank transfer intervals). Its spectator factor is exactly e^(−P_a H_s/2). Each ordered pair in its squared spectral weight keeps the spectator state identical and hence its spectator factor after normalization is exactly e^(−P_a E_s)/Z_s(P_a). No change of period or replacement of the normalization occurs.

The matrix element from w to v gives positive frequency ε_a with active weight
```
c_a = exp[−2ag(m_0+ε_a)−2ah m_0] / Tr exp(−P_a H_0).
```
It tends to e^(−P m_0)/(1+2e^(−P m_0))>0. The reverse lies on the negative-frequency side and there is no zero-frequency atom in the positive test. For sufficiently fine pages the shrinking positive shell [ε_a/2,3ε_a/2] therefore has exactly c_a total weight. A smooth nonnegative window supported in that band and equal to one at ε_a gives the same statement. Both endpoints of each such local transition acquire the same spectator energy E_s. The signed packet's original HS budget is bounded. Every fixed reflected packet correlation with bounded total signed arity and actual matched period also has bounded normalized magnitude: the spectator partition cancels exactly, while in the active three-dimensional factor all unmarked transfer segments are contractions and B has uniformly bounded norm. This verification does not rely on a time-zero coincidence limit.

## The shell is almost entirely outside the moving endpoint window

At period P_a the actual conditional probability of n_i=1 given all other spectator occupations is at least p_a=(1+exp(P_a m))^(-1). Its lower bound holds also given any prefix, by the tower identity. Thus for t>0
```
E exp(−t Σ_i n_i) ≤ (1−p_a+p_a e^(−t))^V
```
by one-step conditional integration. For a fixed physical period bounded away from infinity, a Chernoff bound gives P(E_s≤R)≤exp(−cV) for any R=o(V) eventually, using H_s≥μΣ n_i. More generally the same bound decays exponentially in p_a V when R/μ ≤p_aV/2. For V comparable to a^-3 the moving ceiling O(a^-1 log(1/a)) from the signed-window comparison is o(V). Consequently the part of the actual shell c_a lying **below this ceiling at either endpoint** is ≤c_a exp(−cV), while the part above it at both endpoints is ≥c_a[1−exp(−cV)]. Any smooth cutoff supported at such an endpoint ceiling loses that weight as well. This is an O(1) shell loss, not a correction already paid by the bounded reflected moments.

This strengthens the [earlier gapped extensive control](2026-12-03-gapped-extensive-local-source-tail.md): not merely the global Gibbs tail but the entire shrinking **positive** Bohr shell of a specific bounded, positively padded packet sits at large common physical energies. Its spectator energies cancel **in the difference**, despite overwhelming its two absolute endpoint energies. The vacuum has no transitions at these shrinking frequencies. Thus additional physical padding at the same total period or a higher finite reflected arity cannot alone justify discarding the residual. The example does not forbid a Wilson-specific source-local common-energy cancellation, nor support any statement of Wilson spectral smallness. A productive follow-up must measure or bound the actual original residual or exhibit an actual Wilson separation of source-active from shared spectator propagation, not reuse absolute endpoint tightness as a universal premise.

Internal referee checked strict positivity, genuine clock/normalization, Gibbs prefix domination and the low-shell comparison. [4,682 exact checks](verify-positive-padding-spectator-shell.mjs) verify finite-prefix bounds, original-period factorization and the finite active test weights using rational transfer data.
