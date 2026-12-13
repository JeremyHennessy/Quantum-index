# Paper I audit: sharp short-window instability of the normalized bounded Wilson insertion

December 13, 2026 UTC · additive internal scope/priority audit, with an original-law adverse test · exact base 01f45be68a25e080a1d1081c218bbd8c6622c6e4. No frozen text change, worldwide priority, external referee or continuum claim.

**Result.** The exact [connected proof's local quantum bridge score](../2026-12-13-wilson-connected-rest-band.md#2-bounded-link-operators-have-exact-local-wilson-bridge-scores) is not uniformly integrable to any power \(r>1\) over arbitrarily short time blocks merely from an operator-norm bound. The optimal \(r\)-moment scale for single-link contractions in the actual compact thermal path is
\[
             s^{\,r+1/2}\exp\!\left(\frac{(r-1)\pi^2}{4s}\right),
 \qquad s=\ell/\kappa\downarrow0,
\]
up to the stated volume-independent interaction/period constants. A gauge-invariant center flip attains it, and its positive parity projector has the same obstruction. This is a limit of the bounded-score method, not a falsification of the prior long-block theorem or a claim that the specific stress score has the same tail.

## 1. The actual conditional law, not a chosen rare exterior

Use the ordered time-refined SU(2) cubic Wilson torus, unit quaternion metric, and \(H=K+gV\), \(K=(2\kappa)^{-1}\sum_e C_e\) as in the connected proof. Keep the true Gauss-integrated Gibbs period \(B\). For uniform constants assume \(B/\kappa\) is bounded below by a fixed positive number and \(gB\) is bounded above; the torus side and the rest of the paths are unrestricted. It suffices to hold \(B,\kappa,g\) fixed as \(\ell\downarrow0\). No Dobrushin assumption on the **short** blocks is used or proved.

Take a single link and an insertion in the middle of a window of duration \(2\ell\) that does not cross the gauge seam. Hold fixed all other links' full paths and all site gauge variables, but do **not** fix the two endpoints \(x,y\) of this link in the short window. The conditional endpoint density with respect to independent Haar is proportional to the product of its true short kernel \(K_{\rm in}(x,y)\) and true complement kernel \(K_{\rm out}(y,g_{\rm seam}\cdot x)\). The complement is allowed to pass the seam, with the actual left/right rotation; with that rotation held fixed it can be incorporated by an isometric coordinate change on the corresponding free pieces. The potential along this single link has pointwise magnitude at most the sum of its incident plaquette weights, at most \(4g\) after the common scalar. Thus
\[
 e^{-8g\ell} k_s(x^{-1}y)\ \le K_{\rm in}(x,y)\le\
 e^{8g\ell} k_s(x^{-1}y).
\]
Here \(k_s=e^{s\Delta_{\mathrm{SU}(2)}}\) denotes its heat kernel with respect to probability Haar, \(s=(2\ell)/(2\kappa)\). The free complement heat kernel at positive normalized time \((B-2\ell)/(2\kappa)\) is uniformly above zero and below a constant, independently of its possibly twisted endpoints, and the bounded incident potential multiplies those constants by \(e^{\pm4gB}\). The same comparison holds for the original endpoint normalization. Consequently the conditional law of \(z=x^{-1}y\) is bounded above and below by fixed positive constants times \(k_s(z)\,dz\). These constants depend on the indicated period and action bounds, not volume, exterior or small \(s\). Integrating the actual exterior and seam therefore preserves this comparison. It would be incorrect to assume that the interacting \(z\)-law is exactly free; no such equality is used.

For a bounded local contraction \(A\), the numerator and denominator of the exact score \(F_A\) are the two half-block kernels glued with \(A\), and the corresponding unmarked kernel. Thus the same endpoint Cauchy bound as in the connected proof yields
\[
 |F_A|\le e^{16g\ell}\,\frac{k_s(1)}{k_s(z)}.
\]
The factor accounts for two half-kernel weights and the full unmarked denominator. Let \(J_e\) be central multiplication on the single link in the pullback representation, \(J_e f(x)=f(-x)\). It commutes with all local gauge actions and is a norm-one involution. Inserting it yields the integral over two positive half-kernels with the two middle arguments differing by \(-1\). The free composition gives \(k_s(-z)\); with the exterior potential retained, the exact score is nonnegative and satisfies
\[
 e^{-16g\ell}\frac{k_s(-z)}{k_s(z)}
 \ \le F_{J_e}\le\
 e^{16g\ell}\frac{k_s(-z)}{k_s(z)} .
 \tag{1}
\]
Since \(F_1=1\), the positive projector \((1+J_e)/2\) has score \((1+F_{J_e})/2\). Its original expectation is a genuine normalized thermal projector weight and at most one, while its \(r\)-moments can diverge. It is a center projector, not asserted to be one of the finite proper-subset color windows.

## 2. Exact free reference constant and sharp interacting scale

Write \(\theta=\operatorname{dist}(1,z)\in[0,\pi]\), so \(\operatorname{dist}(1,-z)=\pi-\theta\), and Haar radial density is \((2/\pi)\sin^2\theta\). Define the two free *comparison integrals*
\[
 I_r(s)=\int k_s(-z)^r k_s(z)^{1-r}\,dz,\qquad
 U_r(s)=k_s(1)^r\int k_s(z)^{1-r}\,dz .
\]
They bound the actual problem as in §1, but are not claimed to be the full free periodic Gauss law. Let \(C=\sqrt\pi/4\), \(L(v)=2\pi\sinh(\pi v/2)/v\) with \(L(0)=\pi^2\). For every fixed \(r>1\),
\[
 I_r(s)\sim U_r(s)\sim
 C_r\,s^{r+1/2}e^{(r-1)\pi^2/(4s)}, \qquad
 C_r=\frac{2C}{\pi}\int_0^\infty v^2 L(v)^{1-r}\,dv .
 \tag{2}
\]
For \(r=2\), the constant is exactly \(C_2=1/(2\pi^{3/2})\).

Derive the constant in the probability-Haar normalization from the standard SU(2) character expansion ([Fegan, Prop. 2.1 and Eq. (2.6)](https://projecteuclid.org/journals/journal-of-differential-geometry/volume-18/issue-4/The-fundamental-solution-of-the-heat-equation-on-a-compact/10.4310/jdg/1214438176.pdf#page=3), with time rescaled to Casimir \(n(n+2)\)). One Poisson summation and one angular derivative give
\[
 k_s(\theta)=\frac{C e^s}{s^{3/2}\sin\theta}
 \sum_{a\in\mathbb Z}(\theta-2\pi a)
                  e^{-(\theta-2\pi a)^2/(4s)}.
\]
At \(\theta=\pi-sv\), the two nearest image terms are essential: dropping either loses the cut-locus coefficient. Their sum is \(e^{-\pi^2/(4s)-sv^2/4}[2\pi\sinh(\pi v/2)-2sv\cosh(\pi v/2)]\). Thus \(k_s(\pi-sv)\sim C s^{-5/2}e^{-\pi^2/(4s)}L(v)\), and \(k_s(sv)\sim k_s(0)\sim C s^{-3/2}\), for fixed \(v\) (at zero use the continuous limits). Substitute \(\theta=\pi-sv\), so Haar measure contributes \((2/\pi)s^3 v^2\,dv\) at leading order. To justify passage under the integral use the reviewed [Nowak–Sjögren–Szarek, Thm. 1](https://arxiv.org/pdf/1802.09385#page=1) for the full cut locus: on \(S^3\), \(k_s(\theta)\asymp s^{-3/2}(s+\pi-\theta)^{-1}e^{-\theta^2/(4s)}\). After division by the proposed scale, the integrands are bounded by a constant times \(v^2(1+v)^{r-1}e^{-(r-1)\pi v/4}\) on \(0\le sv\le\pi\), using \(2\pi sv-s^2v^2\ge\pi sv\). This envelope is integrable for fixed \(r>1\); the same argument applies to both reference integrals. For \(r=2\), expand \(1/\sinh(\pi v/2)\) into its positive odd-exponential series and use \(\sum_{n\ge1,\ n\ {\rm odd}} n^{-4}=\pi^4/96\). No remainder estimate from merely pointwise heat convergence was used.

Combining (1), the actual endpoint comparison and (2) proves the claimed matching **upper for every contraction and lower for a single actual projection** on the original torus. The exact constant in (2) is only for the two stated comparison integrals; no universal prefactor is claimed for the interacting law. At exact antipodal ends the pointwise witness has free ratio \(k_s(0)/k_s(\pi)\sim (s/\pi^2)e^{\pi^2/(4s)}\), so the mechanism is sharp pointwise as well. Dividing by normalized Haar does not hide the width \(O(s)\) that gives the polynomial in (2). The actual mean of the positive projected score is at most one, so centering cannot produce bounded \(L^r\) moments. This extends the earlier rare-error control to the exact nonmultiplication insertion used in the connected proof, without changing the time or ensemble.

There is also a literal failure of uniform \(L^1\) integrability for this nonnegative family. For any fixed \(0<\delta<\pi/2\) let \(E_\delta=\{\theta\ge\pi-\delta\}\). Its unmarked probability tends to zero exponentially as \(s\downarrow0\), uniformly under the conditional law just proved. But \(\mathbb E[F_{J_e}{\bf1}_{E_\delta}]\) stays bounded below by a positive constant: use (1) and the endpoint law to cancel \(k_s(z)\), leaving the mass of \(k_s(-z)\) in the same region, which tends to one. The positive parity projector inherits half that lower bound. Hence deleting an exponentially rare endpoint set can remove an order-one part of this exact score's expectation. A mere rarity bound cannot replace a source-relative estimate.

## 3. What was already known, and what the result does not imply

| Primary precedent checked | Direct implication or precise difference |
|---|---|
| [Fegan, §2, (2.6), Prop. 2.1–2.2](https://projecteuclid.org/journals/journal-of-differential-geometry/volume-18/issue-4/The-fundamental-solution-of-the-heat-equation-on-a-compact/10.4310/jdg/1214438176.pdf#page=3); [Nowak–Sjögren–Szarek, Thm. 1](https://arxiv.org/pdf/1802.09385#page=1) | The SU(2) theta kernel, its cut-locus enhancement, and uniform spherical heat estimate are established. The exact novel-to-this-program comparison is the normalized likelihood moment and its gauge-compatible saturator in the exact original Gibbs exterior. No claim to new compact heat theory. |
| [Draper–Gupta, Eq. (47c)](https://arxiv.org/html/2610.23681v1#S3) | Already displays two surrounding temporal kernels with an exact irrep insertion and the two spatial half actions. The insertion/kernels geometry is not original merely for being used in our paper. Their probability and truncation results are not an \(L^r\) theorem for a score normalized by an unchanged two-block denominator; they do not supply or contradict (2). |
| [Yarotsky, (1)–(2) and Thm. 1, pp. 2–3](https://arxiv.org/pdf/math-ph/0412040#page=2) | Directly implies a qualitative uniform *vacuum* gap at sufficiently weak \(g/\Delta\) for the fixed-spatial-mesh torus. Explicit embedding: group the three outgoing links per site; take \(\Lambda_0=\{0,e_1,e_2,e_3\}\) so every anchored plaquette lies in the site neighborhood. Use \(h_x=(1/3)\sum_{y\in x+\Lambda_0}\sum_{e\ {\rm out\ of}\ y}C_e\). Each term has the requisite product ground with gap one and \(\sum h_x=|\Lambda_0|K/(3\Delta)\). The rescaled bounded magnetic plaquette perturbation has \(\alpha=0\) and small \(\beta\) in their (2). The unique ground on the full product is gauge invariant by positivity or the absence of a nontrivial continuous character of the site SU(2) gauge group. Restriction preserves the gap. Credit this as a direct prior consequence, not a novelty of our connected theorem, and do not assert the paper's existential threshold equals our explicit norm regime. The vacuum gap says nothing about small positive differences between excited energies at the original Gibbs period. |
| [Shen–Zhu–Zhu, Thm. 1.4 and Cor. 1.6](https://arxiv.org/pdf/2204.12737#page=6) | Strong-coupling Euclidean cylinder-function covariance decay and a Langevin Dirichlet form are established. These are not a physical-time Hamiltonian frequency filter for the ordered anisotropic source, nor are auxiliary Langevin spectral gaps its true Bohr gaps. |
| [Abanin–De Roeck–Ho–Huveneers, Thms. 3.1–3.2](https://arxiv.org/pdf/1509.05386#page=9); [connected rest-band theorem](../2026-12-13-wilson-connected-rest-band.md) | Integer-charge elimination and prethermal locality are known. Our scoped application combines a finite normal form with the true original-period gauge-integrated score and connected rest-source band powers. The short-block obstruction now proves that the bounded-mark bridge itself cannot be carried continuously to native time refinement by a universal uniform \(L^r\) estimate. It does not obstruct a source-specific method or coarse blocks with length proportional to \(\kappa\). |

**Verification.** [Portable heat diagnostic](verify-compact-short-score-2026-12-13.mjs) compares 84 independent spectral/Poisson evaluations, tests the sharp antipodal factor, and quadratures both original comparison integrals for three \(r\)'s and five widths after exact exponential rescaling, including the closed \(r=2\) constant. The interactions and volume claim are analytical heat-sandwich consequences, not numerical extrapolation. Maintain readiness B and do not claim external priority or peer review. The continuum low stress moment, fixed-output nonlinear closure, and common threshold remain open.
