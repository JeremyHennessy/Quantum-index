# Interacting Wilson forces obey a uniform cut-marginal quadratic-form bound

December 10, 2026 UTC · Track A C/D1 · base ef17e399a279fbb9a929d16979430c7810850f5c. The [conditional covariance ellipsoid](2026-12-10-native-cut-covariance-ellipsoid.md) led to a precise question: can the compact conditional force covariance be controlled without paying the cut's number of links? Yes after averaging in the **actual cut marginal against a smooth tangent vector field**. The bound still does not control a pointwise conditional operator or establish long-distance stress decay. An exact compact bridge shows why those are distinct.

## 1. Preserve both actual slab factors and the original marginal

Use the finite compact isotropic SU(2) Wilson torus and complete moving cut of the [source-side collar score](2026-12-10-native-source-side-collar-score.md). Work at a nonaliasing rung \(j\ge1\), with neither slab empty. Let \(b\) be the tangential link configurations on the two cut planes, and let \(\rho\) be their true normalized marginal density relative to product Haar. The cut manifold is \(M=\mathrm{SU}(2)^{L_b}\) with the product bi-invariant metric (round unit three-sphere on each link). Write the dimensionless unscaled Wilson sum of normalized plaquette traces as \(V_B(b)+V_S(b,u)+V_T(b,w)\), with the completely cut-tangential plaquettes counted once in \(V_B\); \(S,T\) are the two disjoint slab interiors, including the normal links. Every plaquette is allocated to exactly one term. No condition on the two slab widths is needed beyond this separation. By Wilson locality, after conditioning on \(b\) the two actual interiors are independent. Thus
\[
 \rho(b)=\mathcal Z^{-1}\exp(\beta V_B(b))\,Z_S(b)Z_T(b).
\]
In orthonormal tangent frames let \(A_S=\nabla_b V_S\), \(A_T=\nabla_b V_T\), and define \(\Gamma_i=\beta\operatorname{Cov}(A_i,A_i\mid b)\). The selected entering force vector is the restriction of \(A_S\) to the chosen tangent coordinates (extend the test field by zero if needed). Differentiate the actual conditional integrals, along boundary geodesics with interiors fixed; their positive smooth integrands on compact groups justify all derivatives. With \(\ell=\log\rho\),
\[
 \beta^{-1}\operatorname{Hess}\ell
 = E[\operatorname{Hess}_b(V_B+V_S+V_T)\mid b]+\Gamma_S+\Gamma_T .
\]
No independence of link forces *inside* either slab was used; it is essential to keep the opposite slab so that the marginal Hessian is the true one. Both conditional covariance forms are positive.

The full bare-plaquette Hessian is bounded below by \(-24I\), in these normalizations. Along a product geodesic in tangent direction \(X\), the absolute second derivative of \(w_p=\frac12\Re\operatorname{Tr}U_p\) is at most \((\sum_{e\in p}|X_e|)^2\le4\sum_{e\in p}|X_e|^2\), including inverses in the same operator-norm estimate. Each link is incident to at most six four-dimensional plaquettes. Only cut tangent components are varied. These constants do not depend on a volume, slab shape, coupling, interpolation or typical-field event.

## 2. Exact integrated form bound and a signed dual estimate

