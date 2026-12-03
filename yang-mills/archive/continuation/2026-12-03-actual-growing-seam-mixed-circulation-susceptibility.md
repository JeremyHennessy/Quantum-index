# Exact compact mixed circulation susceptibility on growing Wilson seams

December 3, 2026. The [uniform harmonic orientation determinant](2026-12-03-wilson-seam-harmonic-orientation-uniform-volume.md) by itself does not control the actual compact interface. Here the **local mixed derivative of the original compact conditional weight** is computed at zero circulation on arbitrarily growing seam tori, with no relation between volume and beta required apart from large beta and a receding orientation anchor. This is an actual compact low-temperature gradient calculation. It does not yet bound the area sum or control the finite-angle nonlinear remainder.

## Uniform local spin-gradient limit of the exact conditional law

At zero endpoint circulation the actual normal crossing conditional is the O(4) nearest-neighbour rotor law exp(β Σ q_s·q_t) on the even transverse 3D torus, as in the [aligned seam derivation](2026-12-03-actual-aligned-seam-neutral-memory-control.md). Anchor one crossing q_r=H. By its global rotation symmetry transform q_s to q_s H^*, hence the pinned root is e_0=(1,0,0,0). Write q_s=(w_s,x_s) and π_s=sqrt(beta) x_s. Along the limit take β→∞, bounded-aspect transverse tori with all side lengths diverging, and the graph distance from the root to every fixed translated test region tending to infinity. No pinned-source temporal-to-vacuum substitution occurs; these are actual conditional kernels.

