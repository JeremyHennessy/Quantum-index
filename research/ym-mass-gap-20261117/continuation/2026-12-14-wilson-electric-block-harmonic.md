# The exact electric gauge blocks retain harmonic boundary information

December 14, 2026 UTC · Track A D1/C · exact base 4231fa7d0b721a0a57d3a9c811148de7b10904a9. Actual ordered compact SU(2) electric Gauss background at \(\lambda=0\), cubical nonwinding blocks in fully filled spatial tori. This is a conditional background result, not a physical stress or continuum theorem.

**Results.** For interior boundary angles the exact conditional block is close in total variation to a tilted-mean Dirichlet Gaussian even for growing blocks with \(\beta R^3|\log\beta|\to0\). Changing one exterior neighbor then distinguishes the **center of the block** almost perfectly when \(\beta R^4\to0\), including after folding to a center-even observable. This rules out uniform worst-case total-variation blocking in that range, not only a one-site approach. A different exact conditional limit holds for boundary angles approaching one center on the \(\sqrt\beta\) scale: the block retains a nonfactorizing radial heat kernel. Neither classifies the **typical** periodic background, and neither proves physical nondecay.

## 1. The actual conditional kernel

Use the [full resummed electric link trace](2026-12-14-wilson-electric-background-dobrushin.md). At \(\lambda=0\) its vertex gauge probability is the product Haar measure reweighted by
\[
 F_\beta(\theta,\phi)
 =\sum_{j\ge0}e^{-\beta j(j+2)}
       \frac{\sin((j+1)\theta)\sin((j+1)\phi)}{\sin\theta\sin\phi},
 \qquad 0\le\theta,\phi\le\pi.
\]
Here \(\beta=B\Delta\), and Haar class density is proportional to \(\sin^2\theta\); endpoints are interpreted by continuity. For \(D_R=\{1,\ldots,R\}^3\), include all edges within the block and from it to its fixed nearest exterior boundary, so each site in the block has degree six. On a torus take enough margin that this is the ordinary nonwinding block. Given exterior \(\zeta\), the conditional on \(\theta\in[0,\pi]^{D_R}\) is proportional to \(\prod_x\sin^2\theta_x\prod_{e}F_\beta(\theta_x,\theta_y)\), with \(\zeta\) used outside. There is no assumption of independent boundary sites.

The exact Poisson image formula of the prior proof gives the following two bounds, stated uniformly for \(0<\beta\le1\) and constants depending only on the interior margin where applicable:
\[
 F_\beta(\theta,\phi)\le C\beta^{-5/2}
                       e^{-(\theta-\phi)^2/(4\beta)}
                  \quad(0\le\theta,\phi\le\pi),                    \tag{1}
\]
\[
 F_\beta(\theta,\phi)=c_\beta
     \frac{e^{-(\theta-\phi)^2/(4\beta)}}{\sin\theta\sin\phi}
      (1+O_\varepsilon(e^{-c_\varepsilon/\beta})),
 \quad c_\beta=\tfrac14e^\beta\sqrt{\pi/\beta},
 \quad \theta,\phi\in[\varepsilon,\pi-\varepsilon].                 \tag{2}
\]
For (2), all nonprincipal distances in the image sum have squared costs separated from \(|\theta-\phi|^2\) by a positive amount on the compact interior. For (1), if an angle is at distance at least \(\beta\) from the endpoints, its inverse sine costs at most \(C/\beta\). Otherwise the Dirichlet image numerator vanishes at the nearest endpoint, so express it as an integral of an angle derivative over an interval of length at most \(\beta\). Do this in both variables if needed. Each required derivative of order \(k\le2\) costs \(C\beta^{-k}(1+|j|^2)\) on the \(j\)-th image and cancels the corresponding small sine. Both intermediate angles move by at most \(\beta\); hence their Gaussian cost relative to the original \(|\theta-\phi|^2/(4\beta)\) loses only an absolute constant, not a change of exponent. The far image tail is summable uniformly because its extra squared cost grows quadratically in \(|j|\). Including the \(\beta^{-1/2}\) factor gives (1). This global estimate is needed: applying (2) over the whole cube would miss the endpoint enhancement.

A second, less sharp Gaussian envelope is useful for the center scaling:
\[
 F_\beta(\theta,\phi)\le C\beta^{-3/2}e^{-c(\theta-\phi)^2/\beta}.
                                                                    \tag{3}
\]
To prove it use the same split at distance \(\sqrt\beta\), not \(\beta\). A derivative of order \(k\) of a Gaussian costs \(C\beta^{-k/2}\) after loosening its exponent by a factor of two. The angle perturbation of at most \(2\sqrt\beta\) is absorbed by another fixed loosening, using \((d-2\sqrt\beta)_+^2\ge d^2/2-4\beta\). The respective inverse-sine and derivative costs are now \(\beta^{-1/2}\) per variable, yielding (3).

