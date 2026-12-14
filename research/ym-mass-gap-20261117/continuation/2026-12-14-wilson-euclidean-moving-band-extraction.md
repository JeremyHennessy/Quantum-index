# Actual Wilson thermal-to-vacuum comparison for a moving annular band, using only Euclidean data

December 14, 2026 UTC · Track A C/D1 · exact base a01ee21b4da5c13dd959a6cd4f0d59af298046c3. Research only. Quantitative result in the established small-spatial-coupling **anisotropic** compact SU(2) regime; no isotropic continuum or physical mass-gap claim.

**Result.** A positive polynomial test of separated Euclidean lags compares the full original-period thermal and vacuum spectral bands \(0<\omega-|k|\asymp\eta\) on a fixed nonzero momentum annulus. Its reflected KMS branch is explicitly paid, its static branch is exactly annihilated, and the real-space spatial kernel has a volume-independent absolute sum. Applying the proved Wilson closing-seam estimate to an actual, reflection-matched signed path mark gives a two-sided comparison with arbitrary prescribed power error when the **actual original period** is chosen to grow at order \(\eta^{-2}\log(1/\eta)\) at the stated regulator. It requires neither a presumed vacuum gap nor real-time propagation estimates or a global heat ratio. The price is genuine period growth; the result does not control arbitrarily small \(\eta\) at a fixed period.

## 1. Both original energy legs and the same vacuum source

On a finite periodic spatial lattice write \(C_B(t,x)\) for the connected same-source Euclidean covariance on the original period \(B\), at spatial separation \(x\), and \(C_0(t,x)\) for the true zero-temperature vacuum of the **same** spatial regulator and couplings. In the eventual Wilson application the source is one blocking interval, of duration \(\tau\), with a real reflection-symmetric gauge-invariant mark. Write \(U=T^{m}/\Lambda^{m}\) for the blank vacuum-normalized block transfer, where \(m\) is the actual block step count and \(\Lambda\) the Perron eigenvalue of the one-step transfer. If \(A\) denotes replacement of one block by the same marked kernel (with the same blank normalization), the trace for marked block starts \(l=t/\tau\) apart is
\[
 \operatorname{Tr}(A U^{l-1} A_x U^{L-l-1})/\operatorname{Tr}(U^L),\qquad
 B=L\tau.
\]
Reflection-even real marking makes \(A\) self-adjoint. In the blank spectral basis use the midpoint matrix elements \(S_{ij}=U_i^{-1/2}A_{ij}U_j^{-1/2}\), without assuming an operator-norm bound on \(S\). The excerpted expression at separated times gives the needed nonnegative spectral sums. Vacuum uses the very same mark and chronological offsets. There is no change of either physical source or Gibbs normalization. A possible time-static component of the connected periodic correlator need not be assumed to vanish.

All translations can be diagonalized along with \(U\). Let \(\nu_B^+\) be the positive-Bohr forward measure, with original weights \(e^{-BE_i}|S_{ji}|^2/\operatorname{Tr}U^L\) for \(\omega=E_j-E_i>0\) and the corresponding momentum transfer \(k\). The opposite branch uses \(e^{-(B-t)\omega}\) and \(-k\) in the Euclidean correlator. At the vacuum the separated positive-frequency branch has only \(e^{-t\omega}\). Work with the **separated positive anchor**
\[
 d\mu_{B,a}=e^{-a\omega}d\nu_B^+,\qquad
 d\mu_{0,a}=e^{-a\omega}d\nu_0^+,
\]
where \(a\ge2\tau\) is an admissible lag and the tested \(a+jh\) below are all separated. Denote their masses by \(M_B,M_0\); each is bounded by its spatially coincident separated connected covariance at \(a\), since its positive-frequency terms are included with nonnegative weights and the remaining static connected variance is nonnegative. No contact-time bound is needed. The original positive thermal midpoint weight is bounded by \(\mu_{B,a}\) when \(B/2\ge a\), but the reverse comparison below uses the anchored **forward** measure, not that smaller midpoint measure.

## 2. Positive filter with a controlled reciprocal branch

