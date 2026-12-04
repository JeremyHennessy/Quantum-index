# A local cubic magnetic marker survives a collapsing actual Wilson Bohr band

December 4, 2026 UTC. Track A D1. Test whether exact SU(2) magnetic dynamics and cubic scalar symmetry force small positive transition-difference weight by themselves. Unlike the [static tangent comparison](2026-12-03-actual-magnetic-tangent-infrared-obstruction.md), this gives actual nonzero weight with a shrinking positive frequency in one family of full compact Wilson transfers. The path is **anisotropic**, with fixed temporal coupling and spatial coupling tending to zero, at fixed regulated volume and period. Neither the native stress nor the isotropic physical limit is covered.

## A degenerate physical kinetic level

Fix an even spatial cubic torus of side at least six, product probability SU(2) Haar, and the genuine gauge-invariant Hilbert space. Let K be the actual time-like Wilson convolution normalized by the trivial per-link eigenvalue, with spatial action zero for this starting point. On link type n its coefficient is k_n=I_(n+1)(b)/I_1(b), where b is the positive temporal Wilson coupling, k_0=1, and r=k_1. This transfer and the spatial sandwich below are standard; see [Lüscher](https://doi.org/10.1007/BF01614090). Let o=(0,0,0), t=(1,1,1), and consider the three directed monotone paths from o to t with axis orders XYZ, YXZ and XZY. Close each by the same exterior return
```
(1,1,1)→(2,1,1)→(2,1,2)→(1,1,2)→(0,1,2)→(-1,1,2)
       →(-1,0,2)→(-1,0,1)→(-1,0,0)→(0,0,0).
```
They are simple loops of length ℓ=12 with real fundamental characters |A⟩, |B⟩, |C⟩ in that order. Distinct parity supports imply orthogonality; Haar integration of one edge gives unit character norm. Each function is gauge invariant and an exact kinetic eigenvector at λ=r^ℓ. Let P be the complete projection onto λ, not the span of the three loops.

For sufficiently small fixed b>0, P consists only of spin networks with ℓ fundamental links and trivial types on the others. Indeed a type list of total highest-weight grade m has eigenvalue with leading power b^m, and for m=ℓ the leading coefficient relative to r^ℓ is ∏_e 2^(n_e)/(n_e+1)! (equal to one only for the fundamental-only lists). There are finitely many lists with grade ≤ℓ. The Bessel power series gives k_n≤(b/2)^n/(n+1)! by comparing the nonnegative remaining sums to the one for I_1. Thus all grades m>ℓ have coefficients at most (b/2)^(ℓ+1) for small b, below λ. Compactness, or this same tail bound, isolates λ. Degenerate gauge intertwiners with that kinetic value are kept.

## A local source does not commute with the magnetic splitting

For each spatial elementary face r let W_r=(1/2)χ_fund(U_r) be a real multiplication operator. Let F=Σ_r W_r be the *homogeneous* spatial magnetic sum and W_f=Σ_r f_r W_r a real local magnetic marker. Let p=XY based at o, and q=YZ based at e_X. A↔B toggles exactly the p links, A↔C toggles exactly the q links. Multiplication by a plaquette flips center parity on every one of its links. If exactly two fundamental edges of a simple loop are hit, projecting onto P forces those two to type zero (two newly introduced fundamental edges already pay the grade); if just one is hit, the grade cannot stay ℓ. For adjacent hit edges the invariant contraction can be performed by integrating the shared two-edge word once with Haar. With unit loop characters,
```
⟨A|W_p|B⟩=⟨C|W_q|A⟩=1/4,
P W_q |C⟩=(1/4)|A⟩,   P W_q |B⟩=0.
```
For example use the three independent Haar words U,V,R of the two routes across the changed square and the common return around the rest of the loop. Integrate χ(UR)χ(VR) over R to get χ(UV^(-1))/2 (quaternion trace is real); its product with W=(1/2)χ(UV^(-1)) then averages to 1/4. Projecting the adjacent shared edges to zero gives this same coefficient times the unique simple-loop character on the surviving support.

Put G=PFP and Q=PW_fP. The only pair of faces whose edge parity changes B into C is the unordered pair {p,q}. If a different pair existed, the symmetric difference of face sets would give a nonempty closed mod-2 chain of at most four faces. One of its faces has four distinct edges each requiring a distinct other neighbor (two different faces share at most one edge on the stated torus), which is impossible. Since q acting first on B gives zero,
```
⟨C|[Q,G]|B⟩=(f_q−f_p)/16.
```
In particular the sum of all elementary spatial plaquettes incident to o is a *cubic-scalar site* mark and has f_p=1, f_q=0. The homogeneous spatial action F itself has f_p=f_q and commutes with G after compression: imposing full spatial sum, or adding temporal terms in a particular complete source, can lead to cancellation that is not tested here. The calculation does not approximate the actual single-face multiplication by a commuting scalar on the whole kinetic eigenspace.

## Fully activated spatial interaction at each s>0, original-period weight

For homogeneous spatial coupling s>0 set T_s=e^(sF/2) K e^(sF/2) with *all* plaquettes present. Mark one strip by the genuine derivative B_s=(W_f T_s+T_s W_f)/2, valid since spatial multipliers commute. T_s is norm analytic at s=0 with a uniformly isolated finite cluster near λ. Transport that cluster to P by a continuous analytic unitary (the Riesz projection stays close). In those fixed coordinates,
```
T_s|cluster = λ(I+sG+O(s²)),   B_s|cluster = λ(Q+O(s)).
```
In particular the rescaled eigenvalue operator (T_s/λ−I)/s tends to G. For each distinct g in the finite spectrum of G the matching slope-block projection tends in norm to the g projection O_g (finite-dimensional contour or ordinary spectral calculus on separated slope values). Since [Q,G]≠0, some two distinct slopes g>h have ||O_g Q O_h||_HS>0. This also follows from the exact sum ∑_(g,h)|(g−h)|²||O_g Q O_h||_HS²≥1/256 for the cubic mark. Crossing or splitting within a slope block does not enter this lower bound. Therefore the true marked block between these slopes has squared HS norm tending to λ²||O_g Q O_h||²_HS>0. The absolute physical Bohr difference in that block is |g−h|s/a+O(s²/a) at fixed mesh a, and the positive orientation is obtained by reversing indices if necessary. Vacuum normalization cancels in the difference of logarithms.

For any fixed original compatible period N with positive blank gaps j,k summing to N−2, use the actual reflected marked trace with contributions Z_s^(-1) λ_i(s)^j λ_l(s)^k |(B_s)_(i,l)|² and Z_s=Tr T_s^N. The total of the terms in that positive transition block converges to λ^N||O_g Q O_h||²_HS / Z_0>0. The finite-regulator K is trace class by the factorial coefficients on product links, and bounded norm convergence of the multipliers gives trace-norm convergence of T_s, so the normalization and its limit are legitimate. This is a transition of genuine full positive spatial coupling at every s>0, not an exact atom at frequency zero left after centering. A constant, or an insertion proportional to T_s, is diagonal on the unequal energy blocks and does not alter them.

## Scientific decision

This rules out an extra frequency power uniformly along this anisotropic family merely from gauge neutrality, the cubic scalar site character, isolated kinetic-grade compression, and homogeneous spatial activation near the kinetic endpoint. The site-local spatial mark is not the combined isotropic derivative, which has a different [positive-Bohr estimate at strong lattice coupling](2026-12-03-actual-isotropic-strong-coupling-bohr-source.md). It is certainly not the complete physically normalized scalar stress. Constants can vanish with volume or in the isotropic refinement, and the collapse is in an excited common-energy band. There is no implication for the vacuum gap or the missing invariant-mass moment. The next substantive test must exploit actual combined-source cancellation and not just spatial scalar symmetry. Maxwell and logarithmically soft controls remain mandatory for a positive decay claim.

Independent internal referee checked the exact coefficient, grading, commutator, and slope/period mechanism. [Fixture](verify-wilson-local-cubic-magnetic-bohr.mjs) checks 210,140 exact face-incidence and finite quaternion moment cases; the transfer and SU(2) character arguments themselves are analytic.
