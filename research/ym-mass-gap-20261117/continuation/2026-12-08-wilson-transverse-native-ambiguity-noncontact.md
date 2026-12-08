# A permitted native high-pass term is not a Wilson contact insertion

December 8 UTC · Track A C/D1. The [pinned section audit](2026-12-03-pinned-native-section-contracts-do-not-force-divergence.md) excluded a universal exact divergence using a positive periodic sum, but explicitly did not exclude an exact Wilson Schwinger–Dyson contact. We give a different, transverse transported-slot perturbation with actual **nonzero positive-frequency Wilson weight** at all sufficiently small positive isotropic couplings, and except possibly isolated couplings at each fixed spatial volume. It survives a reflection-even, zero-total time contrast. This concerns sections allowed by the local contracts, not an identification of the chosen native evaluator.

## A transverse slot difference admitted by the local contracts

Use a nonaliasing spatial three-torus of side lengths at least five with Wilson SU(2) transfer in time. For distinct mutually perpendicular signed coordinate directions i,j,k let P_ij(x) be the rooted elementary plaquette with these orientations, T_k parallel transport from x+k back to x by the one signed link, and write V_ij(x)=Im P_ij(x). At time 0 let
```
D(x)= average over the 192 ordered signed triples
          |V_ij(x)−Ad(T_k(x)) V_ij(x+k)|²,
D_space = Σ_(spatial x) D(x).
```
Here k is always transverse to the plaquette. The number of triples is 4·3·2·8. This is a real gauge-invariant polynomial quadratic in the two based skew slots in each term and invariant under all signed coordinate permutations. In the source's smooth radial-jet calibration, each transported slot is a² times its common oriented curvature plus O(a³), so D=O(a⁶). Adding any fixed real multiple to the scalar weight-four, slot-degree-two label, and to no other reference coefficient, preserves the local symmetry, unit, smooth Taylor data through degree four, and minimum slot degree, exactly as in the earlier section audit. The stencil has time support from −1 to +1: if k is temporal both plaquettes are spatial; if one of i,j is temporal, k is spatial. The signed average is reflection even. None of these assertions chooses the actual fixed section or preserves all the separate matched terminal/Based data under such a perturbation.

## Exact two-step Wilson kernel at zero coupling