Use an even nonnegative smooth momentum cutoff \(\chi\), supported in a fixed annulus \(0<q_0\le |k|\le q_1\) inside the spatial Brillouin zone and zero near its boundary. Set \(c(k)=|k|\) on a neighborhood of this support, with any smooth even extension where the cutoff is zero. Use one positive admitted delay \(h\), in a fixed positive bounded interval if regulators vary. Put \(x=e^{-h\omega}\). Choose a smooth \(0\le g\le1\), supported in \([1/2,5/2]\), equal to one on \([3/4,9/4]\), and define, including the zero extension at \(x=0\),
\[
 f_\eta(k,x)=g\!\left(\frac{-\log x/h-c(k)}{\eta}\right),\quad
 p_n(k,x)=\sum_{r=0}^n \binom nr f_\eta(k,r/n)x^r(1-x)^{n-r},\quad
 Q_n=p_n^2=\sum_{j=0}^{2n} b_j(k)x^j.
\]
Use \(I_\eta=\{\eta\le \omega-c(k)\le2\eta\}\) and \(J_\eta=\{\eta/4\le \omega-c(k)\le3\eta\}\). For \(k\) in the cutoff and \(0<\eta\le\eta_0\) fixed above, \(f=1\) in an \(x\)-neighborhood of each point in \(I_\eta\) of radius \(c_*\eta\); points outside \(J_\eta\) are at least \(c_*\eta\) from its support. Here \(c_*>0\) follows from the derivative of \(e^{-h\omega}\) on the fixed frequency interval around the annulus. For far outside that interval the endpoint distances are only larger. Apply [Hoeffding's Bernoulli bound](https://doi.org/10.1080/01621459.1963.10500830) to the Bernstein expectation: \(0\le Q_n\le1\) on \(0\le x\le1\), \(Q_n\ge1/4\) on \(I_\eta\) once \(2e^{-2n c_*^2\eta^2}\le1/2\), and \(Q_n\le e^{-4n c_*^2\eta^2}\) outside \(J_\eta\). Also \(p_n(k,1)=0\) and thus \(\sum_j b_j(k)=0\). Static removal works at **every** momentum, not just at zero spatial momentum.

A same-period Euclidean polynomial necessarily sees the reflected factors \(Q_n(k,x^{-1})\); treating them as if they had the forward bound is invalid. Here the square makes this branch nonnegative. All nonzero samples have \(r/n\le e^{-h q_0}\), so \(n-r\ge dn\) with \(d=1-e^{-h q_0}>0\). For \(0<x\le1\) the exact identity
\[
 x^n p_n(k,1/x)=\sum_r\binom nr f_\eta(k,r/n)(x-1)^{n-r}
\]
implies \(|x^n p_n(k,1/x)|\le 2^n(1-x)^{dn}\). Relative to the separated anchor, the reflected multiplier is \(x^{(B-2a)/h} Q_n(k,x^{-1})\). If
\[
 B\ge 2a+(2+\rho)nh ,
\quad
 4\left(\frac{\rho}{\rho+2d}\right)^\rho
   \left(\frac{2d}{\rho+2d}\right)^{2d}\le\tfrac12,
\]
the reflected branch is pointwise at most \(2^{-n}\), by maximizing \(4^n x^{\rho n}(1-x)^{2dn}\) on \([0,1]\). Such a \(\rho\) depends only on the fixed annulus/delay, not on volume, \(\eta\), energy or \(\beta_t,\beta_s\); take a lower bound on \(d\) for a fixed interval of \(h\). In particular the \(x\simeq1\) (very small absolute \(\omega\)) contribution is paid without assuming a gap. All the actual tested lags \(a+jh\) lie in \([a,B/2]\).

## 3. Exact spatial summation cost and both comparison directions

At finite spatial torus use the inverse discrete Fourier kernels \(\widehat{\chi b_j}(x)\) and contract the exact correlators at \(a+jh\). Choose transform sign consistently with the forward momentum convention; all masks are even, so the reflected branch uses the same weight. The signed Euclidean contraction has the following two **positive** spectral expressions:
\[
 {\cal R}_0=\int \chi(k)Q_n(k,x)\,d\mu_{0,a},\qquad
 {\cal R}_B=\int \chi(k)\{Q_n(k,x)+x^{(B-2a)/h}Q_n(k,x^{-1})\}\,d\mu_{B,a}.
\]
These follow pair by pair and there is no finite-period vacuum approximation in either identity. The killed time-static term has multiplier \(Q_n(k,1)=0\) even for degenerate energies at nonzero momentum. Nonoverlapping supports ensure no contact insertion. The sign-sensitive covariance contractions are a way to implement a positive test, not a subtraction of thermal spectral measures.

For \(|\gamma|\le4\), derivatives of \(f_\eta(k,r/n)\) in \(k\) are bounded by \(C_\gamma\eta^{-|\gamma|}\) on the cutoff (take \(0<\eta\le1\)), uniformly in \(r,n\). Expanding \((1-x)^{n-r}\), the sum of absolute monomial coefficients is bounded by \(\sum_r\binom nr2^{n-r}=3^n\) and the square by \(9^n\). The product rule therefore gives
\[
 \sum_{j\le2n}\sum_{|\gamma|\le4}\|\partial^\gamma(\chi b_j)\|_{L^1}\le C_\chi (1+\eta^{-4})9^n.
\]
For spatial spacing \(a_s\), integrate by parts using \((1-\Delta_k)^2\) in the compact momentum support. The infinite-lattice Fourier coefficient at \(x\in a_s\mathbb Z^3\) is bounded by a constant times \(a_s^3(1+|x|^2)^{-2}\) times these derivative norms. The lattice sum of this envelope is bounded uniformly for \(0<a_s\le a_{s,0}\). The periodic finite-volume coefficients are periodizations of these absolutely summable coefficients, so their total absolute sum is no larger. This avoids replacing a spatially extended readout by a sum with a volume prefactor. No statement about physical locality of real-time dynamics is used.

With
\[
 D=\sup_{x,\ 0\le j\le 2n}|C_B(a+jh,x)-C_0(a+jh,x)|,\qquad
 E=C_\chi (1+\eta^{-4})9^n D,\qquad
 \varepsilon_n=e^{-4n c_*^2\eta^2},
\]
this proves \(|{\cal R}_B-{\cal R}_0|\le E\). Writing \(\mu(\chi,I)=\int_I\chi\,d\mu\), by positivity and the plateau bounds on \(Q_n\) we obtain
\[
 \begin{aligned}
 \mu_{B,a}(\chi,I_\eta)&\le4\{\mu_{0,a}(\chi,J_\eta)+\|\chi\|_\infty\varepsilon_n M_0+E\},\\
 \mu_{0,a}(\chi,I_\eta)&\le4\{\mu_{B,a}(\chi,J_\eta)+\|\chi\|_\infty(\varepsilon_n+2^{-n})M_B+E\}.
 \end{aligned}
\]
The forward upper bound actually needs only positivity of the reflected term, while the reverse direction pays its full bound. These are interval inequalities, not exact determination of a spectral measure from finitely many values.

## 4. Pay the covariance error on genuine anisotropic compact Wilson pages

Use the [actual periodic-to-open Wilson seam comparison](2026-12-06-wilson-local-thermal-vacuum-seam-transfer.md), with original blocked coupling condition \((1+\beta_t)\beta_s\le c_s\), block length \(m=\lceil D_*(1+\beta_t)\rceil\), \(N_t=mL\) and the original positive periodic law. Use, for example, a fixed spatial neighborhood and one actual signed, reflection-even plaquette path source in a block. One eligible mark is the block average of \(\beta_t(1-\tfrac12\operatorname{ReTr}U_{0i})\) over temporal faces on a fixed link, minus the block average of \(\beta_s(1-\tfrac12\operatorname{ReTr}U_{ij})\) on a fixed spatial face over internal slices \(1,\ldots,m-1\). Reflection reverses step index and orientation as appropriate and preserves the real plaquette trace. Its support in the block-coordinate description is a fixed list of path seeds and endpoints; the number of elementary time slices of the average does **not** increase that list. The prior single-increment domination under the exact bridge and spatial tilt gives every fixed \(L^p\) bound on the scaled temporal mark, then Minkowski pays the block average with no factor \(m\); the spatial mark is bounded directly. Any fixed finite reflection-matched linear combination of these marks works with its actual coefficients. This is a native signed anisotropic source with original normalization, **not** a derivation that it equals the fully renormalized scalar stress.

For each separation \(a+jh=l\tau\le B/2\), put the changed closure in the middle of the longer unmarked arc. The support of both marks is at graph distance at least \(L/4-O(1)\) from the changed specs, independently of the spatial translation of the second mark. The volume-uniform covariance cost of the actual full periodic law against the long open pads, and then the true vacuum on the fixed spatial regulator, is accordingly
\[
 D\le C e^{-\kappa L},\qquad M_B+M_0\le C
\]
for this fixed moment and mark class. These are direct consequences of the already proved closing-seam and moment bounds; no separate high-energy tail or vacuum gap is supplied. The cutoff coefficients act on the same two ensembles and do not change the path mark. All spatial data, including exterior-conditioned means, are included by the prior original-marginal bound.

Take \(n=\lceil C_p\eta^{-2}\log(1/\eta)\rceil\), with \(C_p\) large enough for the stated filter conditions and any desired exponent \(p>0\). Choose the original period satisfying the reciprocal-branch condition and \(L\ge\kappa^{-1}(n\log9+(p+5)\log(1/\eta)+C)\). Then the additive terms are \(O(\eta^p)\) in the actual unchanged source units, uniformly in spatial volume. With admissible delay and anchor fixed at a given regulator, the required original physical period can be chosen of order \(\eta^{-2}\log(1/\eta)\). The estimates compare bands with \(s=\omega^2-|k|^2\asymp\eta\) on the nonzero annulus; they do not equate the resulting positive spatially integrated measure with the physical scalar rest measure \(\sigma\). If the same argument were available for the correctly physically normalized source with regulator-uniform seam and source constants, the additive error could be made summable in the desired inverse-shell budget by choosing \(p>5/2\). The vacuum band's actual weight would still have to be proved small, and a single fixed period does not satisfy this all-scale selection.

## 5. What changed and what is ruled out

The [previous real-time filter](2026-12-13-source-local-thermal-vacuum-frequency-band.md) required a difference of real-time two-leg expectations on a growing light cone. The [known Euclidean closure theorem](2026-12-06-wilson-local-thermal-vacuum-seam-transfer.md) alone paid only separated Euclidean covariances. The new step genuinely combines those fixed-source Euclidean inputs with a moving positive frequency-momentum band, including a quantitative reflected cost and the exact coefficient/spatial debit. [Hansen–Lupo–Tantalo, Eqs. (8)–(11) and footnote 2](https://arxiv.org/pdf/1903.06476#page=3) use linear combinations of Euclidean lags and a reflected basis for approximate finite-period vacuum extraction. Here the formula for the spectrum of **Bohr differences** is exact and includes both thermal legs; positivity, the reciprocal bound and the explicit actual-law error are essential. This is not a priority claim for Euclidean reconstruction, Bernstein polynomials or the Bose/KMS kernel.

The [actual tuned Wilson soft-doublet control](2026-12-06-wilson-periodic-seam-inverse-moment-obstruction.md) has frequencies shrinking so much faster than its growing periods that the displayed period guard fails. It therefore still disproves all-shell inference from rapid fixed-time Euclidean closeness. Maxwell and logarithmically soft vacuum measures still contribute on the vacuum right-hand band even when the comparison error tends to zero. The [positive hard Born neutral channel](2026-12-14-null-trace-color-neutral-born.md) likewise prohibits silently deleting both-hot neutral weight at a fixed period. Nothing resolves coherent isotropic separator transmission, rare source normalization, unverified matching to the full trace, null exclusion, or dense-family threshold.

[Independent checks](verify-wilson-euclidean-moving-band-extraction-2026-12-14.mjs) verify 735 exact reciprocal polynomial evaluations, 24 exact spatially contracted thermal/vacuum finite-transfer evaluations (including a degenerate-energy, nonzero-momentum static component), 75 independent moving-window probability checks, 1,188 reflected-envelope samples, 275 alias identities and the negative unsquared reflection control. They verify the algebra and constants, not a separate simulation of Wilson fields or external peer review. The next useful extension is a true fully magnetized isotropic seam estimate in the normalized stress source units or a physical independent bound on the vacuum band, not another refinement of the filter in isolation.
