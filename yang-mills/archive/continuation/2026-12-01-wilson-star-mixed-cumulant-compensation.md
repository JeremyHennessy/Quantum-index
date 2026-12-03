# Actual Wilson mixed source response after radial contact compensation

**December 1.** Ordinary isotropic SU(2) vacuum, fixed dyadic spatial regulator first, with the previously established uniform local moments. This avoids comparing full tilted laws in [the bare-tilt obstruction](2026-12-01-wilson-source-tilt-overlap-obstruction.md) by taking a connected derivative under the original law. No physical-time norm or mass estimate follows.

## Exact mixed derivative

Use a finite collection of six-face stars around selected links e, no single face containing two selected links. For exterior E (all other links) the X_e heat baths are independent. With S_e the sum of the six unit staples, r_e=|S_e| and k_e=βr_e, define F_e=β(6−X_e·S_e), M_e=E[F_e|E], and V(k)=Var_k[k(1−x)] under the axial tilt, setting V(0)=0. For deterministic real weights w_e, put F=Σ w_e F_e and M=Σ w_e M_e. For any external observation Y∈L² measurable in E, the third cumulant with two marked insertions is

    κ(F,F,Y)=κ(M,M,Y)+Cov(Σ w_e² V(k_e),Y).

This is just conditional expectation of (F−EF)² given E. With bounded Y or an exponential moment around zero it is also ∂_t²∂_s log E exp(tF+sY) at zero; for general L² assert only the cumulant. No separated partner need be positive. The variance term cannot be dismissed merely because Y avoids the selected links: its **conditional variance** depends on exterior curvature.

## Recover the leading part of the residual at the unperturbed point

One-link variable y=k(1−x) has density relative to Gamma(3/2,1) proportional to sqrt(1−y/(2k)) times the indicator y≤2k. Expanding the square root through order k⁻² at y≤k and bounding the remaining exponential tail gives

    V(k)=3/2−3/(4k)+b₂/k²+O(k⁻³),     E_k y=3/2−3/(8k)+O(k⁻²).

The first variance coefficient is −1/4 times the third Gamma cumulant (equal to 3), and the first mean coefficient is −1/4 times the Gamma variance. V is also bounded globally by continuity and its large-k limit. By the [true Wilson vacuum chessboard bound](2026-12-01-vacuum-chessboard-latent-failures.md), all fixed moments of βD for the six faces are uniform. Since 6−r_e≤6−X_e·S_e=Σ D_p, we have ||6−r_e||_p≤C_p/β. The region r_e<3 has probability smaller than any required fixed inverse power of β, using a fixed sufficiently high moment, with no union bound in the volume.

On r_e≥3 subtract the value at r=6. Expand 1/r−1/6=(6−r)/36+O((6−r)²), and bound the difference of the b₂ terms by C(6−r)/β². Combining the two regions in L² yields

    || V(βr_e)−V(6β)+(6−r_e)/(48β) ||₂ ≤ C β⁻³.

Moreover M_e=β(6−r_e)+E_(βr_e)y. The difference of the second term from E_(6β)y is O(β⁻²) in L² by the same good/bad estimate and the mean expansion. Thus constants disappear against a centered partner, and the mixed response obeys the sharper formula

    κ(F,F,Y)
      = κ(M,M,Y)
        − (48β²)⁻¹ Cov(Σ_e w_e² M_e,Y)
        + O(β⁻³ ||Y−EY||₂ Σ_e w_e²).

In particular, after projecting the two marked insertions, the leading residual is a single insertion of the *same projected staple-magnitude family* with squared weights. Its norm error is pointwise in the unbiased law and uniform in the number of stars, once the displayed weight budget is included. This is stronger than replacing radial noise by a constant 3/2 and does not require all exteriors to satisfy a cutoff.

## Remaining limitation

As β grows logarithmically, β⁻³ times unchecked physical-volume packet weights need not vanish. The exact identity and leading correction do not set an absolute physical normalization or prove the remaining exterior cumulant small. Constant conditional noise is already present in the free Gaussian benchmark; the nonconstant linear compensation is a Wilson finite-cutoff correction, not a demonstrated infrared effect. A genuine next test must bound separated responses of the remaining M family in matched units rather than inserting more conditional noise powers.

[Radial numerical fixture](2026-12-01-wilson-star-mixed-cumulant-fixtures.mjs) checks the −3/4 limit and the corrected residual along r=6−5/β. Separate internal review checked the coefficient, rare-set argument and cumulant identity. Numerical quadrature is not the proof.