## 2. A joint Gaussian comparison on growing interior blocks

Let \(N=R^3\) and \(L_D\) be the positive Dirichlet discrete Laplacian, diagonal six and off-diagonal minus one on internal neighbors. Write \(G=L_D^{-1}\). For interior boundary values \(\zeta_y\in[\pi/3,5\pi/12]\), let \(h\) be the harmonic extension. If
\[
 E(\theta)=\sum_{e}(\theta_x-\theta_y)^2
\]
with fixed boundaries, then \(E(\theta)=E(h)+(\theta-h)^\top L_D(\theta-h)\). The entries of \(G\) are nonnegative via the killed-walk resolvent. Also \(\sup_xG_{xx}\le C\) independently of \(R\): the free lattice diagonal is at most a constant times the integral of \((\sum_i(1-\cos k_i))^{-1}\) in three dimensions, which is finite. The row sums satisfy \(\|G\mathbf1\|_\infty\le C R^2\) by the nonnegative one-coordinate quadratic barrier \(i(R+1-i)/2\); its Dirichlet Laplacian is at least one. Symmetry then gives \(\|G\|_{2\to2}\le C R^2\).

Put \(I=[\pi/4,3\pi/4]\). If \(\theta\notin I^N\), the harmonic maximum principle and Cauchy in the \(L_D\) form give \(E(\theta)-E(h)\ge c>0\): for an offending \(x\), the energy excess is at least \(|\theta_x-h_x|^2/G_{xx}\). Bound the outside numerator with (1). For a denominator lower use (2) on the small cell \(|\theta_x-h_x|\le\beta\), with energy excess \(O(N\beta^2)\) and uniform positive Haar factors. This yields
\[
 \nu_{D_R,\zeta}(\theta\notin I^N)
 \le \exp(CN(1+|\log\beta|)-c/\beta).                               \tag{4}
\]
All bounded-support constants in this calculation are independent of \(R\) and the stated boundary values.

