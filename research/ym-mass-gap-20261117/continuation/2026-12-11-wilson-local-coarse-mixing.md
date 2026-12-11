# Local coarse-time relative mixing in the actual Wilson law, uniformly in spatial volume

December 11, 2026 UTC · Track A C/D1 · base c792dbfb1cde0168d80691e1ae0a7751e7f121a6 · research only.

**Result.** On genuine finite periodic four-dimensional SU(2) Wilson regulators at fixed spatial spacing, with temporal coefficient κ/a and spatial coefficients aγ_p, one can remove the **spatial-volume** factor from the [time-refined mixed-cut result](2026-12-11-wilson-time-refined-mixed-cut.md) in a restricted but interacting regime: max(γ_p)κ sufficiently small. The exact coarse-time link law, **including the unfixed periodic temporal holonomies**, has a small summable interaction norm. Its fixed-support conditional densities and signed covariances decay exponentially in time and in coarse spatial distance, with constants uniform in time refinement and spatial volume. No global magnetic bound, Gaussian replacement or positive mass assumption is used. The proof also identifies precisely why this particular uniform absolute-activity construction does not reach isotropic logarithmic coupling.

## 1. Exact coarse law on the original period

Take spatial lengths at least five so that nearest-neighbor cells do not alias. Put β_t=κ/a≥1, b_p=aγ_p with 0≤γ_p≤γ, and keep the original integer time period N. All space/time plaquette interactions are the Wilson fundamental trace w∈[−1,1]. Temporal axial gauge along a forest (cut only the last time link at each spatial vertex) leaves one independent Haar group integration g_v per vertex at the closing seam. This follows by applying consecutive left/right Haar multiplications along each open temporal line; the only overall volume factors are normalized gauge integrals. Twisted closing endpoint on link e is g_(tail e) X_(0,e) g_(head e)^−1, up to the harmless inverse convention consistently used on that line. Thus no temporal holonomy is set to 1 or held fixed in the resulting law. This is the classical gauge/transfer change of variables; compare [Lüscher](https://bib-pubdb1.desy.de/record/396349) and [Creutz on gauge fixing and the transfer matrix](https://doi.org/10.1103/PhysRevD.15.1128).

Let m=ceil(τ/a) and pick any exact coarse partition of the original ring with block lengths m_j in [m,2m], with at least two blocks. Only observables on chosen coarse slices are asserted below. The unweighted temporal factor within a block is precisely the product over spatial links of the true Wilson chain of m_j steps. At fixed coarse endpoints (and closing g where needed), the conditional interior **kinetic** bridges of distinct links are independent. This statement is only about the reference inside one block before reattaching the actual magnetic interaction. The unnormalized endpoint factors are the exact k_(β_t)^{*m_j}; restore every magnetic plaquette on its original slice, allocating each coarse-boundary plaquette exactly once. The true original coarse law is thus the product of kinetic endpoint factors, original boundary weights, and exact conditional magnetic factors Z_j defined below, plus integration over every g_v once.

The fundamental Wilson convolution ratios satisfy r_l≤r_1^l and 1−r_1≈1/β_t from the [Bessel ratio and Haar cap bounds](2026-12-11-wilson-time-refined-mixed-cut.md). Consequently the one-link endpoint density is between 1−ε and 1+ε uniformly for all these block lengths if τ/κ is at least a fixed sufficiently large constant depending on the desired small ε. **No inverse volume factor is demanded of ε:** the logarithm of that density is an interaction of just two coarse link variables, or at the seam two link variables plus the two vertex holonomies. Each variable meets a bounded number of these local terms.

## 2. Exact magnetic bridge logarithm, charged locally

In a block combine the original magnetic weights at all unmarked interior times for a fixed spatial plaquette p into 1+f_p:
\[
 f_p(X)=\exp\{a\gamma_p\sum_{t\ {\rm strictly\ interior}} w_p(X_t)\}-1,\qquad
 \|f_p\|_\infty\le \delta:=e^{2\gamma(\tau+a)}-1.
\]
The function uses only the four complete link bridges around p. Let the incidence graph on spatial plaquettes join two plaquettes if they share an edge, with maximum degree Δ≤12, and let D=max(2,Δ+1). Expanding the product in
\[
 Z_j=E_{\text{independent kinetic bridges}}\prod_p(1+f_p)
\]
is an exact identity. Write each selected subset as its connected incidence components. For a connected polymer U its activity is \(\zeta_U=E[\prod_{p\in U}f_p]\) and \(|\zeta_U|\le\delta^{|U|}\). Two components with no common link have independent kinetic bridges **conditional on the full endpoint values**, including g at the seam. Thus Z_j is exactly the hard-core polymer partition function, with polymers incompatible when they touch or are adjacent in that graph. The activity is a function only of the endpoint links in U and of the incident seam vertices if this is the closing block. Neither the exterior endpoint fields nor the g variables have been restricted.

A fixed face belongs to at most D^(2(s−1)) connected s-face sets (encode a spanning-tree depth-first walk). Choose δ so that \(D^2\delta e^3<1/2\) and
\[
 R_\delta=\delta e^3/(1-D^2\delta e^3),\qquad
 (\Delta+1)R_\delta\le 1 .
\]
Then for each polymer U the sum of adjacent polymer activities weighted by \(e^{3|W|}\) is at most |U|. Apply the [Kotecký–Preiss cluster theorem, (1)–(4)](https://www.math.ucla.edu/~biskup/290k.1.24w/PDFs/Kotecky-Preiss.pdf#page=2) with a(W)=|W| and d(W)=2|W|. The sum of absolute cluster monomials that touch a specified plaquette p, multiplied by \(e^{2s}\) where s is the total size with multiplicity, is at most R_δ. To see the pin explicitly insert a dummy incompatible exactly with polymers containing p; its activity is zero and its a-cost is \(R_\delta\). It changes no partition or coefficient among actual polymers. Apply the bound to the positive majorant of each **absolute Mayer coefficient times the product of allowed δ powers**, so the resulting statement is a sum of termwise sup norms, not the potentially false exchange of a sum with its maximum. For signed activities the real cluster logarithm agrees with the actual positive Z_j by continuity from zero magnetic weight. This pays arbitrary coherent compact configurations without asserting that their microscopic deviations are all small.

Each cluster potential has support X in the two coarse time slices and incident seam-holonomy sites. Its support has size ≤16s. Assign a spatial coordinate to each link by its tail vertex, and to g by its vertex; give both \((0,e)\) and any g the closure time index 0. In the sum of shortest graph distance on the spatial torus and shortest distance on the coarse time ring, \(\operatorname{diam}X\le8s\) by connected face incidence, including the seam. One variable lies in clusters touching only a uniformly bounded set of faces at the pinning step: ≤4 per adjacent block for a link, or ≤6·4 for a seam vertex. These bounds are local and do not grow with either spacetime period, physical volume or number of interacting links. Therefore for the exact combined potential family Φ_X (separate terms with same X are allowed), with fixed α=1/16,
\[
 S_\alpha:=\sup_i\sum_{X\ni i}|X| e^{\alpha\operatorname{diam}X}\|\Phi_X\|_\infty
       \le C[\epsilon+a\gamma+R_\delta].
\]
The factor |X| exp(αdiam X) is at most a universal constant times e^(2s). Original coarse-slice magnetic terms and temporal endpoint terms have fixed bounded support and multiplicity. Pick ε small first, fix τ/κ large enough, then require γκ sufficiently small and a≤min(κ,τ). This makes \(S_\alpha\) as small as needed. In contrast to a full-product lower bound, there is no \(M\)-dependent lower statement about the entire transition density.

## 3. Actual relative mixing without dropping the exterior means

Let μ be that exact coarse periodic law including the g variables, and ν_i Haar at a single variable. The one-site conditional density ρ_i(v|x) relative to ν_i is between e^(−2S_α) and e^(2S_α). For changes at j alone, interpolating the two conditional exponents shows
\[
 \sup_v|\rho_i(v|x)-\rho_i(v|x')|
   \le C_{ij}:=4e^{2S_\alpha}\sum_{X\ni i,j}\|\Phi_X\|_\infty \quad (j\ne i),
\]
and the same bound holds for total variation. The derivative of a normalized density is its density times its centered exponent change; each interaction changes by at most twice its norm, proving the advertised constant. Define C_ii=0. In the coarse metric \(\sup_i\sum_j e^{\alpha d(i,j)}C_{ij}\le q<1\) by the previous paragraph. The [Dobrushin single-site comparison](https://web.math.princeton.edu/~rvan/dobrushin130819.pdf#page=8) can be used after fixing any common set D and comparing any two values of a disjoint pinned set B. Explicitly, a random-scan maximal coupling of the unfixed sites (started at the two correct conditional marginals) gives a limiting disagreement bound on their marginals by \((I-C_{UU})^{-1}C_{UB}{\bf1}\), U the unfixed sites. One can use a limsup after iterations of the affine inequality, so existence of a limiting coupled process is not needed. The already-fixed D contributes zero. Apply this bound to the conditional density ρ_i(v|x), whose coordinate oscillations are at most C_ij, with the pinned direct contributions included. Integrating over the two ambient conditional laws gives, for i∉B∪D,
\[
 \sup_v|\rho_i(v\mid D,b)-\rho_i(v\mid D,b')|
 \le \sum_{n\ge1}(C^n{\bf1}_B)_i
 \le \frac{q}{1-q} e^{-\alpha d(i,B)}.
\]
The second inequality follows by multiplying matrices along paths and using the triangle inequality in the distance exponent. No cardinality of B or disconnected trace factor is used. The density lower bound survives taking conditional mixtures, so the same estimate for a conditional **log density difference** holds with factor e^(2S_α). Compare to ρ_i(v|D) by integrating b' in the exact μ(B|D) distribution. All conditional exteriors, and specifically the closing holonomies, are retained in this argument; this is not a contraction of fluctuations at one fixed exterior used as a substitute for ambient decorrelation.

Order the variables in any fixed finite set A disjoint from B and reveal them one at a time, putting those already seen into D. The exact density chain rule gives
\[
 e^{-C|A|e^{-\alpha d(A,B)}}\ \le\
 \frac{d\mu_{A,B}}{d(\mu_A\otimes\mu_B)}\ \le\
 e^{C|A|e^{-\alpha d(A,B)}}.
\]
This is relative to the original marginals, not product Haar, not a volume-wide error, and holds even for rare support configurations. For F and G signed L² functions of A and B, use the true centered functions under μ and apply Cauchy–Schwarz under the product of their **own** marginals:
\[
 |\operatorname{Cov}_{\mu}(F,G)|
 \le \big(e^{C|A|e^{-\alpha d(A,B)}}-1\big)
           \sqrt{\operatorname{Var}_{\mu}F\,\operatorname{Var}_{\mu}G}.
\]
Choose gauge-invariant spatial-site sources to read this as an exact assertion about the original Wilson law; it is not a claim about an auxiliary stochastic dynamics. F may occupy a bounded number of coarse links such as one actual spatial plaquette; B may represent an entire distant programmed cut. On the coarse time ring a physical separation L along the shorter arc implies at least L/[2(τ+a)] coarse steps; if the observables are both on selected coarse slices this yields exponential physical-time decay uniform in arbitrary time refinement and spatial volume at fixed spatial spacing. The seam holonomies are part of the same periodic comparison; the possible path through the closure is included in the shortest-distance metric. The formula is homogeneous in source normalization without claiming that the actual coincident stress variance is cutoff bounded.

## 4. Sharp scope of this linear absolute-activity route

For the one-link independent-bridge entrance, \(\|k_\beta^{*m}-1\|_\infty\ge r_1^m\) by testing the normalized fundamental character. Therefore demanding a uniformly small kinetic ε in this construction requires \(m\gtrsim\beta_t\) for large β_t. At the same time even a **single** true plaquette exponential has interior path values arbitrarily close to both exp(±(m−1)β_s). Indeed all four link bridges have positive density on all interior configurations for any fixed legal endpoints, and all interior plaquette traces can stay near either sign, independently of their prescribed endpoints. No exterior-independent positive constant multiplying that exponential can make its deviation from one uniformly smaller than tanh((m−1)β_s); minimax is obtained by centering the two extreme exponentials symmetrically around one. Thus the particular small-uniform-activity proof intrinsically requires β_s β_t small, and no clever **constant** recentering extends it to the isotropic logarithmic trajectory. This obstructs the method, not the actual Wilson measure's possible source-specific cancellations or mass gap.

A massive finite-spacing comparator can satisfy local mixing without having global rank-one overlap on increasing volumes, consistent with the removal of the spatial-volume cost here. Transverse Maxwell as momentum tends to zero does not have this scale-independent conditional interaction norm, and finite-volume Maxwell time decay does not certify any spectral threshold. Log-soft spectra, hidden physical states, surviving neutral channels, coherent curvature, rare-event relative amplification, sign cancellations and perimeter attenuation remain controls against extrapolation. This calculation does not cut off the coherent part in its stated small-local-activity regime; it charges the exact whole local interaction. Its failure at isotropic logarithmic coupling leaves the actual normalized scalar stress, spatial continuum, inverse-5/2 moment, and common dense-family threshold open. No originality or external-review claim for the classical polymer/conditional-comparison tools.

Verification: [exact fixture](verify-wilson-local-coarse-mixing.mjs) checks 348 seam sums, 696 overlapping-polymer identities, 4,032 direct conditional-density and covariance identities on finite Markov comparators, and 172 minimax activity checks. These support the analytic proof and are not SU(2) simulations.
