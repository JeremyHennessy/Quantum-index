# An exact interacting neutral Wilson strip at two magnetic time sheets

December 5, 2026 UTC. Track A C/D1. The [independent neutral bridge control](2026-12-05-wilson-neutral-bridge-variance-versus-tv.md) does not see magnetic cross terms. Here the exact compact Wilson law, with genuine magnetic activation along an entire spatial strip at two times, reduces to a positive one-dimensional interaction on transported vertical-link increments. The connected covariance of literal paired neutral plaquette sources decays across arbitrarily many activated cells, with explicit suppression per cell. One activated cell also has a nonzero matching lower bound. The result is not an estimate for the fully filled ensemble or full physical stress trace.

## Geometry and same-page measure

Use an open, one-face-wide row of \(q+2\) coplanar, congruent spatial squares with nonidentified edges, continued through an open time cylinder. Keep the actual compact temporal Wilson action with coupling \(\beta>0\) on the strip's links and use boundary wavefunctions \(1\). In open temporal gauge the unactivated law is exactly stationary independent link chains for gauge-invariant observables, with probability Haar initial values and normalized central increment law \(f_\beta(U)dU\), \(f_\beta=e^{\beta\Re U}/\int e^{\beta\Re V}dV\). The boundary functions are gauge invariant; there is no approximation of periodic thermal closure. Set every spatial plaquette coupling to zero except the \(q\) interior squares, each given the actual magnetic weight \(f_\theta\) at slice \(0\) and slice \(m\) for \(m\ge1\), \(\theta\ge0\). These are genuine spatial plaquette interactions between neighboring vertical links, not independent cells under the tilted law. Let \(\kappa_j(b)=I_{j+1}(b)/I_1(b)\) for \(b>0\), with \(\kappa_j(0)=1_{j=0}\), \(r=\kappa_1(\beta)^m\), and \(W=\Re\). Use the center-even in time-pair sense literal scalar sources \(F=\chi_1(U_{\mathrm{left},0})\chi_1(U_{\mathrm{left},m})\) and \(G\) from the right square, with \(\chi_1=2W\).

Keep the vertical links between or adjacent to activated cells and integrate the others. For either outer square, the three private paths pass one factor \(\kappa_1(\beta)^m\) each, by the fundamental convolution identity with the initial values fixed. Their initial product is Haar; character orthogonality gives the exact exterior means
\[
 \mathbb E[F\mid\text{retained paths}]=r^3 W(V_0),\quad
 \mathbb E[G\mid\text{retained paths}]=r^3 W(V_q)
\]
where \(V_i\) is the transported increment of the corresponding vertical link from \(0\) to \(m\); in open temporal gauge it is \(U_i(m)U_i(0)^{-1}\) up to conjugacy or inversion. The private outer sets are disjoint and not present in the activation, so the conditional mixed covariance is exactly zero. The full connected term is the covariance of those actual exterior means.

## Exact positive interaction after integrating private paths