For a smooth tangent field \(W\), let \(\operatorname{div}_\rho W=\operatorname{div}W+\langle\nabla\ell,W\rangle\), with all norms and integrals below in \(\rho\,db\). The integrated weighted covariant identity is
\[
 E[\operatorname{Hess}\ell(W,W)]
 = E[\operatorname{tr}((\nabla W)^2)+\operatorname{Ric}(W,W)]
   -\|\operatorname{div}_\rho W\|_2^2 .
\]
For the sign and direction, integrate \(-E\langle W,\nabla\operatorname{div}_\rho W\rangle=\|\operatorname{div}_\rho W\|_2^2\); commute the covariant derivatives on the ordinary divergence and integrate the other index by parts. The resulting \(\nabla\ell\,\nabla W\) term cancels the cross term from \(\nabla\langle\nabla\ell,W\rangle\); Ricci appears with positive sign and \(\operatorname{Hess}\ell\) with negative sign. This is the classical weighted Bochner/Weitzenböck integration, not an originality claim for that identity; compare [Le Peutrec, *On Witten Laplacians and Brascamp–Lieb’s inequality on manifolds with boundary*](https://arxiv.org/pdf/1607.08714) (weighted one-form identity and \(\mathrm{Ric}+\mathrm{Hess}(-\ell)\) on a manifold without boundary). On this cut product \(\operatorname{Ric}=2I\), and \(\operatorname{tr}((\nabla W)^2)\le|\nabla W|_{\rm HS}^2\) whether or not \(W\) is a gradient. Dropping the other slab's positive covariance therefore proves the dimension-free form bound
\[
 E[\Gamma_S(W,W)]\le (24+2/\beta)\|W\|_2^2+
    \beta^{-1}(\|\nabla W\|_2^2-\|\operatorname{div}_\rho W\|_2^2).
 \tag{1}
\]
The retained divergence subtraction is signed and can be useful; the inequality implies its entire right side is nonnegative. If \(X\) is a fixed left-invariant field and \(W=fX\), direct weighted integration along its isometric flow gives the sharper elementary version
\[
 E[f^2\Gamma_S(X,X)]\le 24|X|^2E[f^2]+\beta^{-1} E[(Xf)^2].
\]
Indeed \(\int f^2 X^2\ell\,d\rho=\int ((Xf)^2-(Xf+fX\ell)^2)\,d\rho\), because \(X\) has zero Haar divergence. In particular the expected conditional covariance operator is bounded by \(24I\); this does not bound the expected operator norm.

For the literal signed source posterior \(h_j\) and \(D_j=\|h_{j-1}-h_j\|_2^2\), the centered entering-force identity and conditional Cauchy–Schwarz imply
\[
 |\langle\nabla h_j,W\rangle_\rho|^2
 \le \beta D_j E[\Gamma_S(W,W)]
 \le D_j\big[(24\beta+2)\|W\|_2^2+\|\nabla W\|_2^2-
                   \|\operatorname{div}_\rho W\|_2^2\big].
 \tag{2}
\]
This is an actual interacting dimension-free bound on all smooth boundary tests, including cut-dependent fields. It pays no many-link trace factor and no rare-field sup-norm error. The price is the derivative norm of the test field; unlike a pointwise bound, it does not permit an arbitrarily rough direction such as a conditionally optimized eigenvector.

For example, a vector field satisfying \(-\operatorname{div}_\rho W=h_j\) gives left side \(B_j^2\), \(B_j=\|h_j\|_2^2\). A dimension-free physical-step certificate would be a choice with \((24\beta+2)\|W\|_2^2+\|\nabla W\|_2^2-B_j\lesssim B_j/a\) uniformly on the selected source. Existence of an elliptic solution at one regulator does not give this cost, and this prescription has not proved it. The claim about the original signed source includes the full exterior and does not silently switch to a Gaussian or zero-temperature law.

## 3. An actual compact bridge defeats the unweighted pointwise version

Consider the genuine two-plaquette open SU(2) Wilson strip along the normal direction in axial gauge, with fixed end tangential links \(b,c\), one free interior tangential link \(u\), and normal links set to the identity by the strip's axial gauge. Its conditional weight is
\[
 \exp\{\beta[w(bu^{-1})+w(uc^{-1})]\}\,du.
\]
Unit quaternions identify the exponent as \(\beta(b+c)\cdot u\). At \(c=-b\) this actual interior law is Haar, for every \(\beta\). Vary the first boundary in a unit tangent \(X\perp b\) in the embedding \(\mathbb R^4\). Its one entering force is \(X\cdot u\), with Haar mean zero and variance \(1/4\). Hence \(\Gamma_S(X,X)=\beta/4\) there. On the nonempty open region \(\beta|b+c|\le K\), the density relative to Haar is between \(e^{-2K}\) and \(e^{2K}\). The variance as infimum over constants is therefore at least \(e^{-2K}/4\). This is a true rare conditional obstruction to a pointwise, width-independent \(O(1)\) bound derived only from the local Wilson specification; it is not a lower bound on typical actual four-dimensional stress correlations. Neither a pointwise cutoff with no relative bound, nor ignoring these exceptional directions, is justified. The integrated bound (1) avoids that problem only for independently paid test fields.

The [Maxwell test](2026-12-10-native-cut-covariance-ellipsoid.md) also survives: fixed-period long-wavelength information can remain even if local conditional forces are inexpensive. Equations (1)–(2) do not establish a physical-scale inverse bound on those states, an inverse-5/2 moment, or a dense-family threshold. After the scalar-average obstruction and this compact pointwise obstruction, seek a source-tailored field or a direct signed spectral comparison; do not optimize a uniform pointwise covariance that fails on compact bridges.

**Verification.** [Reproduction](verify-native-wilson-cut-form.mjs) checks the integration-by-parts signs using exact Laurent coefficients in 96 two-dimensional positive-density cases and 96 fixed-direction cases; it independently enumerates 27,954 hypercubic plaquettes and checks six incidences per link. The product Ricci term is independently sign-checked by a constant-density left-invariant field (\(\nabla W\) skew, its negative trace square cancels \(2\|W\|^2\)). The conditional Haar bridge variance is the exact uniform \(S^3\) second moment; none of these fixtures is a continuum simulation or outside review.
