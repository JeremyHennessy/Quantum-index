# Ordered Wilson static stress: electric exterior means are a Laplacian; magnetic center signs survive

December 14, 2026 UTC · Track A C/D1 · exact base 357e3609b63695db7a1ed49ae27254338a992bea. Actual periodic compact SU(2) Wilson Hamiltonian after ordered time refinement on spatial cubic tori \(4\mid L,\ L\ge8\), \(N=L^3\). All physical Gauss states and the original period \(B\) are kept. Take \(\beta=B\Delta\downarrow0\) first at each fixed torus with \(z=Bg\in[0,z_*]\) fixed. The limiting interacting model has volume-uniform estimates, **not** a uniform rate for the \(\beta\) limit or a result on the simultaneous physical coupling ray.

**Result.** In this ordered limit of the actual dimensionless signed Wilson cell's original-period static susceptibility, its full exterior-conditioned electric mean is exactly a lattice Laplacian, with a volume-uniform \(L^2\) potential. The other electric contribution is exponentially localized in lattice distance and has known total mass. At low spatial momenta the only unsuppressed nonlocal component that this argument leaves is the magnetic covariance; no differentiating of the original observed source is assumed. There is also a volume-uniform magnetic center-sign innovation that no adjoint-measurable cancellation can remove from this static response. This second fact uses the **actual interacting** center-sign law, not independent signs. Neither fact bounds the positive-frequency, contact-/plateau-subtracted, physically normalized stress source.

## 1. Recover the genuine signed susceptibility before reducing regression

Let \(C_e\) be the round SU(2) link Laplacian with nonnegative highest-weight eigenvalue \(j(j+2)\). Write \(W_p=1-\tfrac12\operatorname{tr}U_p\). For real lattice test \(f_x\), let
\[
 a^f_{xy}=(f_x+f_y)/2,\qquad b_p^f=\tfrac14\sum_{x\in p} f_x,\qquad
 S_f^B=\beta\sum_e a_e^f C_e-z\sum_p b_p^f W_p .
\]
Thus \(S_f^B\) is \(B\) times the ordered signed cell in this convention, not an independently chosen improved or infrared-filtered source. For source coordinates \(t,u\) set \(s_e=1+t a_e^f+u a_e^q\) and \(V(t,u)=z\sum_p(1-t b_p^f-u b_p^q) W_p\); use
\[
 Z_\beta(t,u)=\operatorname{Tr}_{\rm Gauss}
              e^{-\beta\sum_e s_e C_e-V(t,u)} .
\]
Its mixed log derivative at zero is the connected Kubo–Mori (entire-period imaginary-time) pairing of \(S_f^B,S_q^B\). This follows from differentiating the trace of the semigroup with an affine exponent, with the two time orders included by trace cyclicity; constants center the observables. It includes the complete equal-energy block and every common hot energy. This is not the ordinary equal-time operator covariance.

