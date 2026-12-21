# Odd highest weights on a periodic lattice: exact reflection signs and a center-trivial survivor embedding

December 21 UTC · Track B · additive practical scope of the symmetry result. The [frozen manuscript](MANUSCRIPT.md) is unchanged. The earlier [periodic scalar embedding](SYMMETRY-ISOTYPE-SURVIVORS-2026-12-03.md) used real integer-spin carriers. Here the half-integer case is tracked exactly, including a center obstruction and a concrete way around it that changes only 3L labels. No physical energy or originality certificate.

## 1. What is established before this comparison

[Baez, *Spin Networks in Gauge Theory*, §2 and the fixed-graph orthonormal basis statement](https://arxiv.org/pdf/gr-qc/9411007#page=6), gives the Peter–Weyl and vertex-intertwiner decomposition, including dualization under orientation reversal. [de Forcrand and von Smekal, *'t Hooft Loops, Electric Flux Sectors and Confinement*, finite-torus electric flux construction](https://arxiv.org/pdf/hep-lat/0107018), use the established center-sector splitting. The invariant bilinear form and its symmetry are ordinary SU(2) representation facts. These sources do not by themselves put the [specified simultaneous proper-cut survivors](NEAR-EQUAL-ISOTYPE-STABILIZER-2026-12-03.md) in the center-trivial, translation-invariant scalar sector on an odd torus with almost all labels odd. Conversely this construction does not address flux free energies or spin-network dynamics.

For V_n=Sym^n C² take the unitary invariant complex bilinear form b_n from the n-fold invariant alternating determinant. It satisfies b_n(w,v)=(−1)^n b_n(v,w). Normalized link matrix coefficients may be written
```
 f_(v,w)(U)=sqrt(n+1) b_n(v,D^n(U)w).
```
Haar Schur orthogonality gives the tensor isometry. Simultaneous gauge transforms at the two ends act as fundamental carrier representations on v and w in this all-outward convention. Inverting a link gives the **exact** rule
```
 f_(v,w)(U^-1) = (−1)^n f_(w,v)(U).
```
Indeed move the unitary group action across the invariant form before exchanging its two slots. Thus a spatial signed permutation acts by the actual slot/site permutation and by the product of (−1)^(edge label) over reversed edges. No local independent sign choices are made.

## 2. A genuine obstruction for homogeneous odd labels

On a cubic torus of L³=V sites with every edge of highest weight n, a symmetry reversing r coordinate directions contributes (−1)^(nVr) before the local slot actions. For odd n, even L this factor is +1 for every signed permutation. Thus the earlier scalar construction extends with local **ordinary cubic-fixed** survivor spaces even though individual edge forms are alternating.

A center operation in direction μ multiplies the L² positive-direction links through any one transverse cut by −I. On the whole homogeneous label sector its eigenvalue is (−1)^(n L²), **independent of the local intertwiners**. For odd n on odd L all three eigenvalues are −1. No choice of cubic isotype or vanishing total lattice momentum repairs this; any claim to embed that entire homogeneous sector with trivial center would be false. The reflection sign for odd L is the product of the three coordinate signs, not the determinant character, and is distinct from the center obstruction.

## 3. Sparse winding repair on the actual odd torus

Take odd L≥3 and odd n, with n sufficiently large and common K/n→1/4 as in the existing theorem. Start with n on all edges. On each of the three coordinate circles through the origin assign n+1 to its L winding edges. These three circles intersect only at the origin and have no shared edges. Thus there are exactly 3L altered edges. A transverse cut in direction μ has exactly one altered edge, so its center sign is (−1)^(L²−1)=+1. At a nonorigin axial vertex two opposite carriers are even n+1 and four are odd n; at the origin all six are even; elsewhere all six are odd. Each local parity sum is even and the near-equal actual cut theorem applies. This is a fixed label assignment on the original periodic graph, not twisted boundary conditions.

Let d_off and d_origin be dimensions of the full cubic-fixed local survivor spaces at the homogeneous odd and homogeneous even stars. Let d_axis be the dimension of the local survivor space fixed by the 16-element signed-permutation subgroup preserving the particular even antipodal axis of an axial star. The [near-equal subgroup theorem](NEAR-EQUAL-ISOTYPE-STABILIZER-2026-12-03.md) pays all three dimensions: each grows at least as c n³ for a positive constant independent of L. It keeps the existing lower 229/384 inside the respective local trivial isotype for these sequences; it does not change the frozen equal-label 871/1536–53/64 bracket. Winding labels match at both ends of every edge, so the tensor of these local survivor spaces lies in the true Gauss space and every stated local soft cut annihilates it.

The origin-fixed cubic group preserves the label assignment. In each flipped direction exactly V−L odd edges are reversed, an even number. Therefore the full reflection sign is +1. Identify axial bases across the three axes by any signed permutation carrying their even pair to the new axis. That identification is independent of the chosen permutation on these fixed subspaces, because two such choices differ by their label-preserving stabilizer. In those bases the cubic group acts just by permuting sites among equal-dimensional factors. Its trace is a product of positive dimensions over site cycles. The finite averaging projector consequently gives dimension at least
```
 (d_off)^(V−3L+2) (d_axis)^(3L−3) d_origin / 48
```
for the origin-fixed cubic scalar subspace.

Finally the translated label assignments are distinct: each has a unique site with all six even carriers, locating its center. Peter–Weyl spaces for distinct assignments are exactly orthogonal. The normalized sum V^(-1/2)Σ_x T_x of translates is therefore an **isometry** on the fixed-pattern subspace, intertwining origin-fixed cubic rotations with rotations of the translated orbit. Its image has zero lattice momentum, is cubic invariant and center trivial, and retains every soft-cut exclusion. No additional 1/V loss in the dimension is justified here. This construction gives an exponentially large physical subspace for sufficiently large fixed n as L varies.

The bare round-metric kinetic increment compared with homogeneous odd n is 3L[(n+1)(n+3)−n(n+2)]=3L(2n+3). This arithmetic is not a bound relative to the true vacuum or an estimate on magnetic dynamics. Comparing a fixed-label subspace does not measure the Wilson spectral gap or stress overlap.

## Priority and verification

Classification: the spin-network basis, duality signs, center flux and symmetry averaging are established. Their application to the explicit sparse mixed-label repair and the **simultaneous** cut-survivor local isotypes is a scoped extension, priority unresolved. The construction neither changes the local rank asymptotics nor establishes readiness beyond B. [Fixture](verify-paper-ii-odd-carrier-periodic-embedding-2026-12-21.mjs) passed 3011408 integer or finite-direction checks of bilinear symmetry, rotation reversals, transverse cuts, tensor cycle traces and label geometry. These checks support the algebra; Haar orthogonality and the exact counting argument prove the assertions for the full family.
