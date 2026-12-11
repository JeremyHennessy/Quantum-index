# Thick raw temporal alignment remains costly under the actual Wilson law

December 11, 2026 UTC · Track A C/D1 · base 9b245eaa27087474ef80ca5d5d25b838f1cc8f5e.

**Result.** Smooth normal spreading and exact temporal parallel transport do not make a full physical displacement cheap in the isotropic compact four-dimensional Wilson law. For one precise class of thick translations, the temporal action cost is bounded and the spatial magnetic relative-likelihood cost diverges at order \(a^{-2}\), even for the equally weighted two-sign mixture. The same thick profile has bounded cost in both the transverse Maxwell and massive Gaussian comparisons. The statement holds without weighting and with an unchanged supported stress-square weight subject to an explicit entropy budget. It rules out the raw temporal alignment mechanism, not every covariant thick map and not the mass gap.

## 1. Original regulator and declared displacement

Use the unmodified nonaliasing periodic SU(2) Wilson probability \(\mu=e^S dH/Z\), \(S=\beta\sum_p w_p\), \(w_p=\operatorname{Re}Q_p=\tfrac12\operatorname{Tr}Q_p\), on the actual native size sequence divisible by four. Take a fixed physical torus and use the native equal-side pages for the independent bare energy estimate quoted below. Assume \(\beta\to\infty\), \(\beta=O(\log(1/a))\). Let \(0<t<T\) be an interval in the period, not wrapping. Fix an initial untouched plane \(t=0\), and a real smooth nonnegative profile \(f(t)\) with compact support in that open interval, zero for \(t\le \delta>0\), and bounded below on a fixed interval of positive length. Keep the physical period fixed.

Only spatial links in direction \(i\) move. The left rotation argument at starting vertex \((x,t)\) is \(\pm \alpha f(t)n_{x,t}\), with \(\alpha=\alpha_a\to0\) and each \(n_{x,t}\) an imaginary unit quaternion. Initially the axes can be arbitrary measurable functions of the untouched spatial links of the \(t=0\) plane. For a covariant version transport an adjoint axis from a fixed initial-plane plaquette along fixed initial-plane paths. The plaquette imaginary part gives a covariant unit axis on its full-measure noncentral set; a choice there suffices. Recursively put \(n_{x,t+a}=\operatorname{Ad}_{U_0(x,t)^{-1}}n_{x,t}\) along the original straight temporal line. All time links, all perpendicular spatial links, and all of the initial-plane links are unchanged. Thus the two maps \(T_+\) and \(T_-=T_+^{-1}\) preserve product Haar: after holding their defining variables fixed, they are ordinary coordinate left translations. They are almost-everywhere gauge equivariant with the covariant initial choice. No gauge-fixed path measure is ever used.

Allow an unchanged positive weight \(W\), including \(W=|F|^2\) for the original physically normalized signed stress packet F, if \(W\) is measurable outside the closed slab including its transport histories. This ensures it is unchanged both by the displacements and by every temporal-link resampling below. Define \(\nu=W\mu/E_\mu W\) for \(0<E_\mu W<\infty\). The precise weighted condition is \(d_a=D(\nu\Vert\mu)=o(\beta a^{-4})\); no entropy condition is needed beyond \(d_a=0\) when \(W=1\). A polynomial upper bound for \(\|F\|_\infty^2/E_\mu|F|^2\) would suffice. The existing [literal source supremum envelope](2026-12-10-native-thin-magnetic-barrier.md) alone does not prove the required relative lower norm. This argument does not apply to a global mark touching every affected face or a weight depending on the exposed direction lines.

## 2. Temporal cancellation is exact; magnetic mismatch survives

Orient each affected face as
\[
Q=U_i(x)U_j(x+\hat i)U_i(x+\hat j)^{-1}U_j(x)^{-1},\qquad
 B=n_x,\qquad A=\operatorname{Ad}_{U_j(x)}n_{x+\hat j}.
\]
Here \(j\) can denote the normal direction as well. Cyclicity reduces the transformed trace to
\(\operatorname{Re}(e^{\mp\alpha f_+ A}e^{\pm\alpha f B}Q)\), with \(f_+=f(t+a)\) on a temporal face and \(f_+=f(t)\) on a spatial face. The even part of the temporal rotation has real coefficient \(\cos(\alpha[f(t)-f(t+a)])\) and zero imaginary part because \(A=B\) exactly. Thus the total absolute even temporal contribution to \(E_\nu[S-(S\circ T_++S\circ T_-)/2]\) is at most
\[
 C\beta\alpha^2 a^2 a^{-4}=C\beta\alpha^2 a^{-2}.
\]
This holds for **every** field, not after approximating any temporal plaquette.

