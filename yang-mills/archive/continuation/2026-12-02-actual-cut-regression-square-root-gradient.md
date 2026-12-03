# A square root of the actual cut regression has a trace-normalized Wilson gradient bound

2026-12-02 UTC. This is an estimate on a specified smoothing of the **actual complete signed trace projection**. It is not an infrared rate, an inequality for the unsmoothed projection, or a mass-gap claim.

## Direct gradient estimate without differentiating a signed source

Fix the actual bare finite SU(2) Wilson torus with two complete antipodal spatial cuts B. Use the balanced site reflection geometry of the [positive spatial trace response](2026-12-02-positive-spatial-bare-cut-trace-moment.md). The strict left and right fields L and R are iid via reflection conditionally on B. Write the action exponent as beta times S, with S=S_L+S_R+S_B where S_B is the pure cut action. Fix product rotations of the cut links, X_b maps a positive cut edge U_b to exp(t A_b)U_b with fixed imaginary quaternions; X is the generator on all chosen cut edges and fixes every strict interior variable. Set A=sum_b |A_b|².

Let G(L) be any real L² function of the strict left coordinates, with no explicit B argument. For h_G(B)=E[G|B], exact differentiation of the **true normalized** left density gives

    X h_G = Cov(G,Y_L | B),       Y_L=beta X S_L.

Pure cut terms, conditional normalizers and the unused right half cancel from this derivative. With reflected coordinate conventions, Y_R=beta X S_R has the same conditional distribution as Y_L. More precisely reflection fixes the stored cut coordinates; if a positive orientation is represented by the inverse in one half, its derivative is transported by reflection. The complete score is Y=Y_L+Y_R+beta X S_B. Conditioning on B and full L gives E[Y²|B,L] >= Var(Y_R|B)=Var(Y_L|B). Consequently

    |X h_G|² <= E[G²|B] Var(Y_L|B) <= E[G²Y²|B].

Integrate in the actual cut marginal. Since X leaves G unchanged and preserves product Haar, integration by parts of X(G²Y exp(beta S)) gives the exact identity

    E[G²Y²] = -beta E[G² X² S] <= C beta A E[G²].

The final constant is absolute: each plaquette second derivative in the product direction has absolute value at most (sum_{b in the plaquette}|A_b|)², at most four slots occur and each ordinary unoriented cut edge belongs to at most six plaquettes. No flatness, cutoff-uniform density ratio, signed-source supremum or latent-extremum assumption enters. This proves a linear beta bound rather than the naive quadratic beta cost in the same input norm. At a fixed finite regulator, bounded strict-left G suffice for integration by parts, and general G follows by truncation; the kernels and their derivatives in B are bounded at that regulator, or equivalently one can use closedness of the weak derivative.

This alone does not resolve physical normalization. Choosing G as a conditional projection on an inner shorter collar inside the left half does give the right tower relation, but its L² norm is not automatically a balanced reflected two-point on the original torus. Both boundaries of that collar cannot be treated as an antipodal pair in the same half. We do not replace the unequal-period weight by an assumed bounded ratio.

## An exact regression power that pays the true physical norm

Let H_L and H_B be the two L² spaces for the strict-left and cut marginals of the *same* actual law. Define the contractive conditional expectation P:H_L→H_B, with P* the reverse conditional expectation. Set Q=PP*, so Q is a positive self-adjoint contraction. It is the conditional resampling operator cut → strict interior → new cut, with actual complement integrated out, not the spatial transfer matrix. By polar decomposition P*=U Q^{1/2} with U a partial isometry into H_L, and PU=Q^{1/2}, including zero on the kernel. Thus

    ||X Q^{1/2} h||² <= C beta A ||h||²

for any cut vector h, by using G=Uh. For t>=1/2 choose G=U Q^{t-1/2}h instead, giving C beta A ||Q^{t-1/2}h||². For h_ε=1_[ε,1](Q)h, choose G=U Q^{-1/2}h_ε and obtain C beta A ε^{-1}||h_ε||². These assertions are on the exact actual cut probability, preserve gauge invariance (the two conditional expectations intertwine the gauge transformations of the joint law), and need no difference across UV history branches.

Now take h=h_r=E[F_r|B] for the genuine signed physically normalized double-position trace arm. Its squared norm is exactly the original positive reflected response B(r), not a raw coincident source norm; the same finite regulator appears throughout. For example the sum of gradient norms along any finite collection of prescribed directions is controlled by C beta B(r) times the sum of squared direction sizes. This does not give a dimension-free trace of the full gradient tensor. The smoothing loss obeys

    ||h-Q^{1/2}h||² <= <h,(I-Q)h> = E Var(h(B)|L).

The last equality is the exact conditional-variance identity for the true resampling, not a bound on that variance. Since h=PF_r with F_r in the strict left, it has no component in ker Q, but that says nothing quantitative about near-zero Q mass. In fact for any explicit tolerance one can retain the part in [ε,1], giving the gradient bound above at the cost of the exact missing low-Q source mass ||1_(0,ε)(Q)h||². This is an eigenvalue of conditional regression, not a physical energy difference.

## What remains

The proof identifies a genuine source-normalized directional estimate for the smoothed complete cut signal without an unbalanced auxiliary source norm. It does not show the missing variance is small on the physical lattice, supply useful cutoff scaling for all cut directions, or bound spatial decay of that signal. An interacting estimate of the strict-left conditional variance with the actual trace, or a direct full spatial cut estimate in a more useful metric, remains needed. Separation alone, and neutral gauge-invariant modes in particular, do not imply such a variance estimate. The argument is compatible with transverse Maxwell, soft logarithmic or hidden spectral weight, and does not use perimeter or coherent-curvature assumptions or an absolute error as a relative error. The inverse ninth anchored / third invariant-mass moment is still open. Independent internal review checked the score transfer from the unused reflected arm, the normalization gap for an inner collar, and the exact polar decomposition. No formal verification, outside review or novelty claim.
