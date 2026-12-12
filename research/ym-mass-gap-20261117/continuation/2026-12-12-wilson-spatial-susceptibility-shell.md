# An actual Wilson spatial susceptibility pays a full transfer-gap moment after a signed tilt average

2026-12-12 UTC · Track A C and D1 scope test · exact base 5909f1709741bfd4f81d3cbb851f713bd4dc7c63 · research only.

**Result.** A signed profile of genuine Wilson action marks, repeated across a chosen spatial direction, obeys a quantitative coupling-integrated decay bound for its **complete** two-plane covariance in the actual four-dimensional compact Wilson law. The covariance is wholly in the retained exterior means when two cuts separate the interiors. In microscopic thermal units the bound is \(C/(r+1)\), uniformly in the transverse volume and original period along the declared native pages. The same paid susceptibility controls a first inverse moment of the original **spatial transfer's Bohr difference**, capped only by the original period, with all common high-energy states included. A strictly positive transfer with a uniform vacuum gap and exponentially many exact hot doublets shows why this cannot be made pointwise at the unperturbed coupling from positivity, thermometry and a vacuum gap alone. This is an actual interacting bound after a declared coupling integral, not a bound for the renormalized stress at the original coupling.

## 1. Native signed action profile, original torus and units

Use the full periodic nonaliasing four-dimensional compact SU(2) bare Wilson law \(\mu_0\) at common \(\beta\ge1\), probability Haar, and the geometrical and size assumptions of the [joint native plaquette moment](2026-12-02-native-bare-joint-scaled-energy-exponential-moment.md), including its actual period guard. Do not extend that lemma to other volumes without proof. Choose one of the spatial axes as the transfer direction, of lattice period \(N\), and within its transverse three-dimensional site slice choose a nonempty finite profile \(\Gamma\) of **distinct** faces lying entirely in that slice. This may include faces with the original Euclidean time direction as one of their two tangents. Let \(c_p\) be real, possibly signed, \(|c_p|\le1\), and \(M=\sum_{\Gamma}|c_p|>0\). Repeat the literal profile in every one of the \(N\) slices, but do not change any face straddling two slices. Let \(h_p=1-\tfrac12\operatorname{ReTr}U_p\) and
\[
 V_j=\sum_{p\in\Gamma_j}c_p h_p,\qquad S=\sum_{j=0}^{N-1}V_j,\qquad
 d\mu_u=e^{-uS-\Phi(u)}d\mu_0,\quad
 \Phi(u)=\log E_0e^{-uS}.
\]
The repetition is in the chosen normal coordinate only; the other directions need not be invariant under this perturbation. This is the actual Wilson action with the displayed face coefficients \(\beta+uc_p\), not a conditional Gaussian, unrelated ensemble, or fixed number of plaquettes replacing the source. All windows below retain the original page, period, and cylindrical gauge space. The coupling coordinate for the reported bound is \(v=u/\beta\). The complete signed probe at that coupling is
\[
 B_j(v)=\frac{\beta}{\sqrt M}\big(V_j-E_{\beta v}V_j\big).
\]
This is explicit **bare thermal** normalization. It is not a substitute for the calibrated physically normalized stress. The probes are gauge invariant and neutral under global electric-center twists, but not assumed free of local center-fiber fluctuations.

For any interval \(I\subset[-\eta/2,\eta/2]\), for fixed absolute \(\eta\in(0,1/8)\), write \(\overline C(r)=\int_I E_{\beta v}[B_0(v)B_r(v)]\,dv\). Then, with constants from the original joint moment,
\[
 0\le\overline C(r)\le \frac{C_\eta}{r+1},\quad 0\le r\le N/2,\qquad
 \sum_{r=0}^{N-1}\overline C(r)\le C_\eta.                     \tag{1}
\]
These are integrals in v, not per-unit averages on an interval shrinking to zero. For \(2\le r\le N-2\), put one complete seam slice in each arc between the marked slices. Conditioning on the two seam configurations splits the actual interiors: no face spans both, and links normal to the seams belong to their corresponding arc. Thus the covariance in (1) is exactly the covariance of both actual conditional means, **not** the mixed conditional covariance. This identification needs that the marked slices lie strictly in opposite interiors and does not apply to r=0 or r=1.

## 2. Signed thermometry pays the whole spatial susceptibility

