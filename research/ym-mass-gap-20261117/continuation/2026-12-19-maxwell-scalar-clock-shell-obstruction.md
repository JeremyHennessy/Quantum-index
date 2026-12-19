# Shell-adaptive clock subtraction cannot erase the calibrated Maxwell scalar

December 19 UTC · Track A C/D1 · original-step free control plus a literal compact Wilson source distinction. The [preceding full signed clock calculation](2026-12-19-maxwell-complete-signed-clock.md) found an inverse-fifth budget for a clock direction even in a gapless model. The present stronger falsification allows an **arbitrary different clock coefficient on each physical annulus**, including one that diverges as the annulus moves to zero. This still cannot erase the physical quadratic scalar's leading shell.

## The two genuinely different original marks

Use the same real transverse nonzero Maxwell oscillators, \(B=w^2q^2/2,\ A=p^2/2\), and introduce a common action multiplier \(Z>0\):
\[
T(Z,h)=e^{-hZB/2}e^{-hA/Z}e^{-hZB/2}.
\]
The common action change \(-Z\partial_Z\) inserts spatial **plus** temporal Euclidean actions (up to scalar normalization); the clock variation \(-h\partial_h\) inserts spatial **minus** temporal actions. In both, center the magnetic mark on the middle slice, not on the outer half weights. Write \(S,C\) for the resulting two-step marks divided by \(h\) and with off-diagonal transition entries divided by \(\lambda_i\lambda_j\), using \(Z=1\) below. Their sum is exactly twice the corresponding middle-slice magnetic mark after the two temporal terms cancel. The same unsplit cancellation holds for the actual Wilson original-step signed records: add the symmetric centered isotropic coupling direction \(-\beta_s\partial_s-\beta_t\partial_t\) to \(-\beta_s\partial_s+\beta_t\partial_t\) and the normalized temporal marks cancel, leaving \(2\beta_s W\) at the middle slice. This exact Wilson bookkeeping does not say how either residual behaves at small Bohr differences, or establish the renormalized stress coefficient.

