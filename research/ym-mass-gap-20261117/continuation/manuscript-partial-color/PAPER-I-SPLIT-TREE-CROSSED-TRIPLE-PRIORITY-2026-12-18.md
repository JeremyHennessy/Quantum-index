# Paper I priority: no fixed point-splitting tree captures all soft triple colors

December 18 UTC · Track B · additive audit, not a change to the frozen manuscript. [Prior fixed crossed-pair certificate](PAPER-I-PLAQUETTE-PROFILE-PRIORITY-2026-12-18.md) treated specified plaquette-profile/loop labels. Here the result covers **every** fixed trivalent recoupling tree on the six links, and exhibits an explicit soft **balanced triple** projection at a norm distance bounded away from zero from its entire label-diagonal algebra. No dynamical Wilson estimate follows.

## 1. Closest prior: the virtual color itself is known

[Raychowdhury–Stryker, *Loop, String, and Hadron Dynamics*, Fig. 6, §VI and Eq. (90)](https://arxiv.org/pdf/1912.06133#page=18) explicitly split the cubic site into trivalent gluonic vertices, with a virtual matter insertion in their matter version; the flux-matching constraints are the two ends of the same virtual representation label. This is exactly the point-split description of a partial color **when the subset is the split defined by that internal tree edge**. No claim should be made that the manuscript invented the corresponding diagonal charge. [Their digitization paper, §II “Truncation and binary representation”, Eqs. (9)–(13)](https://arxiv.org/pdf/1812.07554#page=4) works with an upper flux/loop register cutoff and gauge-invariance checks, not a theorem bounding the original isotropic Wilson heat weight of excluding a low proper-subset color. Nor does it give a transfer perturbation preserving all low physical energies at the same period. [Zache et al., Fig. 1, Eq. (6), Appendix A](https://arxiv.org/html/2304.02527) already supply point splitting, recoupling by F-moves and a different q-deformed cutoff. The distinction below is not that recoupling is impossible; it quantifies what one fixed diagonal tree cannot measure without re-expanding.

## 2. Exact crossed-triple obstruction for any tree

Let all six external carriers be V_n with integer highest weight n, and let H_n=Inv(V_n^⊗6). Fix an arbitrary unrooted trivalent tree with those labeled leaves. Each tree edge partitions the leaves; activate it if the number on either side is odd. Because there are six leaves this is unambiguous. At an internal vertex the three incident branches partition six, so exactly zero or two of the incident edges are active. Each leaf has one active edge. Since the graph has no cycles, the active edges give three edge-disjoint paths matching the six leaves in pairs. Assign virtual irrep V_n along those paths and V_0 elsewhere. At all internal vertices the invariant is uniquely the (n,n,0) singlet or (0,0,0) scalar. Thus the resulting normalized tree basis vector Ω_T is, up to phase, the product of normalized singlet cups on the three matched pairs. In particular its rank-one projector R_T belongs to the complete fixed-tree label-diagonal algebra D_T.

Choose the triple S containing exactly one leaf of each cup. There are eight oriented choices, four up to complement. **None can be a split of the same tree:** if it were the split of an edge, all three matching paths would cross that edge, contrary to edge-disjointness. The reduced density of Ω_T on S is I/(n+1)³ by the three independent maximally entangled cups. Let P_{S,J} be the projector on S's total highest weight r≤J. Restrict to H_n, which the projector preserves. For integer 0≤J≤n, the multiplicity of V_r in V_n^⊗3 is r+1 when r≡n mod 2 and zero otherwise: the intermediate weight k on the first two leaves is even, and must satisfy n−r≤k≤n+r, wholly inside [0,2n]. The probability is therefore exactly
```
p(n,J)=⟨Ω_T,P_{S,J}Ω_T⟩
      =(n+1)^(-3) Σ_{0≤r≤J, r≡n mod 2} (r+1)².
```
With ε=n mod 2 and m=floor((J−ε)/2) it is zero for m<0. Otherwise the numerator is 4m(m+1)(2m+1)/6 + 2(ε+1)m(m+1) + (m+1)(ε+1)². Thus for J=floor(n/4), p→1/384.

For every D∈D_T, R_T has zero off-block against D. On the contrary ||(I−R_T)P_{S,J}R_T||=√(p(1−p)), since P is an orthogonal projection. Consequently
```
inf_(D∈D_T) ||P_{S,J}−D|| ≥ √(p(1−p)) → √383/384.
```
The lower bound also holds for approximating the complementary projector I−P. The quadruple choice of non-tree splits, and this uniform lower bound as n grows, do not depend on which split tree was chosen. This is an operator-norm statement on the original fixed external-label singlet fiber; any corresponding embedding must use a lattice Hilbert-space sector actually carrying those labels. It does not assume equal spectra of the onsite electric/transfer operators. It does not rule out F-moves, a nondiagonal representation, multiple trees, or comparisons of one source expectation in a particular thermal state.

## 3. Priority disposition

| Proposed component | Compared conclusion |
|---|---|
| A partial-color Casimir on a split edge and change of basis | Previously established point-splitting and ordinary SU(2) recoupling. Credit explicitly. |
| No single tree-diagonal implementation for every soft proper-subset projector | The precise crossed-triple lower bound here is a direct but nontrivial consequence of known tree/CG rules; an explanatory finite-dimensional obstruction, not a standalone scientific priority claim. Does not contradict digitization or F-moves. |
| Actual original-period repeated Wilson deletion, preservation of low physical transfer band, full signed mark | Not implied by the cited coordinate change or register cutoff. Conversely these Wilson comparisons would not give the prior simulator encoding or gate/resource costs. The candidate contribution remains the specific interacting estimate; wider priority is unresolved. |
| Simultaneous kernel and physical limitation | The one-vector overlap is not a dimension formula for the common kernel, a new surviving fraction, or evidence of low energies. Retain the frozen bounds and scope. |

The [exact fixture](verify-split-tree-crossed-triple-2026-12-18.mjs) enumerates all 105 labeled trivalent trees by edge insertion, checks all crossed triples, and independently tests Clebsch–Gordan counts and parity rounding (20403 exact checks). No external referee or publication claim. Readiness remains B. The next priority comparison should interrogate an actual interacting Euclidean transfer/cut bound rather than further reformulate the recoupling geometry.
