# An ordinary heat on a virtual split link is not the original Wilson transfer

December 11, 2026 UTC · Track B theorem-level comparison, with a Track A control on replacing the neutral clock · base aa03606d2b47a8e87aea63e1dbd571a8786c288b. Additive to frozen Theorem 2. No claim of priority.

**Result.** Kinematic point splitting really does turn any one proper-subset color into an ordinary link representation. That known equivalence does **not** transfer a standard dynamical link truncation theorem to actual Wilson deletion. We prove a quantitative distinction in the original interacting, isotropic SU(2) law: supplying that virtual link with an extra isotropic Wilson kinetic weight changes even the exact original-period partition by order one. Doing so at separated stars has an exponential cost. The same modification decreases the unnormalized transfer form on the whole original low band. If this extra heat acts at every time step, approaching the original partition requires weakening it much more than in a one-step comparison. The kinematic map is classical; the quantitative obstruction is a consequence of the manuscript's actual compact Wilson rare-color estimate, not a proof of originality or a gap.

## 1. Kinematic equivalence and the exact dynamical difference

At an original vertex x orient all incident carriers outward. Split x into A carrying a nonempty proper subset S and B carrying its complement. Add w oriented B to A. Pull back original link coordinates as \(U_e=w u_e\) for \(e\in S\), and \(U_e=u_e\) for \(e\notin S\), with unchanged other links. Since \(w\mapsto g_B w g_A^{-1}\), \(u_e\mapsto g_A u_e g_y^{-1}\) on S, these are the original gauge actions at the retained B. Product probability Haar and gauge fixing \(g_A=w,\ g_B=1\) show this defines an onto isometry of invariant Hilbert spaces. Incoming original links are first inverted, preserving Haar and exchange of the central endpoint action. At stars separated as in the frozen theorem the maps may be performed together.

An original plaquette maps to its **pulled-back path**, inserting w or its inverse exactly where the path traverses the split. There are no additional spatial plaquettes. The true magnetic multiplication is therefore unitarily unchanged. The exterior link kinetic factors are central convolutions on the original link coordinates and commute with the appropriate translations by w. Conversely, a left increment of w rotates all of S diagonally in the original variables. Thus the irreps on w are exactly the proper-subset colors, including multiplicities and complement equivalence on physical singlets. But the *transported* original kinetic operator has only the factors for the original links. The virtual temporal kernel is identity, not a new normalized Wilson heat (and not an independent Haar convolution).

