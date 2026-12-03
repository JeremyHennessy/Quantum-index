# Actual native-type skew slots: the local Haar-neutral relative loop need not be a constant

December 3, 2026 UTC. Track A / C,D1. This tests how the [common-word Haar cancellation](2026-12-03-wilson-matched-word-haar-and-retained-gram.md) can and cannot enter an actual finite local scalar stencil. The [pinned transported slots](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/PathActions.lean#L37-L53) transport a plaquette skew-curvature value to a base point. For SU(2), identify it with the imaginary quaternion part in the usual color metric, up to its fixed conventional scalar. Work on the unchanged homogeneous finite-regulator Wilson law. The [fixed actual trace lift](2026-12-02-native-trace-single-scalar-section-and-coherent-calibration.md) uses one selected polynomial Ψ. The [section-contract audit](2026-12-03-pinned-native-section-contracts-do-not-force-divergence.md) shows that the selection is not a literal clover expression. We do not replace Ψ by the test used here or infer its coefficients from covariance of the test.

## Exact conditional skew-slot channel on one shared link

Consider two based plaquette words traversing the same oriented link U once, and otherwise retained. After a shared cyclic rebase write the slot holonomies as VU and WU, where V,W are unit quaternions determined by the complement of U. Closed words starting UV,UW can be put in that form by simultaneously conjugating by U^-1, which preserves the imaginary dot pointwise. Reversed orientation is accounted for by a minus sign on the imaginary part. In the conditional Wilson bath for U, let b=beta|S| be the staple concentration and q its unit direction (arbitrary at zero). Let k=κ_2(b), the normalized type-two central convolution coefficient.

The character χ_2(q^-1 U)=4(U·q)²−1 and transverse rotational symmetry give the exact probability moment
```
E[ U U^T | exterior ] = (1−k) I/4 + k q q^T.
```
Since Im(A)·Im(B)=Re(A conjugate(B))−Re(A)Re(B) and Re[(VU) (WU)^-1]=r=Re(VW^-1), it follows that
```
E[ Im(VU)·Im(WU) | exterior ]
  = 3r/4 + k [r/4 − Re(Vq) Re(Wq)].
```
For identical V,W, r=1; for different returns, the Haar-neutral piece is generally nonconstant. In both cases the type-two term may be substantial on a fixed stencil, because k→1 when b→∞. This expression keeps the two terms and the original conditional density, not a replacement by Haar. In particular the size of the neutral piece alone does not bound the conditional readout.

For any signed linear combination of such imaginary slots whose return quaternions are V_j, put R=Σ_j c_j V_j (not necessarily unit). The exact conditional square is
```
E | Im(R U) |² = (3+k)|R|²/4 − k Re(Rq)² .
```
This is a test for any explicit quadratic sector of that form. It does not apply without checking traversal, the slot transports and the actual source polynomial.

## A native-admissible test whose Haar-neutral part has thermal-size variation

Take the two opposite-side elementary plaquettes on the same plane sharing a link. Traverse that link in the same direction in both loops; their smooth leading curvatures then have opposite signs. The test D=|Im(VU)+Im(WU)|² is a smooth high-pass square: on a smooth radial jet input the plus sum is O(a³); D is O(a⁶). A finite signed-permutation average of such high-pass squares is compatible with the degree-four section ambiguity; this is not a claim that the chosen Ψ has this contribution, nor an identification of the projection of the symmetrized polynomial on one selected link. For the illustrated term D the conditional **Haar** piece is (3/4)|V+W|²=(3/2)(1+r), where r=Re(VW^-1) is a six-link return loop.

This retained scalar is not only nonconstant on admissible configurations. It has genuine original-law thermal variation. Choose a private return edge v in one of the opposite plaquettes; it appears exactly once in r, and all other links fixed make r a unit real-linear functional of v. Given all other original links the private hinge has an actual compact vMF conditional with concentration at most 6 beta. Its covariance has minimum eigenvalue at least c/(1+b)^2. To see this for large b, the radial variable 1−x under exp(bx)sqrt(1−x²) has two disjoint intervals [1/(2b),1/b] and [2/b,3/b] with probabilities bounded below by constants (the axial normalizer is at most C b^(-3/2) after extracting exp(b)). Their separation bounds axial variance below by c/b². Transverse variance equals I_2(b)/(b I_1(b)) and is at least c/b for large b. For compact bounded b positive covariance and continuity give a common lower bound. Thus Var_full(r)≥c/(1+beta)^2 by total variance, without fixing any preferred exterior configuration.

Conversely 1−r=|V−W|²/2≤2[(1−Re(VU))+(1−Re(WU))] pointwise, by the quaternion chord triangle through U^-1. The genuine original [marked-action moments](manuscript-partial-color/MIDPOINT-ACTION-PROOF-2026-12-03.md) on qualifying pages give uniform fixed L^p bounds for beta(1−r). On those pages Var_full(beta r) is bounded above and below by positive constants at large beta. The lower is **not** a spatial covariance lower bound and says nothing about the full observable D, because the type-two contribution can cancel it. It prevents treating the Haar-neutral relative part of every native-admissible test as an exactly constant or thermally negligible quantity.

## Consequence and verification

For the actual normalized trace the next needed input is the coefficient-level chosen Ψ or an interacting estimate invariant under the allowed high-pass ambiguity that controls the combined relative and type-two terms. The label O(4)-scalar, gauge invariance, weight-four matching, or a single-link Haar identity not phased to the true conditional bath cannot decide that. [Concurrent interacting ribbon screening](2026-12-03-wilson-interacting-ribbon-typical-row-screening.md) is complementary: it reduces conditional endpoint influence on restricted geometry and retains side-exterior fields, not a bound on native slot coefficients. Maxwell and coherent-field falsification controls still apply. No mass-gap or novelty claim.

Separate internal referee checked the exact shared-slot projection and opposite-side geometry. [Fixtures](verify-wilson-native-type-slot-neutral.mjs) check 1,728 exact mixed expectations and 1,728 exact signed-square algebra cases using finite isotropic quaternion laws. They are not an SU(2) simulation of the ambient thermal variance; the latter is analytic.
