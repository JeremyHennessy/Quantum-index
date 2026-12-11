# The remaining logarithmic Wilson source has a weighted magnetic remainder and a sign debt

December 11, 2026 UTC · Track A D1/C · base 154f616a9ba9853bd43984610b4098b8ff07d638.

**Result.** On a genuine finite compact Wilson lattice, the matched logarithmic kinetic-plus-spatial score differs from the full log-transfer by a quadratically frequency-suppressed **linear** magnetic term and a controlled **nonperturbative** logarithmic remainder. A fixed-period spectral bound for that remainder uses two original thermal moments, not a global heat trace or a quadratic maximum of the magnetic action. For a Wilson deficit \(W\le0\), the nonlinear price is quadratic in a small \(W\) but only linear in \(e^{|W|}-1\) in the large-field tail. This is a real cost, not a bound on the original normalized stress. In particular the isotropic coupling derivative has a separate spatial sign mismatch; its coefficient approaches \(-2\), so one cannot identify that derivative with the matched score by kinetic calibration alone.

## 1. Keep the original transfer and the physical polar map

Take the actual site transfer \(T\) on its positive physical Gauss-invariant support at a fixed compact isotropic regulator. The [positive Wilson spatial splitting](https://bib-pubdb1.desy.de/record/396349) permits a bounded, real, gauge-invariant spatial multiplication \(W\) such that
\[
 T=e^{W/2}K_W e^{W/2},\qquad K_W=e^{-W/2}T e^{-W/2}.
\]
For the entire spatial Wilson exponent \(W=-\beta\sum_{\text{spatial faces}}(1-\tfrac12\mathrm{ReTr}\,U_p)\), \(K_W\) is the actual product temporal transfer on the physical subspace (up to its scalar convention). For a subset of faces, \(K_W\) is the actual Wilson site transfer with those spatial factors removed; its *logarithm* is then not a bare electric score. The argument also works for other declared bounded spatial weights. We keep \(T\), its physical energies and the original period in all measurements; \(K_W\) is not put in the Gibbs density.

Let \(L=\log T\) and let \(U\) be the unitary on the common physical support from \(e^{W/2}K_W^{1/2}=T^{1/2}U\); injectivity and dense range give the unitary. Then
\[
 U K_W U^*=X=T^{1/2} e^{-W}T^{1/2}.
 \tag{1}
\]
The matched one-step logarithmic score is \(R^* \log K_W R+\{W,T\}/2\) in the notation \(R=K_W^{1/2}e^{W/2}\). In the common actual site transfer coordinates, the first term is \(T^{1/2}(\log X)T^{1/2}\), and the second carries \(\cosh((L_i-L_j)/2) W_{ij}\) between these two true half-weights. Equivalently this is the derivative of \(e^{tW/2}K_W^t e^{tW/2}\) at \(t=1\); that reference curve uses transfer powers and is **not** asserted to be a Wilson coupling path away from \(1\). Off the zero-frequency diagonal the corresponding full-log score \(T\log T\) is zero. Constant shifts of \(W\) and the corresponding scalar change of \(K_W\) do not change the matched score or its physical comparison after off-diagonal projection.

## 2. A signed logarithm inequality at arbitrary magnetic strength

Define the unital, positive average \(\Phi_L\) of conjugations by the true \(e^{itL}\) with density \((\pi/2)\operatorname{sech}^2(\pi t)\). Its matrix multiplier in the original spectrum is \(f(x)=x/(2\sinh(x/2))\), as in the [actual seam derivative](2026-12-11-wilson-seam-response-spectator.md). Set \(D=e^{-W}-I\), \(M_+=\max(0,\sup W)\), and define the nonnegative bounded multiplication \(P=P(W)\) by its scalar function, writing \(d=e^{-w}-1\) for a real \(w\):
\[
 P(w)=\begin{cases}
 e^{M_+}d^2,&d<0,\\
 \min(e^{M_+}d^2,d),&d\ge0.
 \end{cases}
\]
There is a two-sided operator-form estimate for the signed remainder
\[
 E:=\log X-\log T+\Phi_L(W),\qquad
 -2\Phi_L(P)\ \le E\ \le \Phi_L(P).
 \tag{2}
\]
For \(W\le0\) the bound has **no** exponential of its worst action oscillation prefactor: \(P=\min((e^{-W}-1)^2,e^{-W}-1)\). Its upper large-\(|W|\) price is \(e^{|W|}\), not \(e^{2|W|}\); the required Gibbs moments of that price still have to be paid.

Here is the proof on the actual compact support where transfer eigenvalues can accumulate at zero. For \(t>0\) put
\[
 G_t=T^{1/2}(T+tI)^{-1/2},\quad V_t=T^{1/2}(T+tI)^{-1},\quad
 C_t=G_t(I+G_t D G_t)^{-1}G_t .
\]
The relative resolvent identity yields
\[
 \log X-\log T=\int_0^\infty V_t(D-D C_t D)V_t\,dt,\qquad
 \int_0^\infty V_t B V_t\,dt=\Phi_L(B)
\]
for bounded \(B\). For the second identity evaluate matrix coefficients in the true \(T\) spectrum: the integral is the logarithmic divided difference times the geometric mean. The diagonal integral \(\int V_t^2dt=I\) strongly makes every bounded insertion a well-defined bounded weak form; any uniform bounded integrand inserted between the two \(V_t\)'s is controlled by Cauchy–Schwarz. Relative log-order gives common forms for \(X\) and \(T\), and the usual resolvent formula first on their form core and then by bounded extension gives the displayed difference. This is not applying an inverse heat operator to a source vector. Divided differences follow standard [operator calculus](https://arxiv.org/abs/1509.02803); the signed saturation estimate below is the relevant extra step.

Write \(D_+\) for its positive part, so \(I+G_t D G_t\ge e^{-M_+}I+G_t D_+G_t\). Therefore \(0\le C_t\le e^{M_+}I\) and \(D_+^{1/2}C_t D_+^{1/2}\le I\) (sandwich the lower bound and use the scalar bound on the singular values of \(G_tD_+^{1/2}\)). Split \(D\) into the large positive part \(D_{\rm large}=D1_{\{D>e^{-M_+}\}}\) and the remainder \(D_{\rm small}\). On any vector the squared \(C_t^{1/2}D\) norm costs at most twice the separate terms, at most \(2e^{M_+}D_{\rm small}^2+2D_{\rm large}=2P(W)\) in forms. On the other hand \(0\le D+W\le P(W)\) pointwise: on \(d\ge0\), \(d-\log(1+d)\le\min(d^2/2,d)\); on \(d<0\), \(w=-\log(1+d)\) gives \(w+d\le e^{M_+}d^2/2\). Thus \(E=\Phi_L(D+W)-\int V_t D C_t D V_t\,dt\) satisfies (2), without assigning a definite sign to \(E\).

## 3. Original signed source shell bound, including asymmetric anchoring

For any \(N\) and genuine positive left/right half-weighted blank exponents \(\lambda,\rho>0\), \(2(\lambda+\rho)=N\), let \(p=N/\lambda,\ q=N/\rho\). In a one-step marked packet the half powers from the score are included in \(\lambda,\rho\); no extra right blank is grown to make them equal. All the positive thermal moments below use \(\omega_N(C)=\operatorname{Tr}(C T^N)/Z\), \(Z=\operatorname{Tr}T^N\), of the **unchanged** Wilson transfer. With \(F=\Phi_L(P)\), (2) gives \(E=F^{1/2} C F^{1/2}\), \(\|C\|\le2\), by the bounded quadratic-form factorization on the range (extend by zero). Schatten Hölder, the conjugation average commuting with all heat powers, and [Araki's trace inequality](https://doi.org/10.1007/BF01045887) yield
\[
 \begin{split}
 \|T^\lambda F^{1/2}\|_p^2
   &=\|T^\lambda F T^\lambda\|_{p/2}\\
   &\le\|T^\lambda P T^\lambda\|_{p/2}
    \le [\operatorname{Tr}(P^{p/2}T^N)]^{2/p}.
 \end{split}
\]
Apply the symmetric right bound. In particular
\[
 \|Z^{-1/2}T^\lambda E T^\rho\|_2
   \le 2\,\omega_N(P^{p/2})^{1/p}\omega_N(P^{q/2})^{1/q}.
 \tag{3}
\]
No replacement by an unweighted absolute heat trace and no bound on a global partition is used. In a true site kernel this thermal average of \(P(W)\) is the original positive Wilson site-slice average (bounded multiplication under the genuine trace). A physical source prefactor must multiply the result.

Subtract \(L\) at the marked coordinates (which does not affect nonzero physical transition weights). Equations (1)–(2) give the exact relative source matrix, with blanks to be applied:
\[
 [\cosh(\operatorname{ad}L/2)-f(\operatorname{ad}L)]W + E .
\]
On \(0<|\omega|\le\Omega,\ a\Omega\le1\), where \(\omega=(L_i-L_j)/a\) is the actual Bohr frequency, the scalar coefficient is \(x^2/6+O(x^4)\), \(x=a\omega\). The first term therefore costs at most \(C(a\Omega)^2\omega_N(W^2)^{1/2}\) in the square root of the projected marked weight: by weighted arithmetic-geometric mean, as in the [kinetic residual bound](2026-12-11-wilson-full-kinetic-scale-residual.md), the unfiltered noncommuting padded \(W\) norm is at most \(\omega_N(W^2)^{1/2}\). The full \(\cosh\) multiplier need not be bounded as an unpadded operator; its paired expression is the true spatial score, and this estimate is on the actual frequency window **after** its placement. Adding (3) pays the matched score using the full signed packet. Fixed momentum cutoffs can only decrease this bound whenever defined, without proving the nonzero-momentum stress projection or the literal stress matching.

There is a useful strict distinction from global oscillation bounds: in a finite control with one unperturbed block and a genuinely noncommuting two-state hot block, \(W\le0\) can have norm \(M\) supported in that hot block. If its original Gibbs probability is at most \(2e^{-3M}\), using \(p=q=4\) makes the nonlinear allowance \(O(e^{-M/2})\) although \(\|W\|\to\infty\); no statement is made that real Wilson fields have this tail. Conversely rare states not paying those **tilted** moments remain an explicit failure mode.

## 4. The isotropic β tangent does not cancel by this matching alone

At isotropic \(K=K_\beta,\ W=-\beta\sum D_p\) with \(D_p\) the spatial plaquette deficits, the calibrated Wilson coupling derivative \(\tau\partial_\tau\) changes **both** strengths according to the common \(\beta\). After the correctly controlled temporal replacement from the preceding full-lattice note, its magnetic relative coefficient is \(\theta(\beta)=\tau(d\beta/d\tau)/\beta=-\tau/f_2(\beta)\), where \(\tau\sim1/\beta\) and \(f_2\sim1/\beta\) as proved there. Thus \(\theta=-1+O(1/\beta)\), not \(+1\). Compared to the special matched source, the actual calibrated \(\beta\) tangent has a further exact off-diagonal term
\[
 (\theta-1)\cosh(\operatorname{ad}L/2)W
\]
with coefficient tending to \(-2\). This is a missing signed response, not quadratic in small frequency for algebraic reasons. At fixed \(\beta\) in a family with small spatial action, the remainder (2) is second order whereas this sign mismatch is generically linear off-diagonal. The earlier thin-bridge cancellation therefore cannot be applied to the common isotropic \(\beta\) derivative by identifying the kinetic matching coordinate alone. The actual normalized stress may involve other physical variations and cancellations; this calculation does not identify it with a bare \(\beta\) derivative.

Even the matched part still needs a source-weighted, volume-controlled bound for \(P(W)\) at the original physical normalization. A sum of deficits at one whole spatial slice can have extensive tilted moments, and no estimate here controls them at physical scale. The unmatched term, retained exterior means, original near-null spectral bound, inverse-5/2 moment, null exclusion and common physical mass threshold remain open. Maxwell, logarithmically soft spectra and hidden-state controls remain compatible with (2)–(3); no mass-generation claim follows.

[Internal finite-matrix checks](verify-wilson-log-kinetic-magnetic-remainder.mjs): 60 independent positive-transfer log/resolvent form controls (20 one-sided), 60 asymmetric thermal allowance and polar-log checks, six quadratic-multiplier controls and six rare-weight cases. They corroborate the algebra, not an external referee, a physical ensemble simulation, or scientific priority.