For Maxwell, the kernel at general \(Z\) has Mehler width \(Z w\sqrt{1+(hw)^2/4}\), with unchanged \(r=\exp[-2\operatorname{asinh}(hw/2)]\). Consequently \(Z\partial_Z\log\alpha=1\), whereas \(h\partial_h\log\alpha=x^2/(4+x^2)\), \(x=hw\). The full normalized off-diagonal entries (every \(n\to n+2\)) are
\[
 C_{n+2,n}=-\tfrac12 x^2 B_{n+2,n},\qquad
 S_{n+2,n}=(2+\tfrac12 x^2)B_{n+2,n}.
\]
The first formula is the preceding clock identity; their sum follows from the original action placement. Independently, the normalized direct Gaussian bridge for the scalar gives, before division by \(h\),
\[
 \frac{\sqrt2 v}{r^2}\Big[\frac{(1-r)^2(1+r^2)}{4h}+\frac{hw^2r^2}{2}\Big]
 =\frac{\sqrt2(1-r^2)}{4r},
 \quad v=\frac{hr}{1-r^2},
\]
on the \(0\to2\) line. The two kinetic squares have the opposite sign from the clock while the center magnetic square is unchanged. The kinetic prefactor contributes a scalar and drops out of the Hermite projection. Other off-diagonal lines vanish; the displayed line for higher occupations is multiplied by \(\sqrt{(n+1)(n+2)/2}\). One may also differentiate the eigenbasis using the [Mehler expansion](https://dlmf.nist.gov/18.18.E28), with the original double-commutator placement correction intact. These are two separate checks of the plus sign and the physical scalar coefficient.

## A lower bound even for an annulus-dependent and unbounded coefficient

After the spatial thermodynamic limit at fixed spatial spacing and original time step, let \(\mu_{B}\) be the positive magnetic pair measure at rest. Choose any of its vacuum, finite-period positive-commutator, or finite-period forward conventions; keep the same one for both marks. All common oscillator occupations enter the factors already summed in the preceding note. On \(I_\eta=[\eta,2\eta]\), in physical frequency \(\Omega=4h^{-1}\operatorname{asinh}(hw/2)\), consider \(S+c_\eta C\) with arbitrary real \(c_\eta\), fixed across that annulus. Its shell weight is exactly
\[
 \int_{I_\eta} \Big(2+\tfrac12(1-c_\eta)h^2w^2\Big)^2\,d\mu_B.
\]
Both same-pair source terms have been combined **before** squaring. Let \(y=w^2\) and let \(P_\eta=\mu_B|_{I_\eta}/\mu_B(I_\eta)\). Minimizing the scalar quadratic in its unrestricted real coefficient gives
\[
 \inf_{c_\eta}\frac{\mu_{S+c_\eta C}(I_\eta)}{4\mu_B(I_\eta)}
 =1-\frac{(E_{P_\eta}y)^2}{E_{P_\eta}y^2}
 =\frac{\operatorname{Var}_{P_\eta}(y)}{E_{P_\eta}y^2}.
\]
The result charges the best possible destructive interference, not an upper bound on the separate marks. The variance fraction is bounded below uniformly in sufficiently small \(\eta\) and every period \(Nh,\ N\ge4\). Indeed \(\Omega\) is comparable and smoothly proportional to \(w\) in this region, the two separated subannuli \([1,5/4]\eta\) and \([7/4,2]\eta\) each have a uniformly nonzero fraction of the magnetic measure, and their squared \(w\) values are separated by \(c\eta^2\). To check the subannulus assertion, the spatial momentum Jacobian in \(w\) is comparable to \(w^2\), \(B_{20}^2\asymp w^2\), and the occupation multipliers \(1,\ \coth(Nh\Omega/4),\ (1-e^{-Nh\Omega/2})^{-2}\) each vary by only a bounded ratio across the annulus, uniformly in \(N\). Then \(\operatorname{Var}(y)=E[(y-y')^2]/2\) for independent \(y,y'\) pays the separated subannuli, while \(E y^2\le C\eta^4\). This does not interchange the finite box, cooling or spacing limits.

The exact limiting fractions relative to \(4\mu_B\) are:
- Vacuum (or \(Nh\,\eta\to\infty\)): \(50404/776209\), about 6.49%.
- Fixed finite period in the positive-commutator measure: \(33/425\), about 7.76%.
- Fixed finite period in the forward measure: \(292/3175\), about 9.20%.

For these limits, change to \(t=\Omega/\eta\in[1,2]\). The normalized magnetic density tends to a multiple of \(t^j\), with \(j=4,3,2\) in the three stated cases from the explicit occupation multipliers. Also \(w^2/\eta^2\to t^2/4\) uniformly. Substituting \(M_j=(2^{j+1}-1)/(j+1)\) gives \(1-M_{j+2}^2/(M_jM_{j+4})\) and the listed values. The vacuum result by itself already forbids a summable inverse-fifth for this scalar under this subtraction. The finite-period lower powers are stronger obstructions, not statements about the Wilson thermal-to-vacuum comparison.

## Scope and decision

The best possible single clock coefficient on each shell generally diverges like \((h\eta)^{-2}\), yet it cannot produce an extra power or a summable logarithmic improvement in the correctly calibrated free scalar. A pointwise-in-frequency quotient can cancel it, but that is a different spectral source, not the original scalar, and no local Wilson subtraction is thereby justified. Likewise adding an exactly stationary operator does not change the tested positive lines. A proof that successfully suppresses the genuinely normalized interacting scalar in this sense must exploit interacting dynamics or a rigorously established change of physical overlap; simply refitting the clock even independently on every scale will not do. This scope complements the prior [local even quadratic null-space argument](2026-12-18-maxwell-quadratic-null-space.md), which did not give the sharp original-step, two-direction, all-thermal best-fit floor with unbounded shell-dependent coefficients. There is no claimed absolute Wilson estimate, source-matching theorem, spectral gap or scientific priority.

[Exact verification](verify-maxwell-scalar-clock-shell-obstruction-2026-12-19.mjs): 31,181 rational identities cross-check the independent bridge and transfer coefficients and the shell least-squares minima. This is internal analytic verification, not sample-based inference about Wilson.