This is the kinematic graph-coarsening principle of [Burbano and Bauer, §§III.3, C.2 and C.3.1, Eqs. (18), (293)–(297)](https://arxiv.org/html/2409.13812v2); it also agrees with the internal line in [Zache, González-Cuadra and Zoller, Fig. 1(a–d), Eq. (6)](https://arxiv.org/html/2304.02527v2#S2). Those authors translate inherited operators or change fusion data as stated. We do not attribute to them the error of adding an untransported term to the equivalent theory.

Now **deliberately** add a normalized Wilson convolution at coupling \(b_*\ge1\) on that virtual link, keeping its trivial-irrep eigenvalue one. Its pullback \(H_i\) is the diagonal proper-color convolution at star i, with multipliers
\[
 r_j(b_*)=\frac{I_{j+1}(b_*)}{I_1(b_*)},\qquad r_0=1,\qquad 0<r_{j+1}<r_j .
\]
The \(H_i\) commute at spatially separated stars and commute with the original link kinetic operator and full gauge projector; they need not commute with the original magnetic action or midpoint transfer. Put \(H=\prod H_i\). In the notation of frozen Theorem 2, \(R=C^{1/2}\Pi M,\ T=R^*R,\ A=RR^*/\Lambda,\ \Lambda=\|T\|\). The step with the extra virtual heat is exactly \(T_H=R^* H R\) under the point-split identification. In the site form \(0\le T_H\le T\); no corresponding Löwner comparison \(H^{1/2} A H^{1/2}\le A\) on the midpoint has been assumed. Compare both using the original partition and the same original \(\Lambda\), not separately retuned scalars.

## 2. Uniform interacting partition and complete-band obstruction

Use any compatible isotropic native lattice and original period N from the frozen theorem, including its hypothesis \(\log(2+\beta)/N\le B_0\). For sufficiently large \(\beta\) choose \(J+1=j_0=\lfloor\gamma\sqrt{\beta}\rfloor\) with sufficiently small fixed \(\gamma>0\) as there. Put \(P_i=1_{\{\text{partial highest weight}\le J\}}\); at the allowed separate stars these projections commute. Choose c so \(\epsilon=4e^{-2c}<1\). For every nonempty subfamily \(S_0\) the original periodic trace state satisfies
\[
 \mathbb E_N\prod_{i\in S_0}P_i
   =\frac{\|(\prod_{i\in S_0}P_i)A^{N/2}\|_2^2}{Z_N}
   \le4e^{-2c|S_0|}\le\epsilon^{|S_0|},\qquad
 Z_N=\operatorname{Tr}A^N,\quad
 \mathbb E_N B=Z_N^{-1}\operatorname{Tr}(B A^N).
\]
There is no independence assumption. The Bessel adjacent-ratio upper bound in Appendix A gives
\[
 r_j(b_*)\le e^{-j(j+2)/(2(b_*+j+1/2))},\qquad
 \kappa_*=\frac{j_0(j_0+2)}{2(b_*+j_0+1/2)}.
\]
Indeed take the product of the adjacent bounds \((1+(\nu+1/2)/b_*)^{-1}\), and use \(\log(1+x)\ge x/(1+x)\); strict decrease also follows from the strictly subunit adjacent integral. The high partial labels j≥\(j_0\) therefore have \(r_j\le e^{-\kappa_*}\). For every integer k≥1,
\[
 H_i^k \le e^{-k\kappa_*}I+(1-e^{-k\kappa_*})P_i,\qquad
 \mathbb E_N H^k\le [\epsilon+(1-\epsilon)e^{-k\kappa_*}]^m=:\rho_k^m .
\]
The second inequality is the expansion of commuting positive factors using precisely the joint bounds on *all subfamilies*, not only the event in which all marked colors are small.

For **one augmented step**, polar intertwining and trace cyclicity give the exact formula
\[
 \frac{\operatorname{Tr}(T_H T^{N-1})}{\operatorname{Tr} T^N}
   =\mathbb E_N H\le \rho_1^m .
\]
For **all N steps augmented**, \(T_H/\Lambda\) has the nonzero spectrum of \(H^{1/2} A H^{1/2}\), and [Araki's trace-power inequality](https://doi.org/10.1007/BF01045887) gives
\[
 \frac{\operatorname{Tr}(T_H^N)}{\operatorname{Tr}T^N}
 \le\mathbb E_N H^N\le \rho_N^m .
\]
For an arbitrary prescribed temporal schedule of allowed separate-star families, use ordinary Schatten Hölder at exponent N on every actual step and this same-period bound for each step family. For uniform auxiliary coupling this yields \(\rho_N^{\sum_t m_t/N}\), where unaltered steps count zero; no overlap hypothesis between different time slices is used in this inequality. The actual integrals are nonnegative because the Wilson kernels including the added normalized heat are nonnegative. For a single step use the sharper direct formula above when it improves the bound. These are original-denominator partition estimates, not unsigned majorants of arbitrarily signed sources.

There is also a direct **original low-band form** test, with no periodic trace premise on that part. Fix u≥0, select c sufficiently large that \(\epsilon_u=e^{-2c}(1+e^{u/2})^2<1\), and choose the corresponding \(\gamma\). On \(\operatorname{Ran}\Pi_u(A)\) every nonempty subfamily has quadratic expectation at most \(\epsilon_u^{|S_0|}\), by the full spectral inequality in frozen Theorem 2. The same positive expansion bounds \(\langle w,H w\rangle/\|w\|^2\le[\epsilon_u+(1-\epsilon_u)e^{-\kappa_*}]^m\) for every nonzero such w. Intertwining maps \(v\) in the original site band of \(T/\Lambda\) into \(w=Rv\) in that midpoint band. Therefore
\[
 \frac{\langle v,T_H v\rangle}{\langle v,T v\rangle}
 \le [\epsilon_u+(1-\epsilon_u)e^{-\kappa_*}]^m
\]
for **all** original low-band vectors. There is no assertion that an eigenvalue of a separately vacuum-normalized modified transfer gives the same excitation, that it shifts by this amount after rescaling, or that this bounds the physical gap.

If \(b_*/\beta\) stays bounded, \(\kappa_*\) is bounded below by a fixed positive constant determined by \(\gamma\) and that bound; the error is order one at even one site and can be exponentially extensive in the number of marked stars. Unlike the frozen low-color **deletion**, an ordinary additional heat attenuates the **complement**, which the original state largely occupies. More sharply, along any such compatible refining sequence with m≥1, convergence of the one-step partition ratio to one requires \(m\kappa_*\to0\); convergence if the extra step acts throughout the period requires \(mN\kappa_*\to0\). This follows from \(\rho_k^m\le\exp[-m(1-\epsilon)(1-e^{-k\kappa_*})]\). Equivalently, the necessary coupling scales are \(b_* /(m\beta)\to\infty\) and \(b_* /(mN\beta)\to\infty\), respectively. These conditions are **not stated as sufficient**: they do not upper-bound large partial colors, correlations with a native normalized source, or relative errors of signed traces. At each single fixed regulator and period, \(H_i\to I\) strongly as \(b_*\to\infty\); trace-class continuity of the guarded factors then recovers the original partition. That pointwise limit has no uniform rate here.

## 3. Theorem-level prior-art decision

| Primary comparison | What transfers | Quantitative distinction |
|---|---|---|
| [Burbano–Bauer, C.2/C.3.1](https://arxiv.org/html/2409.13812v2), Eqs. (293)–(297); [Zache et al., Fig. 1 and F-moves](https://arxiv.org/html/2304.02527v2#S2) | Gauge-equivariant split and an internal representation label are established. Ordinary recoupling is not a contribution. | The **inherited** operator must be used after graph equivalence. The above exact lower cost concerns adding a normalized virtual Wilson heat to the actual inherited isotropic SU(2) clock, not their equivalence claim or a deformation of fusion categories. |
| [Draper–Gupta, §§3.2–3.3, (42)–(54)](https://arxiv.org/html/2610.23681v1#S3.SS3) | Adapted-basis projector kernels and single-seam expectations are already available. A basis adapted to the split can read its full distribution; do not claim it is unmeasurable. | Neither that readout nor identifying a link representation proves the joint original-midpoint rare estimates, complete physical-band bounds or guarded signed same-period deletions. The added heat changes the action even for a single properly normalized seam. |
| [Liang–Qian, Theorem 1, (8)–(9)](https://arxiv.org/html/2611.14188v3#S2) | Whole-window high-electric-link Hamiltonian truncation is a substantive precedent, including coherent superpositions without a spectral gap at the window boundary. | Their compact U(1) result keeps small individual link fields; the virtual SU(2) link identifies a **recoupled** index, and keeping small values is the opposite of the frozen deletion. Replacing the native dynamics by ordinary kinetic treatment of the auxiliary link has the order-one quantitative obstruction above. |

**Classification:** Kinematic/internal-edge equivalence established. The dynamical comparison is a precise consequence of earlier candidate Theorem 2 and standard trace inequalities, not a new independent manuscript centerpiece. It strengthens the quantitative distinction against the checked truncation precedents, but does not settle overall priority or change readiness B. Track A: no argument for decay of surviving neutral modes or the normalized stress follows from adding internal heat, point splitting or pressure loss. Neither this attenuation nor the separate previous moment bound controls the full interacting original signed source; the mass gap remains open.

**Verification:** [Reproducible fixture](verify-point-split-auxiliary-wilson-heat.mjs) checked 65,536 exact quaternion orientation/control identities, 1,661 correlated joint-event controls, 400 exact one-step traces, 400 whole-period trace-power checks and 400 mixed-step schedules on noncommuting matrices, 900 numerical Bessel bounds and 36 scale comparisons. These are independent arithmetic checks of the ingredients, not a replacement for the analytic proof of the full interacting estimate or a separate referee.
