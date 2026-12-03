# Control the complete geometric diffusion term after output integration by parts

**Scope:** the direct second-order coefficient at each fixed compact planar Wilson width b, with constants uniform for this coefficient. This combines, rather than separately taking magnitudes of, the kinetic score and Jacobian terms in the [geometric direct expression](./2026-12-01-geometric-score-attachment.md). The sole remaining direct geometric contribution is the cubic drift. There is no estimate on a fixed-physical-width compact remainder.

Let p(x,y) be the Gaussian kinetic pair tilted by both spatial half-weights and ground amplitudes and normalized. Write Q_g=−∇_y log(M_0ψ_G)(y) and A_g=∇_y Q_g. With R the actual first compact output displacement including its conditional increment noise, and W=e(Z)e(Z′)/ρ²−1 as before, integration by parts in the output moves the entire diffusion coefficient to

    (1/2) E[ ((R·Q_g)²−Rᵀ A_g R) W
                    −2(R·Q_g)(R·∇W)+Rᵀ (∇²W)R ].

This is a signed relation, not a replacement of Q_k by a lower norm term inside a pointwise inequality. We prove the absolute value of this combined diffusion coefficient is O(b²).

## Output ground score versus kinetic score

In a face mode i, Q_g acts on Y with multiplier (1+1/s_i)/2, s_i the modal one-color variance; consequently A_g has operator norm O(b), and the covariance of Q_g also has operator norm O(b). Its pointwise variance is O(1): the sine eigenfunctions have squared bound C/b² and Σ_(k,l≤b)1/s_(k,l)≤C b² using s_(k,l)≥c sqrt(k²+l²)/b. These are different from the O(b²) covariance operator of the kinetic score Q_k=L^(-1)(Y−X). The bound was checked diagnostically at widths 4,8,16,64,256.

A normalized low-mode symmetric insertion into Q_g is O(b^(-1/2)) at a face, and so is a pure unscaled difference insertion. The small scaled difference is no larger. For the local and long fields making up R, continue using the [existing insertion and covariance estimates](./2026-12-01-attached-geometric-width-bounds.md): symmetric and small scaled difference sizes b^(-3/2), b^(-1/2), respectively, and unscaled difference sizes b^(-1/2), b^(1/2); local covariance O(1), long variance O(b).

## Score square and norm piece

Use the same K decomposition and exact W pairing for K=R·Q_g. Its one-hit coefficient squared norms for symmetric and scaled difference insertions are O(b²): a hit on Q_g gives O(b²) by bounded local covariance and O(b) long variance, a hit on the long factor gives O(b) by Q_g point variance, and a hit on the local factor gives O(b) by Q_g operator covariance. These are applications of the same two-color cross covariance trace estimate.

The two-hit coefficient of Z×Z′ uses one symmetric and one unscaled difference slot, and its squared norm is at most O(b³). If Q_g is not hit the product of other coefficients is O(1/b) and the remaining Q_g covariance is O(b). If Q_g is hit, the largest remaining estimates are an O(1) coefficient summed against bounded local covariance, or O(1/b) against a long field with point variance O(b), using a triangle inequality in the latter case. The coefficient in the W pairing is O(1−ρ⁴)=O(1/b), so E[(R·Q_g)² W]=O(b²). Similarly the polarized R vector coefficient fields from the prior bound have squared summed norm O(b) for single hits, O(1) for double hits. Replacing C by A_g of operator norm O(b) gives E[Rᵀ A_g R W]=O(b²).

## Terms that differentiate the source itself

Let φ be the normalized lowest sine mode, R_φ=Σ φ_p R_p, and B=e(Z). Then R·∇W is a constant of size O(s^(-1/2))=O(sqrt b) times B times L=R_φ·Z′, while Rᵀ∇²W R is a constant of size O(1/s)=O(b) times B times |R_φ|².

For L the one-hit contraction U_L+ρV_L comes only from its explicit Z′ slot and is bounded in norm by C sqrt b: E|R_(φ,0)|²≤Cb by the cross covariance estimate with Σφ_p²=1 (subscript 0 removes all low-pair slots). The two-hit coefficient B_L has norm at most Cb. It comes from the Z derivative of R_φ at fixed Z′. If the derivative hits a long field, use amplitude O(sqrt b) and covariance of the remaining local field (norm O(sqrt b)); if it hits the local field, use b^(-1/2) and sum |φ_p| times the remaining long norm O(sqrt b), giving O(b). Applying the [polarized e(Z) identity](./2026-12-01-fast-attached-wick-comparison.md) to K=R·Q_g and L, the resulting mixed term is at most

    C sqrt(b) [ b·sqrt(b) + (1−ρ²) b^(3/2)·b ] = O(b²).

For R_φ itself, the contracted one-hit coefficient U+ρV has squared norm O(1): a long hit at b^(-1/2) leaves bounded local covariance, and a local hit at b^(-3/2) leaves long norm O(sqrt b) summed with Σ|φ_p|≤b. The two-hit coefficient is O(1) because each face carries coefficient O(1/b) by antisymmetry. The same e(Z) formula then bounds E[B|R_φ|²]=O(1), including its double-hit factor. So the Hessian term is O(b).

**Conclusion and next test.** All four terms obey the combined O(b²) diffusion bound, including the formerly unresolved mixed derivative; no numerical sign is used. It still sits next to an undamped odd virtual coefficient bounded by O(b³) and the unresolved output drift S. Next exploit the actual third quaternion jet, after removing spectator-only terms, to control that drift. Only then can one have a joined fixed-coefficient bound; neither such a bound nor this one reaches the coupled physical four-dimensional regime by itself.