[FSS Gaussian domination, Theorem 2.1 and the zero-mean Fourier calculation](https://math.caltech.edu/SimonPapers/65.pdf#page=3) applied to a dipole δ_s−δ_r gives subGaussian moments of each component of sqrt(beta)(q_s−q_r), uniformly over s,r and the prescribed finite tori, because the 3D lattice Green diagonal is uniformly bounded. Its Euclidean norm is rotation-invariant, so its moment law is unchanged by conditioning on q_r=e_0. Consequently there are uniform moments of all fixed orders for π_s and beta(1−w_s), the latter by 1−w_s=||q_s−e_0||²/2. This gives subsequential local laws and uniform integrability of all fixed polynomial tests. This slicing uses one exact root and does not assume an extremal infinite-volume symmetry-broken Gibbs state.

For a fixed site s away from the root, integrate by parts using the sphere rotation mixing coordinates 0 and a (a=1,2,3). Acting on x_s^a differentiates to w_s, and acting on w_s differentiates to −x_s^a. Let η be a fixed finitely supported real three-color test and F=exp(it〈η,π〉). Divide the exact identity by sqrt(beta). The derivative on F is it η_s^a w_s F, and the density derivative gives the interaction term Σ_(z~s)(π_s^a w_z−w_s π_z^a) F on the other side. The uniform moments above make replacement of every w by 1 an O(1/beta) error for each fixed site (with no growing-volume summation here). Thus in every local subsequential law
```
E[(L π^a)_s F] = it η_s^a E F,
```
where L is the positive infinite cubic graph Laplacian. The root has left every fixed support, so no deleted integration-by-parts equation remains in this limit.

To identify the gradients, require each color of η to have total sum zero. Write ψ=Gη with G=L^(-1) the transient 3D Green kernel. Its dipole decay is O(|x|^-2), and its first differences are O(|x|^-3). These follow from the Fourier Green symbol: a mean-zero finite test contributes a first-order zero at frequency zero, and a first difference contributes one more power; smooth dyadic annuli and summation by parts give the stated decay. Multiply ψ by a smooth cutoff at scale R, equal to one on the support of η. The finite test ψ_R has ||Lψ_R−η||_1<=C/R: the cutoff derivative terms in the annulus are bounded by O(R^-2)|ψ|+O(R^-1)|∇ψ| and the annulus has O(R³) sites. First sum the exact limiting integration-by-parts equations against that finite ψ_R; then let R→∞ using the uniform first moment of π to pay its ℓ¹ commutator. This yields
```
E[〈η,π〉 F] = it〈η,Gη〉 E F .
```
The characteristic function solves φ'(t)=−t〈η,Gη〉φ(t), φ(0)=1. Cramér–Wold proves joint convergence of every fixed set of gradients to three independent Gaussian-gradient components with Green covariance. We have not identified the absolute common offset of π; the proof deliberately uses only zero-total tests. Polynomial gradient moments converge by the uniform high moments.

The general rigorous low-temperature spin-wave expansion is established prior art: [Giuliani–Ott, Theorem 1.3 and §1.4](https://arxiv.org/pdf/2302.07299#page=3) treats infinite-volume selected states with full asymptotic expansions of multipoint functions using regularized Gaussian integration by parts. The limited argument here is a directly scoped rooted finite-torus gradient limit for this conditional Wilson calculation, not a new claim of the general spin-wave mechanism.

## Actual local mixed angular response

Activate a fixed left circulation and a vertically translated right circulation on two disjoint congruent xy plaquette loops. Use axes a and b in the endpoint fields and orientations as in the [compact circulation construction](2026-12-03-actual-wilson-two-sided-floor-rotor-null.md). Keep their support a bounded distance apart while the anchor recedes. At root H the right color axis is Ad_H b after the above root rotation. Let Z_beta,H(θ_L,θ_R) be the actual anchored compact conditional integral with the two endpoint circulation angles, prior to root-density normalization. We calculate its mixed derivative at zero; comparing two orientations kills the root-independent partition normalization.

At zero circulation there is no mixed local action derivative because the supports are disjoint. The second mixed derivative of log Z_beta,H is therefore β² times the covariance of the two exact unscaled loop scores. For a loop define
```
D_loop = Σ_(s,t) (w_s x_t−w_t x_s),
C_loop = Σ_(s,t) x_s × x_t .
```
The ordered quaternion products give left score −a·(D+C) and right score Ad_H b·(D−C), on their respective loops. The mixed D–C terms vanish by simultaneous conjugation sending x→−x (quaternion inversion is a global O(4) symmetry of the pure rotor law fixing its anchor). The leading difference in D telescopes on a closed circuit, leaving O(beta^(-3/2)) in every fixed L^p by the w and x moment bounds. Thus β² times the D covariance tends to zero. The vector β C_loop is an exact polynomial of π differences, since replacing each π_s by π_s minus a common vector does not change its circulation. Its limiting covariance is calculated by Wick in the actual limiting gradient law just established.

For L_p and L_q the oriented spatial skew loop matrices of the previous determinant calculation,
```
β² Cov(left score,right score)
 -> d_pq · (a · Ad_H b),    d_pq=−Tr(L_p G L_q G)>0 .
```
Indeed the color-current contraction is one half of a quadratic form with matrix L_p⊗J_a and the Gaussian covariance is G⊗I; its Wick covariance is (1/2)Tr(L_p G L_q G)Tr(J_a J_(Ad_H b)) with color trace −2 a·Ad_H b. The sign d_pq>0 for congruent vertically separated loops follows from the same cross Green positivity as on the finite tori: partial horizontal Fourier gives a positive massive one-dimensional vertical resolvent on every nonzero horizontal frequency, and loop matrices kill constants. The zero horizontal mode has no effect, so the cross matrix on mean-zero corner variables is positive definite and the trace is the negative of a nonzero Hilbert–Schmidt square. A compact box Laplace approximation was not used for this mixed derivative.

## Scope and next step

This verifies one actual compact, nonlinear **local zero-tilt susceptibility** on growing rooted seam tori and matches the harmonic preference coefficient despite the soft modes. It does not control a simultaneous area sum of all loop pairs, continuation to nonzero thermal-size angles at physical volume, or the law of typical nonflat endpoint fields. It is a conditional response of a fixed comparison geometry, not the physically normalized native scalar source or its inverse spectral moment. The next meaningful bound would pay the spatial summation of nonlinear connected errors or directly qualify a response mechanism in typical endpoints. Independent internal review checked the receding-anchor condition, exact compact integration by parts, ℓ¹ cutoff error, Wick sign and parameter scope. Reproducible [7,200 finite checks](verify-growing-seam-mixed-susceptibility.mjs) validate selected algebraic identities, not the infinite-volume argument. No originality claim is made for the general rotor limit or classical tools.
