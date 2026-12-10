# A positive energy-density bound for the trace moment, without subtracting spin two

December 10, 2026 UTC · Track A D1 · base 6c41824ceba3ee0af3d056aa622b51cc16fef4ee.

**Result.** The inverse-5/2 **trace** objective has a new one-sided route: at the fixed positive-energy annulus, a bound on the **positive native energy-density autocorrelation** pays two powers of squared mass in the trace estimate. The required annular energy-density tube budget is then \(\delta^{-1/2}\), not \(\delta^{-5/2}\) for pure trace or \(\delta^{-3/2}\) for the signed mixed readout. No spin-two subtraction is needed for an **upper bound**. A positive sliding frequency kernel converts a concrete time-average estimate into this budget, while killing exact null energy-density weight. Both gates retain all original-period thermal occupations. We prove the transfer of a bound, not the uniform interacting bound needed as its input.

## 1. Use the native positive endpoint and retain spin two

Use \(X=P(v_0)\), the existing normalized, self-adjoint, time-reflection-even energy-density insertion [identified in the actual compact reconstruction](2026-12-10-native-mixed-annular-wrap.md#1-identify-the-two-complete-physical-marks-before-filtering), with unchanged smearing, actual h-step clock \(ah=1\), and true original-period partition. The current assessed separation/reconstruction assumptions remain required. On the continuum conserved, Lorentz-covariant stress two-point law, let \(s=\omega^2-q^2>0\), \(q=|\mathbf p|\), and use the same rest measures \(\rho_0,\rho_2\) as the [spin-separation comparison](2026-12-10-annular-stress-spin-separation.md). Here \(\sigma=3\rho_0\). The usual transverse tensor \(B_{\mu\nu}=-\eta_{\mu\nu}+p_\mu p_\nu/s\) has \(B_{00}=q^2/s\). The 00,00 coefficients of the spin-zero and spin-two projectors in four dimensions are \(B_{00}^2/3\) and \(2B_{00}^2/3\), respectively. This follows by inserting 00,00 into the standard normalized projectors; see [Karateev, §3.1 and Eq. (3.49)](https://link.springer.com/content/pdf/10.1007/JHEP02%282022%29186.pdf#page=22). Thus in the common positive on-shell convention
\[
 dW_{\Theta\Theta}=3\rho_0(ds),\qquad
 dW_{00,00}=\frac{q^4}{3s^2}\big(\rho_0(ds)+2\rho_2(ds)\big).
\]
Since \(\rho_2\ge0\), for \(q\ge q_0>0\) and \(s\le\delta\), the trace measure is dominated by \(9\delta^2/q_0^4\) times the energy-density measure on that shell. Fixed common Fourier–Laplace smearing, anchor factor and on-shell volume are harmless by [joint annular recovery](2026-12-10-native-joint-momentum-cone.md): choose the fixed annulus and \(s_0\) near the origin where the nonnegative fixed packet has a positive lower envelope, and integrate an even nonnegative momentum bump \(\chi\) positive on a narrower annulus. This proves, for \(I_\delta=[\delta/2,\delta]\subset(0,s_0]\),
\[
 \sigma(I_\delta)\le C\delta^2\,\mu_{XX}^{\infty}\{\chi,\ \omega^2-q^2\in I_\delta\}.
\]
Here the right is the \(\chi\)-weighted joint spectral mass in the assessed ordered limit, not the measure of a changed thermal ensemble. At fixed \(\delta\), a slightly higher smooth energy cutoff \(\psi(\omega)\) equal to one on the positive annulus/tube preserves the same comparison. The trace bound follows if the positive energy-density masses are \(O(\delta^{1/2+\varepsilon})\), or if their \(\delta^{-1/2}\)-weighted sum is finite. **We do not estimate a scalar spectrum by identifying it with the energy density.** The spin-two ambiguity in the earlier report stays valid, as do the \(s^2\) and \(s\) optimality results for probes required to be exactly spin-two-free. Instead permit spin two to increase a quantity we seek to upper-bound. Nor is the displayed Lorentz projector identity asserted at finite lattice or finite temperature. The projection is used only after the ordered reconstruction.

## 2. A positive modulation kernel, not a signed thermal subtraction

On the fixed annulus and compact positive energy support \(\psi\), let \(\lambda_{a,M}\) be the pushforward of the actual nonnegative forward \(XX\) measure \(\chi(p)\psi(\omega)\mu_{XX}^{a,M}\) to \(v=\omega-|\mathbf p|\). The two cutoff functions are nonnegative, fixed, and may be taken as squares of smooth cutoffs. At finite period there may be \(v<0\), and no restriction has been made on the two absolute transfer energies. Write \(\lambda\) for its ordered limit. For \(T>0\) put
\[
 G(T)=\int K(Tv)\,d\lambda(v),\qquad
 K(x)=(1-\cos x)\left(\frac{\sin(x/2)}{x/2}\right)^2,\quad K(0)=0.
\]
All kernel values are nonnegative. For \(T=c/\delta\) with a small fixed \(c>0\), the entire desired timelike shell contracts onto a compact subinterval of \((0,1]\) in \(Tv\): use \(v=s/(\omega+q)\), with \(q_0\le q\le q_1\). Hence \(K(Tv)\) dominates a fixed positive multiple of its indicator there. At exactly \(v=0\) this kernel cancels a null energy-density atom, regardless of its size. This is different from the exact \(\omega=0\) diagonal cancellation: it occurs at \(\omega=q>0\). It does not decide whether unobserved null physical states exist. Finite spacelike thermal lines add nonnegative weight to the upper-bound measurement; do not assume they are already suppressed. In particular,
\[
 \sigma(I_\delta)\le C\delta^2 G(c/\delta).
\]
There is no subtraction of diffuse residuals or use of a sign-indefinite original-period mixed polarization.

For clarity about what time estimate would be sufficient, let \(H(t)=\int e^{itv}\,d\lambda(v)\) be the annular real-time correlation demodulated by the known spatial frequency \(|p|\) **before** momentum averaging. The compact triangular representation is exact:
\[
 K(x)=\int_{-2}^2 L(u)e^{iux}\,du,\quad
 L(u)=(1-|u|)_+-\tfrac12(1-|u-1|)_+-\tfrac12(1-|u+1|)_+ .
\]
It follows by integrating the ordinary triangular kernel (the continuous Fejér identity; compare [NIST DLMF §1.15](https://dlmf.nist.gov/1.15)) and multiplying by \(1-\cos x\). Given any constant \(H_0\), exact zero mean of \(L\) gives
\[
 0\le G(T)\le \frac{C}{T}\int_{-2T}^{2T}|H(t)-H_0|\,dt .
\]
Consequently the following sufficient condition uses **one real-time full-energy-density estimate** rather than multiple signed stress backgrounds:
\[
 \int_{\mathbb R} \frac{|H(t)-H_0|}{\sqrt{1+|t|}}\,dt<\infty
 \ \Longrightarrow\ \int_{(0,s_0]} s^{-5/2}\sigma(ds)<\infty .
\]
Indeed sum \(T_j^{1/2}G(T_j)\) at \(T_j=c2^j\); the tail \(\sum_{j:2T_j\ge |t|}T_j^{-1/2}\lesssim(1+|t|)^{-1/2}\). In particular any uniform \(|t|^{-1/2-\epsilon}\) dephased bound after subtraction of the exact \(v=0\) atom would suffice. This is a specific use of a positive time-average window, not an assumption that such real-time decay has already been reconstructed uniformly from Euclidean data. At fixed period and volume the exact spectrum can be atomic and no general real-time decay is implied.

## 3. A guarded actual Euclidean implementation for each fixed window

If real-time decay is not directly available, the positive time-average **spectral** multiplier is still an admissible fixed-window target of the existing [same-period Euclidean clock](2026-12-10-native-mixed-annular-wrap.md). For each fixed \(T\), write \(K(x)=a(x)^2\) with the smooth real \(a(x)=2\sqrt2\sin^2(x/2)/x\) (zero at zero). Approximate \(\sqrt{\psi(\omega)}\,a(T(\omega-q))\) in \(r=e^{-\omega}\) by a polynomial \(Q_p(r)=(1-r)P_p(r)\). Divide the exact amplitude by \(1-r\) before approximation; this is continuous and zero near \(r=1\) since \(\psi\) is supported away from \(\omega=0\), and zero near \(r=0\) as well. On a fixed compact momentum set, uniform polynomial approximation in \(r\) with continuous, even \(p\)-coefficients follows, for example, from Bernstein polynomials of the continuous quotient. The spatial \(\chi\) test and fixed-coefficient approximations can be handled as in the qualified joint recovery. Each original measured diagonal pair then receives the nonnegative multiplier
\[
 Q_p(r)^2+r^{M-2}Q_p(1/r)^2
\]
on the true \(XX\) Gibbs measure, by taking the original separated-time linear combination specified by \(Q_p^2\). Its exact \(Q_p(1)=0\) kills all equal-energy weights even at nonzero momentum. Both forward and reverse terms are nonnegative, using the original blank guard. With \(k=\deg Q_p\) uniformly in the fixed test, reciprocity gives a reverse bound \(C_Q\sup_r r^{M-2-2k}(1-r)^2=O_Q(M^{-2})\). The forward approximation error is controlled by its fixed uniform error times the same separated positive \(C_1^{XX}(0)\) anchor. Working at each fixed dyadic scale first, choose that error summably after weighting; there is **no** assertion of a stable moving-scale or fixed-period reconstruction. This construction uses the existing positive polynomial trick, not an originality claim for it. It shows that the new sufficient upper bound can be posed on the literal clock without discarding a single absolute-energy sector or assuming a finite-period vacuum cone.

## 4. Controls and scientific boundary

The new criterion is not logically obtained from the previous Ward budget. Indeed take an admissible positive scalar tensor two-point control with
\[
 \nu_0(ds)=s^{-2}\rho_0(ds)
 = {\bf1}_{(0,s_0)}\,s^{-1/2}[\log(e/s)]^{-\kappa}\,ds,\qquad \nu_2=0.
\]
The Ward integral \(\int\nu_0\) is finite for every fixed \(\kappa\), but the target and the proposed energy-density dyadic budget both fail for \(\kappa\le1\) and both pass for \(\kappa>1\). In the latter case the spectrum can still be gapless. These are conserved positive two-point controls, not claimed translation-generating interacting stress theories. More generally \(K(x)\le C\min(x^2,x^{-2})\) makes \(\sum_j T_j^{1/2}K(T_jv)\lesssim|v|^{-1/2}\) for nonzero \(v\); take a scale with \(T_j|v|\in[1/2,1]\) to get the matching small-\(|v|\) reverse bound for the total energy-density diagnostic. The log-soft control therefore tests the actual filter, not only the hard shell. Pure soft spin two can also make the sufficient \(XX\) condition fail with a gapped scalar trace; the earlier energy-density nonidentifiability control is preserved. Neither Maxwell, hidden state, coherent plateau, nor gapped finite-temperature scattering is ruled out by this inequality alone. A bound must come from the actual interacting source, and a scalar inverse moment is not a common spectral threshold on a dense state family.

The [internal verification fixture](verify-native-positive-energy-density-shell.mjs) reconstructs the rest-spin projectors by direct boosts in 150 nonnegative spectral mixtures, independently compares 17 compact time integrals, and checks the fixed shell core and dyadic weight in 560 cases. No separate referee or native decay estimate is claimed. The next decisive test is source-specific control of the demodulated \(XX\) average, or the same nonnegative energy-density window directly, on the complete interacting Wilson law. Do not return to optimizing fixed-regulator plateau controls or merely changing probe polarizations.
