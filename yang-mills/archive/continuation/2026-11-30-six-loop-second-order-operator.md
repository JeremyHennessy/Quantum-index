# Uniform second-order operator for the true six-loop Wilson band

Research only; open boxes at fixed spatial spacing, v=g/t, t≥C(P+1)² with P the number of faces, and g sufficiently small. The [exact full six-loop band](2026-11-30-full-six-loop-first-order-spectrum.md) of the physical normalized discrete Wilson transfer is unitarily equivalent in energy to
     
    E₆(t) I + g M₆ + g² M_(6,2)(t) + O(|g|³ ℓ^K),    ℓ=1+log(1/|g|),
     
in operator norm, uniformly in box and t. Here M_(6,2) denotes the finite-volume second Taylor coefficient in the free-band canonical rotation (with the Taylor factor 1/2 included). In particular each of the extremal first-order slope groups s=±√3/2 is equivalent to
     
    E₆(t) I + g s I + g² Π_s M_(6,2)(t) Π_s + O(|g|³ ℓ^K)
     
on the coefficient space of one state per cube. Its nearest-neighbor entries are the [nonzero hop](2026-11-30-six-loop-second-order-cube-hopping.md) r²/[96t(1−r⁴)], with all other off-diagonal entries zero. The diagonal need not be constant near an open boundary and is not computed here. This gives true-band uniform control of the second-order coefficient, not just a finite-volume derivative identity. It has the existing controlled-growth restriction and no spatial-continuum conclusion.

## Filtered Gram expansion and identification of the unitary convention

Put k=floor(t/10), X=U^k, x₆=exp(−kE₆(t)/t). Use the six-loop centered source map a and b=W_t(X)a as in the [whole linear-band proof](2026-11-30-full-six-loop-first-order-spectrum.md), with nuisance zero multiplicity at least four and finite spin caps for jets through degree three. Denote by P_band the actual full band projector and by F=P_band b its source map. The filtered true map has the same finite Taylor jets through degree three as its band projection at each fixed t and box near g=0. Therefore (X−x₆)^3 b starts at order three. Uniform two-source slab estimates, spatial coefficient decay, and the Schur summation give its operator norm O(|g|³ℓ^K), by taking the squared Gram remainder at degree six. The uniform spectral separation of the band from its complement gives ||b−F|| of the same order. Consequently the aligned quadratic forms F*F and F*(X−x₆)F differ from b*b and b*(X−x₆)b, respectively, by O(|g|⁶ℓ^K); the cross terms vanish by spectral projection. Both latter matrices have uniform operator Taylor expansions through order two with remainder O(|g|³ℓ^K) by the same entrywise-to-Schur argument. This requires no uniform analytic complex contour for the true infinite-volume cluster.

At fixed t and box write T_c(g) for the analytic canonical unitary carrying the free cluster P₆ to P_band near g=0. In its coordinates the actual blocks and projected source have expansions
     
    T_c* X T_c|_(P₆) = x₆ I + g B₁ + g² B₂ + …,
    T_c* F|_(P₆) = I + g D₁ + …,
     
where the notation identifies the free array space with the free trace basis. Crucially D₁ is self-adjoint. To compute it, the first derivatives of P_band and T_c have no within-cluster entries. The change of vacuum in the source contributes the matrix ⟨f_i,f_j Ω′(0)⟩, symmetric real because all traces and the normalized ground derivative are real. The derivative of centering is a constant vector and is killed by P₆. The scalar filter contributes W_t′(x₆)B₁, also self-adjoint. This exhausts the first derivative after projection.

Writing G=F*F and A=F*(X−x₆)F, the fixed-volume coefficients are
     
    G = I + 2g D₁ + O(g²),
    A = g B₁ + g²(B₂ + D₁B₁ + B₁D₁) + O(g³).
     
Their uniform finite-order bounds follow from the two underlying Gram matrices above, not from the finite-volume analytic radius. In particular B₁, D₁ and B₂ are uniformly bounded by those coefficients. The polar unitary F G^(-1/2) maps onto the entire actual band by the exact rank. Its represented X block is x₆ I+G^(-1/2) A G^(-1/2). In the quadratic coefficient the D₁ products cancel exactly. Thus that block is x₆ I+g B₁+g² B₂+O(|g|³ℓ^K) uniformly. The scalar-centered logarithm has a convergent operator power series there, yielding the energy expansion with exactly the canonical coefficients through degree two. This proves that the cross-cube coefficients from the canonical rotation are unchanged by the use of the source polar unitary.

## Separate the extremal slopes

After subtracting E₆(t) and dividing by g, the represented operator is M₆+g M_(6,2)+O(g²ℓ^K). Each extremal eigenvalue s of M₆ has a fixed separation from its neighboring slopes, independent of the box. A fixed-size resolvent contour shows that the corresponding perturbed spectral projection is O(|g|) from Π_s. Use its direct rotation S to the unperturbed slope space. The compression of S* M₆ S differs from sI only by O(g²): subtract sI on the full space and use that M₆−s annihilates Π_s, so the remaining quadratic form contains two complementary components of order g. Compressing S* M_(6,2) S costs only O(|g|) before multiplication by g. Restoring the factor g proves the displayed extremal formula uniformly, with the same nonzero hop and with multiplicities fixed by the earlier rank theorem. The sign of g reverses order of energy groups but not the coefficient statement.