Use the genuine [positive physical Wilson transfer](https://bib-pubdb1.desy.de/record/396349) T_β=M_β K_β M_β with normalized temporal convolution, the entire spatial Wilson action and Gauss-invariant functions. Write A_β=T_β/Λ_β and ψ_β for its normalized positive vacuum. Let B_β be the two-step insertion of D_space, using the actual kernel, divided by Λ_β². This is a real self-adjoint insertion by time reflection. The conditional computation of B_0 uses temporal gauge on this **open two-step block**: site functions at endpoints are gauge invariant and any endpoint gauge projection leaves the formula below unchanged. Temporal gauge produces ordinary independent spatial Haar variables on the middle slice at β=0; both end slices R,S are held fixed. No zero-coupling long-gap propagation is assumed.

* If k is temporal, one plaquette is entirely in the middle slice and the other is in the indicated end slice. The transporter is the identity in temporal gauge. A private middle link makes the first plaquette Haar; its imaginary part has mean zero and squared length mean 3/4. The conditional contribution is 3/4+|Im P_endpoint|².
* If k is spatial and the plaquette is spatial, the two middle plaquettes lie in distinct parallel planes. Each has a private middle Haar link; the transporter is in neither plaquette. Holding the transporter and all other variables fixed, both plaquettes are independent Haar. The result is 3/2.
* If k is spatial and the plaquette uses time, each plaquette in temporal gauge contains exactly one middle spatial link, of the plane's spatial direction. The two links are distinct and the k-transporter is another direction. The same conditional independence and value 3/2 follow, with arbitrary end slices and either time orientation.

There are 48 temporal-k triples and 144 other triples. For either end slice, each undirected spatial plaquette occurs eight times after summing spatial anchors, accounting for the two plane orders and four signs. Therefore on the physical space the exact insertion at β=0 has kernel
```
B_0(R,S) = (21/16)|V_s| + g(R)+g(S),
g(R) = (1/24) Σ_(p spatial) |Im P_p(R)|² ,
```
where |V_s| is the number of spatial sites. At β=0, A_0=P_1, projection onto the constant vacuum. With Q_β=I−|ψ_β⟩⟨ψ_β|, the centered vacuum vector is
```
Q_0 B_0 ψ_0 = g−∫g = −(1/96) Σ_(p spatial) χ_2(P_p).
```
The dimension-three adjoint character is χ_2(P)=4(Re P)²−1. Distinct undirected faces are orthogonal under product Haar: a link in one face and not the other integrates its nontrivial character to zero. Each individual face has adjoint character norm one. Thus the exact squared norm of this vector is N_p/96², N_p=3|V_s|. In particular, spatially summing to remove spatial divergences does not erase it.

## Strictly separated correlations in the actual isotropic family

At each fixed spatial volume the real analytic function b(β)=||Q_β B_β ψ_β||² is defined on β≥0 and locally across zero. Indeed both the transfer and the bounded insertion are analytic in operator norm along the real finite-regulator family. The simple Perron projection of the strictly positive kernel is locally analytic at each positive coupling, and near 0 by continuation of the isolated top eigenvalue. The statements follow from separated Riesz contours at each fixed β, not from a radius uniform in volume or β. The exact value b(0)=N_p/96²>0 implies b(β)>0 for small positive β and away from a discrete possible zero set on (0,∞) at that fixed spatial volume.

At β>0 the temporal Wilson coefficients I_(n+1)(β)/I_1(β) are strictly positive in every irrep (positive Bessel power series). The kinetic factor is therefore injective, as is T_β after multiplying by the strictly positive spatial weights. The top eigenvalue is simple, so for every extra blank gap ℓ≥0 the genuine connected vacuum correlation for blocks whose centers are ℓ+2 steps apart is
```
C_D(ℓ)=⟨Q_β B_β ψ_β, A_β^ℓ Q_β B_β ψ_β⟩ > 0
```
at the claimed couplings. The assertion at any positive gap uses β>0; A_0 is rank one and cannot by itself propagate this vector. At any original finite period fitting both blocks, the sum over strictly unequal transfer eigenvalues has nonnegative terms (the squared self-adjoint matrix entries with the two positive transfer weights). It is strictly positive because it contains a genuine vacuum-to-excited pair from the same vector. This is not a Gaussian proxy, an auxiliary update spectrum, or a covariance with a modified Gibbs law.

The obstruction also survives an exact zero-total time contrast. For any integer d≥1, take the two d-step translates and minus twice the center, embedded in a common (2+2d)-step block. Its insertion is A^d B A^d times −2 plus A^(2d)B+B A^(2d), with (A,B)=(A_β,B_β). The centered vacuum vector becomes (I−A^d)² Q_β B_β ψ_β. Since one is the simple top and every other eigenvalue belongs to (0,1), this vector is still nonzero. Every strictly separated vacuum pairing of the contrasted mark with itself is consequently positive. The same argument tolerates exact symmetric padding to a wider reported stencil.

## What the result decides about the native proof

An exact finite-range contact term would have zero covariance with a sufficiently remote copy of such a mark in the original law. This admissible transverse term cannot be one. It is also not merely a spatial divergence, since D_space retains the nonzero vector. For any other real reflection-even scalar section Ψ on the same law, pad D symmetrically to its time window if needed. At the claimed couplings, the average of the connected self-pairings of Ψ+tD and Ψ−tD, minus that for Ψ, equals t² times the strictly positive connected D pairing. This follows by bilinearity with the actual centering and any common scalar multiplier retained. It remains true after the stated zero-total time contrast. Thus the available local soundness and degree conditions cannot automatically remove the ambiguity by original-law contact cancellation. It does not establish that the **selected** native scalar contains this term, and does not change any matched transfer normalization. The two possible variables of failure are now distinguishable: exact contact is ruled out for an allowed term; its actual normalized source projection and soft spectral size still require proof.

The original [curvature-gradient contact reduction](2026-12-08-compact-wilson-covariant-gradient-contact-reduction.md) is not contradicted: it leaves an interacting curvature-action term and nonlinear remainders, not a zero contact for every direction. No volume-uniform or mesh-uniform lower bound is proved, and isolated couplings may depend on volume. At fixed physical separations during logarithmic refinement the nonzero finite-regulator weight may vanish; this result supplies neither a continuum lower bound nor the missing inverse-five-halves upper. Maxwell, hidden soft weights and the normalization controls remain. Next test a structural **noncontact** cancellation of the actual stress scalar, or pay its surviving exact reflected source norm; do not replace it by an arbitrary section consistent with the smooth symbol.

[Exact fixture](verify-wilson-transverse-native-ambiguity-noncontact.mjs) checks 960 signed conditional cases with 420,480 exact binary-tetrahedral angular nodes, 2,046 endpoint multiplicities, and 576 distinct-face adjoint contractions. The finite subgroup checks compute only the required second quaternion and fourth character moments; the conditional Wilson calculation and positive-transfer continuation are analytic. Separate mathematical review pending.