Here is a justification of **derivative convergence**, rather than differentiating a TV error for an unbounded operator. For fixed real \(t,u\) in a neighborhood of zero, the [actual Gauss heat bridge](2026-12-14-wilson-periodic-center-neutral.md#1-complete-original-period-gauss-integral) now has each kinetic period \(\beta s_e\) in a fixed ratio to \(\beta\). The same near-center product heat formula, folding and integrable radial majorant apply with constants uniform over \(s_e\in[1/2,2]\) at this fixed torus. The real bridge potential remains bounded and each bridge collapses to its original initial link. With \(E=3N\) edges it gives
\[
 \beta^{3(E-N)/2} Z_\beta(t,u)
 \longrightarrow c_\Lambda \prod_e s_e^{-3/2}
  \int \exp\!\left[-V(t,u;U)-\sum_e\frac{Q_e}{4s_e}\right]dv\,dU,
 \qquad Q_e=|v_x-O_e v_y|^2,\quad O_e=\operatorname{Ad}_{U_e}.       \tag{1}
\]
The common center sign contributes only a source-independent factor \(c_\Lambda\). The same integrable radial envelope works even for negative magnetic **perturbations** on this finite torus because each \(W_p\) is bounded. For actual uniform bounds below, \(z\) is nonnegative in the stated range.

For complex \(t,u\) in a small fixed polydisk all \(s_e\) lie in a fixed compact right sector near 1. The round SU(2) Poisson-image formula used in the periodic bridge has a holomorphic continuation in heat time there. Its absolute value obeys \(|p_{r\beta s_e}(\theta)|\le C p_{c_0 r\beta}(\theta)\), uniformly in \(0<r\le1,\ 0<\beta\le\beta_0\). Explicitly the Gaussian images at \(\theta\) carry exponents with real inverse time bounded below by \(c/(r\beta)\). Near either endpoint write the image numerator, which vanishes at \(0,\pi\), as the integral of its angular derivative to cancel the sine denominator; near 0 the Gaussian derivative gives \(C(r\beta)^{-3/2}e^{-c\theta^2/(r\beta)}\) after weakening a fixed exponent, while near \(\pi\) any extra powers are absorbed by its positive distance. Away from endpoints use the original quotient and sum the Gaussian image tails. For the real lower bound use the first image on \([0,\pi/2]\), taking the derivative limit at zero, and outside this range convolve three equal real heat segments through balls of radius \(c\sqrt{r\beta}\) along a shortest geodesic. This yields \(c(r\beta)^{-3/2}e^{-C_1\theta^2/(r\beta)}\) at every angle (also at \(\pi\)). Enlarging the reference time by fixed \(c_0\) proves the comparison. The compact Poisson-area calculation is classical; see [Hall–Mitchell, §5.2 around (42)](https://arxiv.org/pdf/quant-ph/0109086#page=14) for the compact sphere expansion.

Expand the bounded multiplication \(V(t,u)\) by the time-ordered Dyson formula around the independently evolving links, not around a spectral truncation. For each term with \(n\) potential factors, take absolute values of the \(n+1\) complex product heat kernels, apply the comparison to each one, and convolve the positive reference kernels over the same path with the same final Gauss twist. The integrated bound is \(C^{E(n+1)}\|V\|_\infty^n Z^0_{c_0\beta}/n!\), where \(Z^0\) is the original-period pure electric Gauss trace with rate scaled by \(c_0\). The factorial is the actual time simplex volume. The trace series is also absolutely convergent in trace norm at each positive \(\beta\): a longest kinetic leg of length at least \(1/(n+1)\) pays a polynomial \((n+1)^{3E/2}\) from the product heat trace; the other bounded factors cost \(\|V\|_\infty^n\). Thus the holomorphic family \(\beta^{3(E-N)/2} Z_\beta\) is locally bounded as \(\beta\downarrow0\), by (1) for the reference pure electric trace. Every normal limit agrees on a product of real intervals by (1), hence everywhere by the one-variable identity theorem applied twice. Cauchy gives derivative convergence. The limit is positive at the real origin, so dividing by \(Z_\beta(0,0)\) for the logarithmic derivatives has a finite nonzero scaled denominator. The argument is only at fixed spatial torus; the constants in this complex extension need not be volume-uniform.

## 2. Exact limit formula with the edge-contact and both covariances

Let \(\mathcal P_z\) be the probability in (1) at zero, and \(\nu_z\) its true \(U\)-marginal proportional to \(e^{-zW(U)}(\det L_U)^{-1/2}dU\). Define
\[
 \mathcal E_x(v,U)=\tfrac18\sum_{e\ni x}Q_e,\qquad
 M_x(U)=\tfrac14\sum_{p\ni x}W_p(U).
\]
Brackets \(\mathcal E(f),M(f)\) denote real test sums. Differentiating the exact limiting integral gives the local score \(\mathcal E(f)+zM(f)-\frac32\sum_e a_e^f\). Importantly, its second derivative also carries the edge term \(\sum_e a_e^f a_e^q(3/2-Q_e/2)\); omitting it changes even the constant spatial mode. Consequently
\[
 \lim_{\beta\downarrow0}\partial_t\partial_u\log Z_\beta(0,0)
 = \tfrac12\sum_e a_e^f a_e^q
   +\operatorname{Cov}_{\mathcal P_z}(\mathcal E(f)+zM(f),\mathcal E(q)+zM(q)).    \tag{2}
\]
To obtain the explicit \(1/2\), put \(D_U v=(v_x-O_e v_y)_e\), \(L_U=D_U^*D_U\), \(G=L_U^{-1}\), and \(P=D_U G D_U^*\) on the oriented edge space (one orientation per unoriented edge). The two-axis condition ensures invertibility a.s.; \(P\) is an orthogonal projection of rank \(3N\). The conditional Gaussian covariance given \(U\) is \(2G\), so \(E(Q_e/2\mid U)=\operatorname{tr}P_{ee}\). The cubic torus and homogeneous action make every edge trace have the same mean \(3N/E=1\). This is the connection-matrix version of the projection identity used for ordinary graph effective resistance (e.g. [Spielman–Srivastava, §3](https://arxiv.org/pdf/0803.0929), [Kenyon, §2](https://arxiv.org/pdf/1001.4028#page=3) for the connection Laplacian). No scalar determinant surrogate has replaced the actual law.

### The full electric conditional mean is a divergence

Write \(\gamma_x(U)=\operatorname{tr}_{\mathbb R^3}G_{xx}\) and \(\Delta_{\mathrm{lat}}\gamma_x=\sum_{y\sim x}(\gamma_y-\gamma_x)\). Use \(L_U G=I\) at the vertex \(x\):
\(\sum_{y\sim x}O_{xy}G_{yx}=6G_{xx}-I_3\).
Expanding each of the six incident \(D_e G D_e^*\) blocks and taking traces gives the exact local identity
\[
 \sum_{e\ni x}\operatorname{tr}P_{ee}=6+\Delta_{\rm lat}\gamma_x,\qquad
 E(\mathcal E_x\mid U)=\tfrac32+\tfrac14\Delta_{\rm lat}\gamma_x.     \tag{3}
\]
This is a consequence of the true **endpoint-averaged** electric energy; a generic signed selection of directions at one vertex need not have this identity. It does not assume any decay of \(\gamma\)'s connected correlation. In particular no mode was filtered out of the tested source.

There is a volume-uniform \(\sup_x\|\gamma_x\|_{L^2(\nu_z)}\le C_{z_*}\), including rare fields. Select four distinct cubes a bounded graph distance from \(x\), available already on the smallest admitted torus. The [linear joint two-axis debit](2026-12-14-wilson-retained-link-odds.md#1-a-genuinely-polynomial-non-abelian-block-debit) gives \(\nu_z(\max_i\lambda_{b_i}<d)\le (C_{z_*}d)^4\). For each field use a bounded path to the best cube. Its actual two transported holonomies give \(Q_U(v)\ge c \lambda_*|v_{\rm root}|^2\). Telescoping along the path gives \(|v_x|^2\le C(1+\lambda_*^{-1})Q_U(v)\); the possible almost-flat fields were not removed. Dualizing bounds \(\|G_{xx}\|\), and integrating the fourth-power weak-axis tail pays the second inverse moment as claimed. In this ordered model a physically averaged \(f_x=a^3 f(ax)\) from a fixed smooth compactly supported physical profile \(f\) satisfies \(\sum_x|\Delta_{\rm lat}f_x|=O_f(a^2)\). Equation (3) and lattice summation by parts therefore control the centered full conditional electric mean of this actual averaged mark in \(L^2\) at \(O_{f,z_*}(a^2)\), without a spatial pointwise mixing hypothesis. It enables comparison at growing support **in the limiting model only**; an external source calibration factor \(a^{-q}\) must still be paid explicitly.

### The other electric term is short range at original static normalization

Conditional on \(U\), the Wick covariance of \(Q_e/4,Q_d/4\) is \(\tfrac12\|P_{ed}\|_{\rm HS}^2\). Each diagonal block has norm at most one, since \(P\) is a projection. Apply the [relative two-axis Green estimate](2026-12-14-wilson-two-axis-screen.md#3-relative-resolvent-through-the-good-blocks) to \(D_e^*,D_d^*\), with endpoint supports and their exact covariance units. Together with the exponentially rare bad path event, it makes the expected squared block \(Ce^{-c\operatorname{dist}(e,d)}\). Thus \(C_{xy}:=E_{\nu_z}\operatorname{Cov}(\mathcal E_x,\mathcal E_y\mid U)\) is nonnegative and exponentially bounded in lattice distance. It is not the complete covariance. Because \(\sum_d\|P_{ed}\|_{\rm HS}^2=\operatorname{tr}P_{ee}\), summing the site-conditioned covariances over all \(y\) gives \(E(\mathcal E_x\mid U)\). The full averaged conditional row mass is therefore exactly \(3/2\).

Equation (2) now splits into a shared-edge contact, the above exponentially localized kernel, and
\[
 \operatorname{Cov}_{\nu_z}
 \left(\tfrac14(\Delta_{\rm lat}\gamma)(f)+z M(f),\
       \tfrac14(\Delta_{\rm lat}\gamma)(q)+z M(q)\right).               \tag{4}
\]
In particular, before or after pairing with an undifferenced magnetic source the electric exterior mean has two spatial differences. This is not merely a bound on a conditional fluctuation with its mean ignored.

## 3. Quantitative low-momentum separation in the interacting limit

Use unitary spatial Fourier transform on \(N\) sites; all Fourier variables of random quantities in this paragraph are centered. Let \(d(k)^2=\sum_i|1-e^{ik_i}|^2\). The contact symbol in (2) is \(\frac14(3+\sum_i\cos k_i)\). The conditional kernel's symbol is \(3/2+O(d(k)^2)\), since it is even and its exponential lattice bound pays the uniform second spatial moment on the torus. Let \(H_z(k)\) be (2) on the unit-norm plane wave \(N^{-1/2}e^{ikx}\), with Hermitian pairing by real polarization. Thus
\[
 H_z(k)=3+O_{z_*}(d(k)^2)
       +E_{\nu_z}\big|z\widehat M(k)-\tfrac14 d(k)^2\widehat\gamma(k)\big|^2 .  \tag{5}
\]
The \(O(d(k)^2)\) is the deviation of the two short-range terms from their exact constants, not a replacement for the positive last term. At \(k=0\) the electric correction is identically zero. Parseval, the \(\gamma\) bound, and bounded \(M_x\) now give for \(0<\lambda\le1\)
\[
 \frac1N\!\sum_{d(k)\le\lambda}
 \left|H_z(k)-3-z^2 E|\widehat M(k)|^2\right|
 \le C_{z_*}\big[
    \lambda^2(\lambda^3+N^{-1})+z\lambda^2+\lambda^4\big].               \tag{6}
\]
Indeed the electric conditional-mean auto budget takes \(d(k)^4\) times the total normalized \(\gamma\) variance; for the mixed term use Cauchy–Schwarz between that budget and the total normalized \(M\) variance. The small-ball counting bound is only used on the short-range term. No uniform smallness of the unfiltered magnetic variance by itself is proved.

## 4. A genuinely magnetic component cannot cancel against any adjoint predictor

Condition further on the **complete** collection of adjoint links \(\mathcal A=\sigma(\operatorname{Ad}U_e:e)\), without discarding it. Choose measurable SU(2) lifts of these adjoint matrices and write \(U_e=\sigma_e U_e^{\rm lift}\), \(\sigma_e\in\{\pm1\}\). Let \(u_p=\tfrac12\operatorname{tr}U_p^{\rm lift}\), \(|u_p|\le1\), and \(\sigma_p=\prod_{e\in p}\sigma_e\). The determinant and all conditional electric quantities are adjoint-measurable; conditional on \(\mathcal A\), the **actual signs** have strictly positive law proportional to \(e^{z\sum_p u_p\sigma_p}\). No independence of plaquettes or signs is assumed except for the specified conditional blocks. Changing lifts treats the \(\sigma_e\)'s correspondingly and leaves every formula invariant.

For any complex plaquette weights \(b_p\), let \(X=\sum_p b_p u_p\sigma_p\). The link conflict graph, joining links sharing a plaquette, has degree at most 12. In any one of at most 13 color classes, given the other signs, the retained signs are independent. \(X\) is affine separately with coefficient \(A_e=\sum_{p\ni e}b_p u_p\sigma_{p\setminus e}\); the thermal variance of each sign given the exterior is at least \(\chi_z=\operatorname{sech}^2(4z)\). By total variance and then averaging the class bounds,
\[
 \operatorname{Var}(X\mid\mathcal A)\ge
 (\chi_z/13)\sum_e E(|A_e|^2\mid\mathcal A).
\]
For each \(p\ni e\), its opposite edge appears in no other plaquette incident on \(e\) on this torus. Resample just its one sign conditional on all other signs and \(\mathcal A\). The same finite-energy variance lower gives \(E(|A_e|^2\mid\mathcal A)\ge\chi_z|b_pu_p|^2\), for any chosen \(p\ni e\). Average over the four possibilities then sum all edges; each plaquette is counted four times. Therefore \(\operatorname{Var}(X\mid\mathcal A)\ge(\chi_z^2/13)\sum_p|b_pu_p|^2\).

Finally \(E_{\nu_z}u_p^2\ge c_{z_*}>0\) uniformly. It equals the squared fundamental trace-half of the actual plaquette. Choose one of its links; condition on \(v\) and all other links under \(\mathcal P_z\). When its two radii are \(\le R\), its Haar conditional density is bounded **below** by \(e^{-R^2-8z_*}\) by the oscillations of the actual kinetic edge term and the four bounded magnetic faces. The fixed left/right Haar transformations map that link to the plaquette variable, whose square trace-half Haar average is \(1/4\) by fundamental character orthogonality. Choose \(R\) fixed with the probability of both moderate radii at least \(1/2\) from the [real chessboard radial moments](2026-12-14-wilson-radial-chessboard.md). Only a two-endpoint moderate event is used and all configurations are retained in the result. This proves the exact static decomposition consequence
\[
 E_{\nu_z}\operatorname{Var}(M(f)\mid\mathcal A)\ge
 c_{z_*}\sum_p |b_p^f|^2,\qquad
 \operatorname{Var}_{\nu_z}(J(\mathcal A)+z M(f))
     \ge c_{z_*} z^2\sum_p|b_p^f|^2                                \tag{7}
\]
for any square-integrable adjoint-link predictor \(J\). This is a lower on a local innovation budget, not an enduring correlation between separated boxes. For a normalized plane wave with \(d(k)\le1\), its three per-site plaquette-corner multipliers are \((1+e^{ik_i})(1+e^{ik_j})/4\), so the right side is bounded below by \(c z^2\). At \(z=0\) the magnetic component of the signed score vanishes.

## 5. Adversarial scope and decision

The zero-momentum electric susceptibility is exactly 3 per site; an independent check is global rescaling in (1), for which the partition changes by \(s^{-3N}\) with \(z\) untouched. It does **not** imply the zero-momentum full susceptibility equals 3: at \(z>0\) it also contains \(z^2\operatorname{Var}_{\nu_z}\widehat M(0)\), with the interacting sign lower just proved. A generic common-link mean or constant contact subtraction loses this term. In Maxwell/flat adjoint there is a parallel kernel and the two-axis proof of the uniform potential bound is unavailable; the formal projection identity uses a pseudoinverse and subtracts the parallel projection. A flat comparator cannot be used to suppress the actual SU(2) center-sign term. Conversely all the static mass could sit in a zero band, and a logarithmically improved gapless or hidden-state spectrum does not violate any stated static identity. No contact-subtracted, plateau-subtracted or vacuum-positive transfer result follows. The sign floor is not a violation of spatial mixing and certifies neither physical decay nor nondecay. Rare configurations were paid in the specified ordered law, not by clipping a physically normalized source or claiming uniform isotropic refinement. Absolute or perimeter-error estimates cannot supply the missing relative source and matrix-element comparison.

**Next mechanism.** Keep the explicit magnetic covariance from (4), separate its conditional sign innovation from the covariance of adjoint-conditioned magnetic means, and test its **positive-frequency** signed transfer using the original physical stress calibration and the actual dynamic mark. Do not infer D1 from (6), turn this into a mass-gap claim, or optimize more far-collar estimates of the already controlled electric conditional term.

[Independent internal calculation](verify-wilson-static-stress-leverage-2026-12-14.mjs) checks 280 vertex identities, 45,096 edge blocks, 840 projection row sums, nine differing-profile log-determinant Hessians against finite differences, 840 genuine plaquette conflict/unique-opposite-edge supports, and 16 exhaustive interacting cube sign sums of 4,096 configurations each. These test algebra and constants on small graphs, not a thermodynamic or external review.
