# Typical Wilson fields saturate the whole-section replica bound

December 10 UTC · Track A C/D1 · actual compact SU(2) Wilson law, not prescribed exterior paths. The [normalized replica bridge](2026-12-10-wilson-wired-replica-bridge.md) reduced one candidate comparison to positive Ising strengths summed across full transverse sections. This batch proves those strengths are **extensive on typical input**, even when the actual source weight is retained. The proof gives a local two-link thermal lower event uniform over all surrounding fields. The normalized whole-section *upper certificate* then tends to one, so it cannot pay physical decay by itself. It is not a lower bound on the true Wilson covariance.

## 1. Scope and one-link score budget

Use the original isotropic finite four-dimensional nonaliasing periodic Wilson ensemble (enough sites for four distinct edges on each face), with normalized product Haar and exponent \(S(U)=\beta\sum_p W_p(U)\), \(W_p=\Re U_p\) in unit-quaternion coordinates. Two replicas \(U,V\) are independent **before** any unordered-pair conditioning. Fix a spatial longitudinal coordinate \(\mu\); assign each stored positive-oriented link, including retained temporal links, to the slab of its basepoint in that coordinate. For a \(\mu\nu\) face with \(\nu\ne\mu\) transverse, exactly one link \(f\), its transverse edge at \(x+\hat\mu\), lies in the next slice; the other transverse edge \(e\) at \(x\) and the two longitudinal links lie in the earlier slice. Choose any one transverse direction \(\nu\), preferably spatial when using temporal tree gauge. This geometry includes periodic closing seams. No sparse interaction or approximation is used.