The original moment with weights in \([0,\eta]\) gives
\[
 \log E_0\exp\!\left(\eta\beta\sum_{j,p\in\Gamma_j}|c_p|h_p\right)
            \le C_\eta NM .
\]
For example the weight bound follows by taking independent auxiliary Bernoulli indicators with means \(|c_p|\), using Jensen over those indicators and then the deterministic-set bound; it assumes no independence of Wilson links. Applying Jensen to the marked action first moments gives \(E_0|S|\le C_\eta NM/\beta\). Consequently \(|\Phi(u)|\le C_\eta NM\) for \(|u|\le\eta\beta\), by \(e^{-uS}\le e^{\eta\beta\sum|c_p|h_p}\) for the upper and Jensen for the lower. Convexity and these two-sided secants give \(|\Phi'(u)|\le C_\eta NM/\beta\) on \(|u|\le\eta\beta/2\), without a pointwise upper on \(\Phi''\). The finite compact integrals are differentiable and
\[
 \Phi''(u)=\operatorname{Var}_{\mu_u}(S),\qquad
 \int_{\beta I}\Phi''(u)\,du\le C_\eta NM/\beta.
\]
This part is the signed weighted extension of the susceptibility input in [magnetic thermometry](2026-12-12-wilson-integrated-magnetic-thermometry.md). The step added to the project here is to spend it on **all separated spatial covariances with one sign**, rather than on separated Hölder costs without spatial decay.

The profile is identical on each normal slice. On the physical space transverse to that normal, the genuine transfer \(T_u=M_u K M_u\) has its original temporal-in-that-coordinate positive Wilson convolution and Gauss average; \(M_u\) is now the modified but bounded positive spatial-in-that-coordinate half weight. This is [Lüscher's positive transfer construction](https://bib-pubdb1.desy.de/record/396349/files/7611148.pdf#page=7) with a different positive multiplication. In particular one has not invoked a hypothetical positive local kernel for the continuous quotient. The literal real \(B_j\) inserts its complete multiplication at a site slice. Translation in the normal direction gives for all \(u=\beta v\)
\[
 \sum_{r=0}^{N-1} C_v(r)
 =\frac{\beta^2}{MN}\Phi''(u),\qquad
 C_v(r)=\frac{\mathrm{Tr}(T_u^{N-r} B T_u^{r} B)}{\mathrm{Tr}\,T_u^N},\quad B=B_0(v).
\]
This is a true trace on the gauge-invariant Hilbert space. The compact positive transfer has finite \(N\)-period trace, B is bounded at each regulator, and both endpoints use the same original normalization. The equalities can be checked in finite transfer eigenprojections then passed by ideal Hölder, or by the positive spectral sums below. The susceptibility includes the contact at r=0 as a nonnegative expense, not as evidence of a separated bound. Integrating \(du=\beta\,dv\) proves the sum part of (1).

## 3. Positive transfer turns the paid sum into a low-frequency test

Let \(E_i=-\log\lambda_i\) in lattice units of the chosen normal axis, where \(\lambda_i>0\) is the eigenvalue of \(T_u\). A common energy shift cancels. Define the original symmetrized measure \(\gamma_v\) on \([0,\infty)\) by assigning weight \(\lambda_i^N|B_{ij}|^2/\mathrm{Tr}\,T_u^N\) at \(\omega=|E_i-E_j|\) for **each ordered pair**. Equal-energy blocks are retained and neither individual energy is bounded. If \(\bar\gamma=\int_I\gamma_v\,dv\), then
\[
 C_v(r)=\int g_N(r,\omega)\,d\gamma_v,\qquad
 g_N(r,\omega)=\frac{e^{-r\omega}+e^{-(N-r)\omega}}{1+e^{-N\omega}}.
\]
This follows by pairing the ordered i,j and j,i terms; g is one at zero, so no zero-Bohr terms disappear. The periodic positive transfer representation is standard; compare the finite periodic form in [Mutzel and Tilloy, *Certified spectral functions from lattice Monte Carlo data*](https://arxiv.org/abs/2606.09791). Each kernel is positive and nonincreasing for \(0\le r\le N/2\), proving the separation bound by summing the previous \(r+1\) terms. Likewise the exact full-period weight is
\[
 \sum_{r=0}^{N-1}g_N(r,\omega)=
   \tanh(N\omega/2)\coth(\omega/2)\quad(\omega>0),\qquad
 \sum_{r=0}^{N-1}g_N(r,0)=N.
\]
For \(0\le\omega\le1\) this is bounded below by \(c/(\omega+1/N)\). Therefore the quantitative original-period result is
\[
 \boxed{\quad \int_{[0,1]}\frac{d\bar\gamma(\omega)}{\omega+1/N}\le C_\eta,\qquad
       \bar\gamma([0,\delta])\le C_\eta(\delta+1/N),\ 0\le\delta\le1.\quad}
\]
In particular, for a fixed interval I, the same susceptibility controls all these normalized covariance and shell bounds simultaneously outside a set of v's of length at most \(C_\eta/K\), upon allowing their shared right-side constant to be \(K\) times an absolute constant. This is just Markov applied to one nonnegative susceptibility, not a regularity estimate at any specified v. It gives a first inverse moment on every subsequential infinite-period weak limit of the coupling-integrated measure, via bounded continuous lower approximants away from the upper endpoint. It is **neither** an inverse-\(5/2\) stress moment **nor** a Hamiltonian threshold. At fixed physical separation \(x=ar>0\), (1) bounds the integrated covariance in the **displayed thermal units** by \(O(a/x)\). Applying any divergent physical source multiplier requires accounting for both its powers and the selected \(M\); it is not licensed by this estimate.

## 4. Pointwise obstruction with a uniform vacuum gap, not merely a finite-volume closing gap

The following exact strictly positive transfer control obeys the same integrated thermodynamic bound, with a uniform vacuum gap but a nonvanishing, **nonstatic** ultra-low line at the center of the tilt interval. It tests an inference, not the Wilson measure.

For each \(N\ge8\), take one vacuum and \(D=2^N\) pairs of hot states. Before a small positive correction, use transfer \(1\) on the vacuum and \(2^{-1} \left(\begin{smallmatrix}1&\epsilon\\\epsilon&1\end{smallmatrix}\right)\) independently on each pair, with \(\epsilon=(N+1)^{-2}\). Add the all-ones matrix times \(N^{-4}/(2D+1)\). All entries are now strictly positive, and the operator norm of the correction is \(N^{-4}\). Set the bounded real multiplication \(F\) equal to zero at the vacuum and \(+1,-1\) in each pair. The sign-swap symmetry gives \(E_0F=0\) on the **original** period. The tilt \(e^{-uF/2}T e^{-uF/2}\) is actual positive reflection transfer; \(|S|\le N\) on the cyclic path and hence \(\int\Phi''(u)du\le2N\) on any bounded interval. This is the sole input of the normalized susceptibility argument with \(M=\beta=1\).

There are \(D-1\) exact hot pairs remaining in the flavor-sum-zero space: the rank-one correction annihilates both the odd vector and the even flavor combination, and F exchanges them. Their positive eigenvalues are \(\lambda_\pm=(1\pm\epsilon)/2\); their nonzero frequency \(\omega_N=\log((1+\epsilon)/(1-\epsilon))\) is less than \(4/N^2\). The vacuum is uniformly separated: the largest eigenvalue is at least one and every other eigenvalue is at most \((1+\epsilon)/2+N^{-4}\). The period trace is bounded by \((1+N^{-4})^N+2D((1+\epsilon)/2+N^{-4})^N<5\). By convexity, \((D-1)(\lambda_+^N+\lambda_-^N)\ge2(1-2^{-N})\). Thus these paired transitions alone have original measure bounded below by a positive constant, even **after removing every exactly static block**, and the covariance at \(r=\lfloor N/2\rfloor\) stays bounded below. Taking a vacuum gap, positivity, or just the integrated budget as a pointwise rate therefore fails. The deliberately extensive hot degeneracy is not a claim about local Wilson dynamics.

Massless Maxwell with a sufficiently integrable local derivative covariance and gapless densities such as \(c\omega^\alpha\) (\(\alpha>0\)), or \(c/\log^2(e/\omega)\) near zero, can all meet a first inverse-moment bound without a mass gap. Spatial transfer is not the original physical time transfer along the v-dependent deformations; rotating the undeformed regulator does not identify their physically normalized stress. This estimate has not paid coherent curvature, exceptional paths under the physically signed normalization, magnetic sign cancellation, or hidden low states. It does show that the retained exterior can be paid **for the declared signed probe once integrated over its conjugate coupling**, and isolates a concrete next requirement: a genuine Wilson-specific quantitative control of concentration of this susceptibility around v=0, or a separate source-weighted physical spectral mechanism. Do not repeat coupling averages alone as a substitute. The original inverse-\(5/2\) moment and common threshold remain open.

[Verification fixture](verify-wilson-spatial-susceptibility-shell.mjs): 102 exact path-susceptibility identities; 204 exact positivity/monotonicity checks; 306 independent finite spectral checks; 54 finite-period kernel checks; and seven uniform-vacuum-gap hot-doublet controls. These support the analytical proof; they are not a simulation of the four-dimensional continuum or external review.