Each interior square has two private horizontal link paths; the pairs for distinct squares are disjoint, though the square prices share vertical links. Expand \(f_\theta=\sum_j d_j\kappa_j(\theta)\chi_j\), \(d_j=j+1\). Each private horizontal trajectory passes \(\kappa_j(\beta)^m\) at the two-time character product. Integrating the two initial private Haar variables first matches the two labels and then divides by \(d_j^2\), leaving \(\chi_j(V_i)\chi_j(V_{i+1})\). Concretely \(\int \chi_j(PD)\overline{\chi_k(P'D)}dD=\delta_{jk}\chi_j(PP'^{-1})/d_j\); the second integration conjugates one relative vertical link independently and gives its scalar character times \(1/d_j\). Inverse orientations have the same SU(2) character. Thus the **normalized** joint retained increment law is
\[
 d\mu_q=Z_q^{-1}\prod_{i=0}^{q-1}K(V_i,V_{i+1})\prod_{i=0}^{q}\nu(dV_i),\quad
 K(x,y)=\sum_{j\ge0} w_j\chi_j(x)\chi_j(y),\quad
 w_j=\kappa_j(\theta)^2\kappa_j(\beta)^{2m},
\]
with \(\nu=f_\beta^{*m}dU\). The normalization is with the original tilted path measure. The kernel is pointwise strictly positive by the original integral, also a PSD Gram. There is no claimed independence of \(V_i\) after activation. With only one activation sheet, integrating the private horizontal variables removes the entire factor exactly (only \(j=0\) remains). Allowing different nonnegative pulse strengths at the two times merely replaces the squared \(\kappa_j(\theta)\) by their product; allowing these strengths to vary by cell also causes no change to the upper-bound argument.

## Many-cell bound and one-cell sharp positive term

The [Bessel-order Turán inequality](https://arxiv.org/abs/1202.4853) yields \(w_j\le w_1^j\) everywhere. If \(r\le1/8\), \(w_1\le1/64\); using \(|\chi_j|\le j+1\), \(\epsilon=\sup|K-1|\le5w_1\). The actual conditional one-step row of the finite open strip has form \(K(x,y)h(y)\nu(dy)/\int K(x,z)h(z)\nu(dz)\) with some positive future partition \(h\). Against \(h\nu/\int h\,d\nu\) its TV distance is at most \(\epsilon/(1-\epsilon)\), and two rows differ by at most \(2\epsilon/(1-\epsilon)\le12w_1\), independently of \(h\). Iteration damps the oscillation of the conditional right-source expectation by \((12w_1)^q\). The variance-versus-range bound for bounded real variables then gives
\[
 |\operatorname{Cov}(F,G)|\le r^6(12w_1)^q .
\]
With heterogeneous pulses replace that power by a product with the separate \(w_{1,i}\). This is a connected covariance bound under the actual positive tilted law with its exact source projection and no full-strip Gibbs ratio. For fixed physical marked time separation and logarithmic \(\beta\), the bare link clock forces \(r\to0\) even with \(q\) increasing at fixed transverse physical length. This is a two-sheet, one-row result, not control of the simultaneously active full magnetic action.

To see explicitly the surviving cross term for \(q=1\), define \(\mu_j=\mathbb E_\nu\chi_j=d_j\kappa_j(\beta)^m\), \(a_j=\mathbb E_\nu[(W-r)\chi_j]\), \(Z=\sum_jw_j\mu_j^2\). Then
\[
 r^{-6}\operatorname{Cov}(F,G)
  = Z^{-1}\sum_j w_j a_j^2-Z^{-2}\left(\sum_j w_j a_j\mu_j\right)^2 .
\]
The Gram determinant is a sum over unordered index pairs of \(w_jw_k(a_j\mu_k-a_k\mu_j)^2\). Its \(0,1\) term gives \(w_1a_1^2\) exactly since \(\mu_0=1,a_0=0\); \(a_1=2\operatorname{Var}_\nu W\), and \(\operatorname{Var}_\nu W=(1+3\kappa_2(\beta)^m)/4-r^2\) by \(\chi_1^2=1+\chi_2\). The bounds \(1\le Z\le1+5w_1\), \(|a_j|\le2d_j\) now give
\[
 \operatorname{Cov}(F,G)\asymp\kappa_1(\theta)^2r^8
\]
uniformly for \(r\le1/8\), including zero at \(\theta=0\). In particular the exact coefficient of \(\theta^2\) is \(r^8(\operatorname{Var}_\nu W)^2/4\). It is positive without interpreting either electric label as a physical mass.

## What would transfer, what still does not

This restores true magnetic coupling across many links and pays an actual surviving neutral exterior covariance, but only with two marked time sheets and private horizontal paths. Additional active time sheets create recoupling between intermediate-time variables; extra rows remove the private paths. The exact one-dimensional cancellation is not evidence that either enlargement preserves the same contraction. No common spectral threshold, original periodic stress bound, normalization of the complete trace, or inverse moment is inferred. The next decisive test is to add an intermediate magnetic sheet and see whether coupled character histories can be kept in a source-weighted contraction rather than a raw full-field comparison. Stop extending the strip if the needed private-link structure disappears without a compensating estimate.

Separate internal adversarial review checked the group integrals, exact centering, open-boundary scope, one-cell lower term, and arbitrary-length extension. [Fixture](verify-wilson-two-sheet-magnetic-neutral-strip.mjs) passed 56,250 kernel envelope checks, 90 one-cell covariance checks and 450 chain checks. The computations are numerical diagnostics of the analytic bounds, not measurements of the filled model.