In the **first replica only**, condition on every variable except one link \(z\). Its log action is \(\kappa z\cdot o+\mathrm{const}\), where \(o\in S^3\), \(0\le\kappa\le D_*\beta\) and \(D_*\le6\) is the number of incident elementary staples in the usual four-dimensional geometry. This is the [classical one-link Wilson density](https://journals.aps.org/prd/abstract/10.1103/PhysRevD.21.2308); collecting oriented quaternion products derives it directly. For \(\ell(z)=\kappa z\cdot o\), compact sphere integration by parts gives the exact score identity
\[
    \mathbb E_\ell\|\nabla\ell\|^2
              =-\mathbb E_\ell\Delta\ell
              =3\kappa\,\mathbb E_\ell(z\cdot o)\le 3D_*\beta.
\]
Indeed the integral of \(\operatorname{div}(e^\ell\nabla\ell)\) is zero and the first spherical harmonics on \(S^3\) have Laplace eigenvalue −3. This does **not** assume any lower bound on κ, typical action, or distance from a flat gauge. It is a compact Haar integration-by-parts application; compare [Diez and Miaskiwskyi, Lemma 3.1](https://arxiv.org/pdf/2203.11607#page=12) for established compact-group moment methods (the displayed identity is derived here directly).

Now condition instead on the full second replica and all first-replica links except \(U_e,U_f\) on the chosen face. By taking the conditional expectations of the one-link score bounds, the event \(G\) that both actual log-action gradient norms are at most \(G_*\sqrt\beta\), with \(G_*^2=12D_*\), has conditional probability at least 1/2. No claim of independence of \(U_e,U_f\) or their gradients is needed.

## 2. A finite exact mixed rotation forces a crossing coefficient

As in the previous bridge, write \(A_i=(U_i+V_i)/2,\ B_i=(U_i-V_i)/2\) in stored orientation. Adjoint for a reversed edge is real-linear. The strength of a particular binary row S on a face is
\[
          J_{p,S}=2\beta\,\Re\prod_i(A_i^{\rm or}\ {\rm or}\ B_i^{\rm or})
\]
with \(B_i\) chosen at positions in S. Relabeling an unordered pair changes only signs of the corresponding coefficients, never their absolute values.

Let the two longitudinal links on the face be \(h,j\). For each pick the larger of its \(A\) or \(B\) in norm; each such fixed factor has norm at least \(1/\sqrt2\), since \(\|A\|^2+\|B\|^2=1\). Always use \(B_f\) at the unique later-slab edge. There is a unique choice of \(A_e\) or \(B_e\) that gives odd parity at the earlier slab. The resulting true face row has either two or four B factors and projects to the seam vector. This selection depends only on fixed longitudinal pairs. Use the *sum of absolute coefficients* in the comparison, so no sign or cancellation assumption is made.

Take \(\varepsilon=\beta^{-1/2}\le1\) and the three orthogonal unit imaginary quaternions \(I_a\). Consider the 36 fixed translations that replace the two first-replica stored links by
\[
     U_e\mapsto e^{s\varepsilon I_a}U_e,\quad
     U_f\mapsto e^{t\varepsilon I_b}U_f,
     \qquad a,b\in\{1,2,3\},\;\;s,t\in\{+,-\}.
\]
For either chosen half-sum or half-difference at e, the exact plus/minus difference equals \(\sin\varepsilon\, I_a U_e\); similarly for the factor at f. Adjoint if required preserves norms and tangent orthogonality. In the signed four-corner mixed difference of \(J_{p,S}\), constants and first-order terms therefore cancel **exactly**. Its magnitude is \(2\beta\sin^2\varepsilon\) times the absolute bilinear quaternion pairing of the two tangent unit vectors with the two fixed factors inserted in the physical order.

In four Euclidean dimensions, that real bilinear pairing equals a Euclidean pairing with an orthogonal map times the product of the two fixed norms. This follows from quaternion multiplication and conjugation after cycling the real part. The two tangent spaces, after applying the map, are 3-planes; their intersection has dimension at least two. Equivalently the cross-Gram of any two orthonormal 3-frames has squared Frobenius norm at least two. Hence some choice a,b gives pairing magnitude at least \(\sqrt2/6\), including the product of the fixed norms. Since \(\beta\sin^2\varepsilon\ge1/2\), one of its four sign configurations has \(|J_{p,S}|>1/32\). This is uniform in all initial first-replica links and in the whole fixed second replica, including antipodal representatives. No generic nonvanishing or chosen alignment is needed.

On \(G\) all 36 translations have a bounded change in the **actual** first-replica log action. The two directional first derivatives contribute at most \(2G_*\) for paths of length \(\varepsilon\). Along the simultaneous great-circle paths the second derivative of each affected Wilson plaquette is at most \(4\beta\varepsilon^2\): differentiate the two unit quaternion factors at most twice, including reversed slots, and bound all other factors by norm one. There are at most \(2D_*\) affected plaquettes. Taylor's formula thus gives \(|S(TU)-S(U)|\le 2G_*+4D_*\). The transformations preserve product Haar on the two links. With \(E_p=\{ \text{some true face row projecting to this seam has }|J_{p,S}|>1/32\}\), the covering of G by the 36 inverse images of \(E_p\) and the conditional likelihood comparison give
\[
       \Pr(E_p\mid V,U_{\ne e,f})
           \ge p_*:= e^{-2G_*-4D_*}/72>0.            \tag{1}
\]
This uses the same conditional Gibbs normalization on both sides, and not a uniform mass for a prescribed two-link cap. The constant is not expected to be sharp. It is positive uniformly in β≥1 and all outside fields. In a fixed tree gauge whose frame is determined without these two varied links, the same proof works by conditioning on the gauge-defining links: the two link coordinates are transformed by fixed isometries. This includes temporal tree gauge for the indicated spatial witnesses. It does not license a data-dependent joint alignment using those same witness links.

## 3. Every broad seam has enough typical positive mass to saturate the bound

At a given seam choose all \(\mu\nu\) faces based at that longitudinal coordinate, one chosen \(\nu\). Their two selected transverse witness links are distinct from every other pair's and from every other face's two longitudinal slots. The longitudinal slots may be shared, which is harmless. Even in the periodic transverse directions an earlier event depends on no later witness coordinate. Include all first- and second-replica interactions; the local probability (1) still holds. Discard any face whose first-replica witness links touch the supports of a specified nonnegative source envelope \(Q\), measurable off the remaining first-replica witness links. Full dependence on the second replica and on any other coordinates is permitted. For P surviving faces, iteration of (1) gives
\[
  \mathbb E[Q e^{-\lambda\sum_p{\bf1}_{E_p}}]
       \le \mathbb E Q\,(1-p_*+p_*e^{-\lambda})^P.
\]
For \(\lambda=\log2\), the chance of fewer than \(p_*P/2\) successes in the normalized \(Q\)-weighted original ensemble is at most \(e^{-p_*P/8}\). The distinct face terms counted on success already give \(K_j\ge(p_*/64)P\), because the strength of the positive wired comparison adds absolute rows with their original face identities. Other genuine terms can only increase it. This is true on each seam without any statistical independence across seams.

For N_s tested seams on the spatial ring, with \(P_{\min}\) remaining witnesses at every one, a union bound shows that **all** such \(K_j\) are at least \(c P_{\min}\) with exceptional weighted probability at most \(N_s e^{-p_*P_{\min}/8}\). On that event each arc product in the [previous normalized comparison](2026-12-10-wilson-wired-replica-bridge.md) is at least \(1-2B e^{-2c P_{\min}}\) by \(1-\tanh K\le 2e^{-2K}\) and the elementary product lower bound. In particular the auxiliary upper factor
\[
             H=\frac{A+B'}{1+A B'}\quad
                  (\text{\(A,B'\) the two arc products})
\]
is at least \(1-2N_s e^{-2cP_{\min}}\), since it is at least either arc weight. For large cross-sectional areas with \(\log N_s=o(P_{\min})\), the same holds with overwhelming weighted probability. Along spacetime refinement with comparable physical transverse extents each seam's count grows much faster than the logarithm of the longitudinal number of sites.

In particular one may take \(Q=(\Delta F\,\Delta G)^2\) for literal local slab source marks, retaining their physical multiplicative constants, after discarding the finitely many marked witness links. The corresponding true same-orbit weight is \(L_{\mathcal H}^2=\mathbb E[Q\mid\mathcal H]\), not an independent reference. Since the saturation event depends only on absolute unordered-pair coefficients, \(\mathbb E[Q{\bf1}_{\mathrm{exception}}]=\mathbb E[L_\mathcal H^2{\bf1}_{\mathrm{exception}}]\), which proves the saturation even under precisely this normalized quadratic source weighting whenever \(\mathbb E Q>0\). If the source depends on a full extended seam, or on the adaptive gauge coordinates being changed, no such harmless discard is assumed. This is a **failure of the tested certificate**, not an equality or lower estimate for its left-hand side (actual connected covariance).

## 4. Decision

This supplies the missing typical-law test of the full transverse wiring. Its positive rank comparison forgets too much geometry: thermal-size local coefficients from typical fields accumulate in parallel and drive the bound to one. The obstruction is stronger than the earlier prescribed pure-gauge examples, and survives a fixed temporal frame defined off the witnesses. Do not pursue a density of bounded **whole** seams under this comparison. A useful next inequality must use actual parity rows with spectators still present (sparse dual cuts or signed cancellation), or a genuinely justified adaptive alignment that changes this witness argument, rather than taking another wide-section absolute sum.

The bound is at the same original normalized Wilson law and is uniform in all the unaltered surroundings. It does not compare actual endpoints' physical transfer energies and does not prove nondecay. Even a Gaussian thermal comparison can exhibit large unsigned parallel sums; signed geometry, neutral low modes, actual near-zero spectral weight and rare amplification still matter. No normalized complete stress inverse moment or mass threshold is claimed. The [exact and numerical fixtures](verify-wilson-wired-section-saturation.mjs) check the compact tangent geometry and finite rotations (including antipodal pairs), the score identity by independent radial integration, periodic witness disjointness, and the deterministic saturation inequality. These do not estimate new simulations or constitute a separate formal referee.
