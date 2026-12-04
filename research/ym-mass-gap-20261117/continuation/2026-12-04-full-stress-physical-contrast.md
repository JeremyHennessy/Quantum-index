# Physical inverse-seven estimate for zero-mean stress contrasts

December 4, 2026 UTC · Track A / C–D1 · reviewed base `634a1ceae3930aad70997cdaf447bfb8b7fdce1d`. This extends the [full conserved-stress Ward budget](2026-12-04-full-stress-ward-inverse-three-budget.md) at **fixed physical smearing and positive delay** under that report's reconstructed continuum stress hypotheses. It controls spatial differences without assuming a mass gap and separates exactly what is still unpaid for the complete undifferenced trace. No lattice-to-continuum passage, stronger interacting Ward identity, or finite-period estimate is assumed.

## 1. The compensated physical observable has a paid inverse-seven tail

Use the same continuum massive positive rest measures \(\rho_0,\rho_2\), conserved symmetric stress tensor, possible null coefficient \(\rho_{\rm null}\ge0\), spectral convention \(d^3k/(2E)\), \(E=\sqrt{s+|k|^2}\), and fixed Euclidean coefficient norm of a real contraction \(O_c=c_{ab}T^{ab}\). The Ward bound is \(\int_{(0,1]}s^{-2}(\rho_0+\rho_2)(ds)<\infty\) and \(\rho_{\rm null}<\infty\). Let \(f\) be a Schwartz spatial profile with \(\hat f(0)=0\), and \(M_f=\|\nabla\hat f\|_\infty\). For \(0<\epsilon\le1\) the positive trace or stress spectral measure after smearing satisfies
\[
 \int_{0<E\le\epsilon} E^{-7}\nu_{c,f}(dE)
 \le C\|c\|_F^2 M_f^2\,\epsilon
 \left[\int_{(0,\epsilon^2]} s^{-2}(\rho_0+\rho_2)(ds)+\rho_{\rm null}\right].
\]
Indeed the massive contracted shell numerator is at most \(4\|c\|_F^2 E^4/s^2\), by the physical transported frame bound. The shell factor \(1/(2E)\) and \(|\hat f(\mathbf k)|^2\le M_f^2|\mathbf k|^2\) leave a radial integral bounded by
\[
 \int_0^\epsilon \frac{r^4}{(s+r^2)^2}\,dr\le\epsilon .
\]
Moreover \(s>\epsilon^2\) is excluded by the energy window. The null numerator is at most \(4\|c\|_F^2 E^4\rho_{\rm null}\); \(E=r\) gives the same radial bound. Vacuum or phase atoms at the spacetime origin are excluded. Above \(E=1\), any fixed positive delay \(e^{-\tau E}\), \(\tau>0\), pays UV by the same temperedness/annulus bound as in the prior report: on \(E\ge1\), \(E^{-7}\le E^{-3}\). This is a genuine summable tail estimate for a modified continuum observable, not control of the original monopole.

For a difference of two translates of the same smooth profile, at physical displacement \(R=|\mathbf R|>0\), the Fourier multiplier obeys \(|e^{i\mathbf k\cdot\mathbf R}-1|\le\min(2,Rr)\). With \(M=\|\hat f\|_\infty\), the massive or null radial factor is now at most \(M^2\int_0^\epsilon \min(4,R^2r^2)/r^2\,dr\le C M^2\min(R^2\epsilon,R)\), by splitting at \(1/R\). The bound works for any fixed physical displacement, but does not justify sending it to infinity to recover the unsubtracted observable.

## 2. Positive scalar monopole is precisely the unpaid part

For the physical scalar trace, omit the null shell (it has zero trace); write its invariant measure as \(\sigma=3\rho_0\). No boost tensor occurs in its scalar shell numerator. For a Schwartz profile define \(F(r)\) as the spherical average of \(|\hat f(r\theta)|^2\). Its deviation from \(F(0)=|\hat f(0)|^2\) is \(O(r^2)\): the linear Taylor term cancels under the antipodal average, including for complex profiles. Increasing the constant extends that error bound to all \(r\). Do not assume such quadratic cancellation before angular integration for arbitrary complex profiles.

At positive delay, and treating \(0<s\le1\) as the infrared invariant shell range, the integral is the sum of
\[
 \frac{\pi^2}{16}|\hat f(0)|^2\int_{(0,1]}s^{-5/2}\sigma(ds)
\]
and a **finite** remainder (extended-value equality interpreted by first cutting off \(s>0\) and passing to the limit). To see this, replace \(F(r)\) by \(F(0)\) in that range. The absolute error costs at most a constant times \( \int_{(0,1]}s^{-3/2}\sigma(ds)\), by \(\int r^4/(s+r^2)^4\,dr=O(s^{-3/2})\). For the constant term, replace \(e^{-\tau E}\) by 1; \(1-e^{-\tau E}\le\tau E\) and integration of \(E^{-7}\) against \(d^3k/2\) then cost \(C\tau\int_{(0,1]}s^{-2}\sigma(ds)\). The remaining constant spatial integral is \(\int_{\mathbb R^3}d^3k/[2(s+|\mathbf k|^2)^4]=(\pi^2/16)s^{-5/2}\), before any Fourier normalization factors. The \(s>1\) contribution stays in the finite positive-delay remainder.

More directly, for two profiles of the same \(|\hat f(0)|\), their angularly averaged trace response can be subtracted **before** the low-energy integration, even if both unsubtracted integrals diverge. The signed difference has integrable absolute angular-density error, and its inverse-seven weight from \(0<E\le\epsilon\) is at most \(C_{f,g}\epsilon\int_{(0,\epsilon^2]}s^{-2}\sigma(ds)\). This follows from the same \(O(r^2)\) radial error and \(s^{-3/2}\le\epsilon s^{-2}\) on that window. It is an actual stability bound for changing the shape at fixed monopole, not a subtraction of two infinite integrals.

## 3. Research decision

The Ward budget buys physical inverse-seven control for zero-mean contrasts and relative shape changes, even for gapless comparators. What it does **not** buy is the unsuppressed monopole at nonzero \(\hat f(0)\). This explains exactly why a spatial differencing or profile-replacement mechanism can appear successful at fixed physical resolution and still miss D1. The previously constructed translation-generating gapless mixture with finite inverse-second and divergent inverse-five-halves remains a control. No identification of the compact Wilson spatial mark with the conserved tensor, original-period moving-frequency estimate, exterior-mean suppression, or complete physically normalized trace bound follows. Next target the undifferenced neutral contribution directly rather than carry compensation to further scales.

The independent internal referee verified the massive and null powers, angular parity, the monopole coefficient, and the delay/UV separation. [The exact fixture](verify-full-stress-physical-contrast.mjs) checks radial domination, angular cancellation and the rational shell prefactor. This is neither external peer review nor proof of a physical gap.