On \(I^N\), (2) makes the normalized conditional a multiplicative \(1+O(Ne^{-c/\beta})\) perturbation of the restricted density
\[
 \exp\!\left[-\frac{(\theta-h)^\top L_D(\theta-h)}{4\beta}
                  +\sum_x b(\theta_x)\right],\qquad
 b(t)=-4\log\sin t .
\]
The coefficient \(-4\) includes the six boundary-or-interior factors at the site **and** its own Haar density. Extend \(b\) from \(I\) to a smooth function on the line with bounded first and second derivatives. Let \(m\) solve \(m=h+2\beta G b'(m)\) componentwise. For \(\beta R^2\) small this is a global contraction in the sup norm, and \(\|m-h\|_\infty\le C\beta R^2\); hence \(m\) stays safely inside \(I^N\).

Compare the unrestricted tilted density to \(\mathcal N(m,2\beta G)\). The linear term at \(m\) cancels by the fixed-point relation; the remaining log multiplier \(r(\theta)\) has \(|r(\theta)|\le C\|\theta-m\|_2^2\). A Gaussian determinant bound gives
\[
 \mathbb E_{\mathcal N}\big(e^{C\|\theta-m\|^2}-1\big)
       \le e^{C'\beta N}-1
\]
for \(\beta R^2\) small, since the covariance operator norm is \(O(\beta R^2)\) and trace \(O(\beta N)\). This bounds the normalized total variation by \(C\beta N\) for small \(\beta N\). The Gaussian's own mass off \(I^N\) is at most \(CNe^{-c/\beta}\) by its uniformly bounded coordinate variances divided by \(\beta\). Combining this with (4) and the interior image error proves the genuinely joint comparison
\[
 \big\|\nu_{D_R,\zeta}-\mathcal N(m,2\beta G)\big\|_{\rm TV}
 \le C\beta N + CNe^{-c/\beta}
                +\exp(CN(1+|\log\beta|)-c/\beta).                 \tag{5}
\]
In particular \(\beta R^3|\log\beta|\to0\) suffices. The shifted mean is necessary for this joint form; using \(h\) as the center without paying the Haar entropy tilt would not justify it.

## 3. One boundary angle remains detectable deep in growing blocks

At a chosen center \(x\) of \(D_R\) the harmonic weights of its \(6R^2\) exterior neighbors are nonnegative and sum to one, by \(L_D\mathbf1\) counting exit neighbors. Select \(y\) with harmonic weight at least \(1/(6R^2)\). Use the constant boundary angle \(\pi/3\) versus the same boundary with **only** \(y\) changed to \(5\pi/12\). The corresponding harmonic profiles satisfy \(h^1\ge h^0\) and
\[
 h_x^1-h_x^0\ge \frac{\pi/12}{6R^2}.
\]
The shifted means inherit this lower bound: start the two fixed-point iterations at \(h^1,h^0\). They stay in \(I\), where \(b'\) is increasing, and \(G\) is entrywise nonnegative. Thus at every iteration the difference is at least \(h^1-h^0\). Both Gaussian center marginals have the same variance \(2\beta G_{xx}\le C\beta\). Formula (5) and the exact total variation for normals of common variance then imply:
- If \(\beta R^4\to0\), the total variation of the two **center marginals** tends to one, even when \(R\) grows.
- If \(R\le C_0\beta^{-1/4}\), the comparison error in (5) still tends to zero and the limiting lower bound on variation is a positive constant depending on \(C_0\).
- Both means stay below \(\pi/2\) by a fixed margin, and the probability outside that half interval tends to zero. The same conclusions hold for the center-even projection \(|\theta_x-\pi/2|\).

This is an obstruction to recovering a uniform worst-case total-variation contraction merely by taking fixed blocks, or blocks in the indicated growing range. It says nothing about the probability of these boundary conditions, much larger blocks, or weighted metrics on the actual source. Nor does it claim that the angular variable is a real-time local observable of the physical Gauss Hilbert space.

## 4. A different conditional limit near one center, without a typical-state claim

For a fixed block and a boundary \(\zeta_y=\sqrt\beta\,s_y\) with fixed finite nonnegative \(s_y\), put \(\theta_x=\sqrt\beta\,r_x\). The same Poisson identity gives
\[
 \beta^{3/2}F_\beta(\sqrt\beta\,r,\sqrt\beta\,s)
 \longrightarrow
 J(r,s)=\frac{\sqrt\pi}{4rs}e^{-(r-s)^2/4}(1-e^{-rs}),
\]
with continuous endpoint extensions. The scaling is uniform on fixed compact \(r,s\), including zero by the derivative form of the numerator. The Haar element contributes \(\beta^{3/2}r_x^2\,dr_x\) times its constant. By (3) the normalized block density converges in total variation to
\[
 \text{const}\cdot\prod_x r_x^2 \prod_{e}J(r_x,r_y)\prod_x dr_x
 \qquad(r_x\ge0).
\]
Indeed the fixed Dirichlet block makes the dominating product of Gaussian difference envelopes times the polynomial \(\prod r_x^2\) integrable on the orthant, with positive normalization. This retains a **coupled** radial interaction: for \(r,s>0\) the mixed derivative of \(\log J\) is
\(\tfrac12(\coth t-t\,\mathrm{csch}^2 t)>0\) with \(t=rs/2\). It is not a product of one-site center fluctuations. The fully periodic law has not been shown to concentrate in either of these endpoint-boundary regimes, and this localized scaling calculation does not establish a contraction there.

## 5. Reproduction and significance

The [fixture](verify-wilson-electric-block-harmonic-2026-12-14.mjs) computes exact rational Green rows and harmonic weight sums on cubes of widths 1 through 4. A two-site quadrature of the actual interior radial kernel independently validates the harmonic shift and the covariance \(2\beta L_D^{-1}\) to leading order; the second-site one-boundary contrast approaches total variation one. A separate numerical endpoint-scaling check and nonfactorization minor corroborate the analytic limit. The quadratures are controls, not the proof of (5). [Lawler–Limic, Chapter 4](https://www.cambridge.org/core/books/abs/random-walk-a-modern-introduction/greens-function/6745F44829BAD0D3C0E10F5D1C3157DB) supply standard Green-function background. [Rebeschini–van Handel](https://arxiv.org/abs/1308.4117) give general block comparison methods; the present obstruction is specific to worst-case full-variation influence over the qualified scale, and does not contradict those theorems. No novelty claim.

The [previous all-thermal-state rest bound](2026-12-14-wilson-electric-background-dobrushin.md) remains limited to its proven original-period domain. The present analysis is **at zero magnetic coupling** and does not bound a calibrated physical source, both marked contributions for a typical full Gibbs law, fixed-coupling spectral decay, the inverse-5/2 moment, or a mass gap. Neither a conditional Gaussian response nor its center-even persistence entails a physical gapless channel; Maxwell, hidden state and source-normalization controls remain binding.

**Next decisive test:** identify and control the typically occupied radial/center boundary regime of the actual periodic measure, including the coupled endpoint kernel rather than an independent-center ansatz; if that cannot be paid, switch to a source-weighted physical construction instead of further worst-case block tuning.