On a spatial face both amplitudes match, but the axes need not. Quaternion multiplication gives the exact even deficit
\[
 w_p-\tfrac12\sum_{\pm}w_p\circ T_\pm
   =\sin^2(\alpha f(t))
      \big[(1-A\cdot B)\operatorname{Re}Q+(B\times A)\cdot\operatorname{Im}Q\big].
\]
The cross product has no fixed sign (check orientation; this formula uses the written plaquette). Dropping it as if nonnegative would be incorrect. The displayed bracket differs from \(1-A\cdot B\) by at most \(2h_p+\sqrt{2h_p}\), where \(h_p=1-w_p\). We retain this price in the original weighted probability.

For each active spatial face, expose just the straight temporal links along the starting column \(x\) from \(0\) to \(t\), freezing every other link. No two such selected links share a plaquette: the two temporal edges of a temporal plaquette are at the same time and different spatial sites. The conditional compact law is a product of translated central one-link tilts with strengths \(\kappa\le6\beta\). The initial axes, other column's history and this face's spatial connecting links are all fixed. So is W. The norm of the expected adjoint of one translated tilt is the scalar \(I_3(\kappa)/I_1(\kappa)\), since averaged conjugation for a central tilt is scalar and the adjoint character is \(3-4\sin^2\theta\). It is nonnegative by the Bessel series; \(1-I_3/I_1=\frac43 E_\kappa\sin^2\theta\ge c/(1+\kappa)\). For \(\kappa\ge1\) this last inequality follows by integrating the \(\sin^4\theta\) numerator on \([1/(2\sqrt\kappa),1/\sqrt\kappa]\) after factoring off \(e^\kappa\), and bounding the \(\sin^2\theta\) denominator by \(C\kappa^{-3/2}\) using \(1-\cos\theta\gtrsim\theta^2\); the bounded \(\kappa\) range follows by bounded density ratios. Deterministic left and right factors act by orthogonal adjoint matrices. The \(m\ge\delta/a-O(1)\) conditional expectations multiply because the exposed links are independent. It follows uniformly,
\[
 |E_\nu[A\cdot B]|\le e^{-c\delta/[a(1+\beta)]}.
\]
This is a statement about the actual two adjacent temporally transported axes **in the magnetic face**. It does not assert independence across faces or identify a raw axis with a smoothed harmonic coordinate. Its local integration technique is related to the primary [rigorous Wilson perimeter bound](https://www.sciencedirect.com/science/article/pii/0370269382908152) and the existing [joint raw winding estimate](2026-12-11-source-aware-winding-array.md); here the resulting loss is on transverse collective magnetic action, not on a standalone Wilson-loop statistic.

## 3. The full spatial term is paid from below even under the supported weight

Let \(I\) be all spatial faces with one edge direction \(i\) at times \(f\ne0\). It has order \(a^{-4}\) distinct faces, and a fixed positive fraction lies in the interior with \(f\ge f_*>0\). Use the actual [joint bare scaled-energy moment](2026-12-02-native-bare-joint-scaled-energy-exponential-moment.md), \(E_\mu e^{u\beta\sum_I h_p}\le C_u^{|I|}\) for fixed small \(u>0\). Its regulator assumptions hold here. The change-of-measure Jensen inequality gives
\[
 \sum_{p\in I}E_\nu h_p
 \le (d_a+|I|\log C_u)/(u\beta).
\]
This follows by comparing \(\nu\) to the positive exponential tilt of \(\mu\), or by Jensen applied to its characterizing entropy. For \(\sum E_\nu\sqrt{h_p}\) use Cauchy–Schwarz giving \(\sqrt{|I|\sum E_\nu h_p}\). Therefore the **actual accumulated curvature error**, including the signed quaternion commutator in the sum, is \(o(\alpha^2 |I|)\) before the factor \(\beta\), since \(\sin^2(\alpha f)\le C_f\alpha^2\) and \(d_a=o(\beta|I|)\). No uniform small-field cutoff, absolute rare-event replacement, or sign assumption is needed. The main term on the core is \(\ge c_f\alpha^2|I|\) after the preceding uniform alignment estimate. Temporal terms are of lower order. We have consequently proved
\[
 E_\nu[S-\tfrac12(S\circ T_++S\circ T_-)]
 \ \ge\ c\,\beta \alpha^2 a^{-4}
\]
for all sufficiently small \(a\) in the scope above. Constants may depend on the fixed physical geometry and f, not on a. An upper of order \(\beta\alpha^2 a^{-4}\) also follows directly from the quaternion formula and the exact temporal bound. The relative entropy budget is on the unshifted probability only; no assumption on the perturbed curvature is inserted.

## 4. Even symmetrization still cannot give small relative error

Write \(\nu_\pm=T_\pm^*\nu\) and \(\bar\nu=(\nu_++\nu_-)/2\). Invariance of W and product Haar, together with inversion of \(T_\pm\), gives
\[
 \tfrac12\sum_\pm D(\nu_\pm\Vert\nu)
 =E_\nu[S-\tfrac12(S\circ T_++S\circ T_-)] .
\]
This holds also when W has zeros because its support is preserved. With the same finite-regulator measures,
\[
 D(\bar\nu\Vert\nu)
 =\tfrac12\sum_\pm D(\nu_\pm\Vert\nu)
   -\tfrac12\sum_\pm D(\nu_\pm\Vert\bar\nu)
 \ge c\beta\alpha^2 a^{-4}-\log 2 .
\]
Each deficit is at most \(\log2\) since its likelihood against the mixture is at most two. Jensen under \(\bar\nu\) then proves
\[
 \log(1+\chi^2(\bar\nu\Vert\nu))\ge c\beta\alpha^2a^{-4}-\log 2 .
\]
The chi-square convention is \(E_\nu[(d\bar\nu/d\nu-1)^2]\); for \(W=|F|^2\), it is the same squared relative likelihood test weighted by the **literal** stress square divided by its exact norm. No renormalization by a different physical observable is made. These are elementary identities in the [standard Rényi convention](https://arxiv.org/abs/1206.2459), used here to exclude the exact perturbation, not a pointwise expansion. The general early [paired bound](2026-12-11-wilson-even-cut-translation.md) still provides the matching order as an upper on log-relative cost for this displacement (bounded total squared kick \(\lesssim\alpha^2 a^{-4}\)).

For the thermally reduced physical displacement \(\alpha=a/\sqrt\beta\), the temporal cost is \(O(1)\), but for this raw parallel thick transform the lower bound on the log-relative cost grows at least as \(c a^{-2}\) minus \(\log2\). In a transverse abelian Gaussian, direction-i displacement constant on the spatial torus has exactly no magnetic cost: action norm is \(\beta\alpha^2 N_s^3\sum_t(\Delta f)^2=O(1)\), plus \(\beta\alpha^2 N_s^3 a^2m^2\sum_t f^2=O(1)\) for the massive control at the same mesh. Quotient the massless constant, or subtract the time-mean from its displacement, which does not change the derivative cost. For either Gaussian the even chi-square is \(\cosh(Q)-1\) at action norm Q. Thus the mismatch is genuinely tied to using **raw nonabelian temporal transport** in the Wilson law; it is not a statement about a spectral gap or its absence.

This constitutes a second distinct failed extension of the global displacement mechanism: a single thin-cut kick fails even in the free comparisons, while its natural covariant thick raw-transport extension fails specifically on the magnetic term under the actual compact law. Do not infer any unchanged squared/exterior stress covariance from this lower bound on a change-of-measure cost. A dynamically coherent *smoothed* alignment could evade the exact decorrelation argument, but would need a new measure-preserving construction and justified source support. Pivot to native signed spectral control rather than tuning the thickness or raw axis convention. The physical inverse-5/2 moment, dense state coverage, and common positive threshold remain unresolved; no priority or external referee claim.

[Reproducible checks](verify-wilson-thick-raw-transport.mjs): 3,600 explicit spatial quaternion identities, 3,600 exact temporal-cancellation identities, 949,824 finite lattice incidence checks, 160 weighted two-sign entropy checks, 13 compact adjoint-moment quadratures and eight exact mesh-scaling Gaussian controls. These are internal fixtures, not lattice observations of the physical continuum or a separate referee.
