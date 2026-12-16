# Joint Wilson curvature modes: signed contrasts and the unpaid common mode

December 16 UTC · Track A C/D1 · base 1bc069a492235eb43e8a6a996c5d987cd854d43d.

**Result.** An exact original-law estimate couples the full same-cut and cross-cut quadratic dictionaries before using a bare moment. In the actual transported curvature Gram basis, all normalized source responses are jointly square summable with weights set by the *two* involved Gram eigenvalues. This pays signed collective contrasts if their actual joint second moment is small, even when either cut by itself has extensive coherent curvature. A massless control shows the common quadratic can still be completely missed by these contrasts.

## 1. Actual compact estimate on the full signed quadratic span

Keep the selected tangential links b of the two stored cuts, the retained spectators z, source h_j, information loss D_j and marginal partial generator L from the [original-law collar proof](2026-12-16-wilson-cut-bochner.md). Use the [factored spectator paths](2026-12-16-wilson-dense-cut-operator-budget.md), joining the roots of all distinct selected faces to a common retained root. Transport the imaginary part of the face holonomy to that root, writing X_i(z,b) in R³ for each face on either cut. Every X_i transforms by the same residual global adjoint action; X_i dot X_k is therefore gauge invariant. The path can traverse arbitrarily many spectator links. No derivative below hits it.

Let N be the total number of these faces, let G_ik=E[X_i dot X_k] under the exact original finite Wilson law (uncentered), and take any deterministic symmetric real N-by-N matrix M. For phi_M=(1/2) sum M_ik X_i dot X_k one has, at beta >=1 and under the same collar hypotheses,

    |<h_j,L phi_M>|² <= C D_j [ ||M||_F² + beta Tr(M² G) ].       (1)

C uses only local incidence and the group metric. It does not depend on N, separation, path length, beta, or exceptional configurations. This estimates the actual normalized source's auxiliary divergence responses and does not change the source normalization.

**Proof.** Arrange imaginary coordinates in a Euclidean vector X and let J=d_b X in orthonormal tangent frames. Local incidence, including bounded overlap on one cut, gives ||J||op <= C pointwise: each link meets finitely many faces and each face meets four links, so Cauchy–Schwarz in each face and summation prove the estimate. For P=M tensor I_3, the gradient is J* PX. The covariant Hessian consists of J* P J and the contraction of the face Hessians with PX. The former has Hilbert–Schmidt norm <= ||J||op² sqrt(3)||M||F. For each selected ordered link pair, the latter has only boundedly many contributing faces, and each face contributes to at most sixteen link pairs, with uniformly bounded covariant derivatives. Its squared norm is therefore <= C||PX||². Pointwise gradient squared has the same estimate. The original full-to-marginal partial Bochner inequality then bounds the response by C D_j (||M||F²+beta E||PX||²), dropping the nonpositive marginal norm term. The identity E||PX||² = Tr(M² G) follows by expansion (G is positive semidefinite by its definition). In particular, neither Euclidean energies of separate cuts nor off-diagonal coefficients alone suffice for this estimate. The earlier cross-cut bound with factored paths is recovered by taking only the off-diagonal blocks of M (the harmless factor of two is absorbed in C).

## 2. Simultaneous response bound and a real cancellation

Use a real orthonormal eigenbasis e_i of G, with eigenvalues lambda_i >=0, and modal curvatures Z_i=sum_k e_i(k) X_k. Write B_ik=(1/2)<h_j,L(Z_i dot Z_k)>. In that basis the right side of (1) has diagonal quadratic cost

    sum_i,k |M_ik|² [ 1 + beta(lambda_i+lambda_k)/2 ].

Indeed Tr(M² G) first weights row i by lambda_i; symmetry of M gives its symmetrized form. Taking the symmetric test M_ik=B_ik/[1+beta(lambda_i+lambda_k)/2] in the same inequality and canceling its nonnegative norm proves

    sum_i,k |B_ik|²/[1+beta(lambda_i+lambda_k)/2] <= C D_j.       (2)

The ordered sum counts both off-diagonal entries; this is the Frobenius pairing and no factor of two is missing. This is joint control, not an assertion that one can spend the same D_j independently in every mode. It is valid even in degenerate eigenspaces and does not claim that a Gram eigenvalue is a physical transition energy.

For two normalized disjoint-cut profiles u,v, define X_u,Y_v in the common-root frame. Take M=(u−v)(u−v)^T on the combined profile space. Equation (1) gives

    |<h_j,L(|X_u−Y_v|²/2)>|² <= C D_j [1 + beta E|X_u−Y_v|²].

Thus if the actual two-cut transported fields are synchronized in this direction, the signed quadratic difference pays a bounded cost although beta E|X_u|² and beta E|Y_v|² may both diverge. The diagonal terms in the difference's preimage are essential; separately estimating them or replacing the uncentered G by conditionally centered cut variances loses the exact cancellation. Neither synchronization nor smallness of E|X_u−Y_v|² through physical refinement is assumed as a Wilson result.

## 3. Falsification: an arbitrarily cheap contrast can miss the complete predictor

Use the same nonzero transverse periodic Gaussian mode as in the [cross-cut control](2026-12-16-wilson-cross-cut-probes.md), with u,v the two symmetric cut values, x±=(u±v)/sqrt(2), and positive independent Gaussian variances lambda±. The domain-Markov origin is classical (see [Sheffield, §2.6](https://arxiv.org/abs/math/0312099)); here we use the exact finite-period Gaussian conditioning with both retained cut values. The normalized centered middle quadratic has retained predictor a nonzero multiple of Y+=x+²−lambda+. But the marginal generator applied to (u−v)²/2=x−² gives only −2(x−²−lambda−)/lambda−, orthogonal to Y+ even when the two cuts become arbitrarily correlated. In fact every sufficiently smooth centered function of x− and its generator image remains orthogonal to Y+. For the finite-period sequence with fixed cut separation and positive mode frequency tending to zero, correlation tends to one; the common predictor does not thereby acquire any contrast projection. This is a relative projection statement (the parent predictor's amplitude may itself vary). A nonlinear compact Wilson common mode is not asserted to be Gaussian or to have that size. The control excludes inferring payoff of the absolute stress signal from a low-cost contrast, rather than excluding every Wilson-specific route.

**Decisive next test.** Prove that the actual stress predictor's projection onto the high-cost common block is small, or obtain a different interaction identity that pays it without taking the curvature Gram cost as an assumption. Preserve the full neutral common block and uncentered exterior term. Do not use (2) as a new inverse-moment or physical-propagation bound. The inverse-5/2 stress target and common dense physical threshold remain open.

**Checks.** The [fixture](verify-wilson-joint-curvature-gram-2026-12-16.mjs) verifies basis change, ordered Frobenius conventions and symmetrization over exact Sylvester transform fixtures (dyadic powers and bounded integers), and checks the independent common/contrast Gaussian calculation, 181,992 assertions. The proof uses local derivative incidence and algebraic duality, not the fixtures or an assumed bound on G. No external referee, scientific priority or mass-gap claim.
