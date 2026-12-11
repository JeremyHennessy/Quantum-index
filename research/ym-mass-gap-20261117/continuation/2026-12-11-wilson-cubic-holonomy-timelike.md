# First cubic Wilson source: a timelike harmonic obstruction and an actual raw-loop moment

December 11, 2026 UTC · Track A C/D1 · base ee59c4cb695a7f4e146d07c020a3799dc0dee688.

**Result.** The previously controlled quadratic Hessian comparison cannot be extended term by term uniformly over flat holonomies. In the **exact cubic coefficient of the bare magnetic Wilson source**, under the exact periodic Gaussian Hessian at a varying noncentral flat connection, a physical-momentum annular line is strictly timelike, with squared mass of order \(a^2\) and normalized original-period forward weight of order \(a^{-4}\) in fixed physical volume. The soft transverse oscillator is paid twice through its thermal enhancement, not removed by signs on the bare electric plaquettes. Separately, in the **actual nonlinear Wilson measure**, an unused straight winding holonomy is conditionally Haar-like and its inverse-square central-distance moment on a radius-\(r\) cap is \(O(r)\), even weighted by an unchanged source measurable off that line. This can pay an isolated raw-loop singularity, but it does **not** identify an ambient coherent mode with that raw loop or establish a full stress estimate.

## 1. Actual regulator, genuine cubic vertex

Use the [flat periodic compact Wilson Hessian](2026-12-11-wilson-flat-annular-pair-count.md), with periodic physical spatial sizes fixed, time period \(B=Na>0\) fixed, mesh \(a\downarrow0\) and nontrivial commuting background only in direction 2. For example take all physical periods \(2\pi\) and \(a=2\pi/N\). Work with unit quaternion Lie algebra and let the direction-2 background be \(\exp(a u e_3/2)\), so it shifts the two charged covariant momenta by \(\pm u\) in that direction, without twisting the underlying links. All background plaquettes are identity. See [van Baal, finite-volume holonomy geometry, §§2–3](https://arxiv.org/pdf/hep-ph/0008206#page=8) and [Lüscher–Weisz, background-field perturbation](https://arxiv.org/abs/hep-lat/9504006) for context. Here we compute the concrete small-holonomy source, not an all-orders construction.

Choose fixed unequal \(k,l>0\) along direction 1 on the spatial momentum grid, \(q=k+l\) in a fixed positive annulus. Use three ordinary spatial Fourier modes whose colors and effective momenta are:
1. charged \(e_1-i e_2\), ordinary momentum zero, effective \(u\mathbf e_2\), spatial polarization \(\mathbf e_1\);
2. charged \(e_1+i e_2\), ordinary momentum \(k\mathbf e_1\), effective \(k\mathbf e_1-u\mathbf e_2\), polarization the normalized covariantly transverse projection with second coefficient one before normalization;
3. neutral \(e_3\), ordinary momentum \(l\mathbf e_1\), polarization \(\mathbf e_2\).

Bold coordinate directions refer to space and unbold letters to color. The second polarization is explicit: take first coordinate \(-\overline d_2/\overline d_1\), third zero, with \(d_j=(e^{ia\kappa_j}-1)/a\); its limit is \(\mathbf e_2\). The other two transverse checks are exact. The product has zero residual Cartan charge and momentum \(q\mathbf e_1\), not a single charged external mark.

Use the actual plaquette deficit divided by \(a^4\), as a polynomial Taylor expansion in a common fluctuation amplitude with links \(\exp(a A_j)U_j^0\). At \(u=0\) the selected inputs have \(S=A_1\) constant and \(A_2(x)=D(x)\); the 12 plaquette is **exactly**
\[
 e^{a S}e^{a D(x+a\mathbf e_1)}e^{-a S}e^{-a D(x)}.
\]
For SU(2) the trace of a product of two exponentials is an even function of simultaneous scaling in their two arguments, by the quaternion cosine and dot-product formula. Conjugating the first exponential, the cubic term in the deficit is \(-a^3\langle D(x),[S,D(x+a\mathbf e_1)]\rangle\), where the dot product is bilinearly extended in the complexified calculation. With the two hard colors above, the coefficient at \(q\) is, up to a global sign,
\[
 v(a,0)=\frac{4i}{a}\left(e^{iak}-e^{ial}\right),
\]
so its absolute limit is \(4|k-l|>0\). The number is for the stated unnormalized color vectors; normalizing them changes only a fixed factor. The 13 and 23 faces have zero coefficient on these inputs. At \(u\ne0\), the finite-neighbor face expression is analytic in bounded \(a,u\) and in the specified polarization through \((0,0)\) after this \(a^{-4}\) scaling: the plaquette log starts at \(a^2\) by cancellation of the order-\(a\) link sum and the trace starts quadratically in the log. Taylor expansion therefore preserves the nonzero limiting cubic coefficient at \(u=O(a^2)\). In temporal gauge every temporal plaquette has trace of two exponentials of the same spatial direction's logs on consecutive slices, because the single flat spatial matrix cancels. Its odd fluctuation coefficient is exactly zero. Therefore any bare signed electric–magnetic combination with nonzero magnetic coefficient retains this selected cubic. This is **not** an identification of the fully normalized frozen native source, and the coefficient by itself is not asserted gauge invariant under nonlinear gauge transformations.

## 2. Timelike shell and genuine periodic occupation

For each free transverse oscillator the exact mesh energy is
\[
 E_a(p)=\frac2a\operatorname{arsinh}\left(\sqrt{\sum_i\sin^2(ap_i/2)}\right).
\]
Its positive forward image coefficient is \(a/[2\sinh(aE)(1-e^{-BE})]\); this is after dividing by the true oscillator Gibbs partition and summing Fock occupations, not by a vacuum partition. The reverse image is also present with the same residue and the opposite temporal guard. Use the positive three-creation block of the cubic mark with its conjugate at the opposite momentum. These three modes are distinct. For every allowed thermal initial occupancy the same triple-creation matrix element is the summed cubic vertex times the three occupation square roots. A lower-degree Wick subtraction cannot create these three quanta, and all three-creation contributions at this selection are already included in the coefficient above. A fixed compact nonnegative even time smear with a nonzero bilateral Laplace value at \(q\), and any fixed bounded positive blank time, preserve the conclusion with finite factors.

Choose \(u=a^2[(k^3+l^3)/12+\gamma]\) where \(\gamma>0\) is fixed in physical units. The axial energy expansion is \(E_a(x\mathbf e_1)=x-a^2x^3/12+O(a^4)\) for fixed \(x>0\). A perturbation of axis momenta by transverse \(u=O(a^2)\) changes the hard energies only \(O(a^4)\); soft energy equals \(u+o(a^2)\). Hence the exact sum-line frequency and its squared mass satisfy
\[
 \Omega=q+\gamma a^2+O(a^4),\qquad
 \Omega^2-q^2=2q\gamma a^2+O(a^4)>0 .
\]
This is a genuinely **forward timelike** shrinking shell, not a discarded spacelike lattice line or an equal-frequency atom. At fixed \(B\), the soft residue behaves as \(1/(2B E_s^2)\), the two hard residues have finite positive limits, and the Fourier coefficient squared contributes \(V^{-2}|v|^2\) at fixed spatial volume \(V\). The original-period forward weight is therefore bounded below by \(c_{B,V,k,l,\gamma}a^{-4}\) on this line; the weight is also \(O(a^{-4})\) for this specified contribution. Thermal occupation is essential: merely treating the soft oscillator as always in its vacuum does not give the same power. This falsifies a uniform comparison that adds the bare cubic source's separate variance to the quadratic bound uniformly in flat background, even on the forward timelike side. It does not estimate the sum of the full compact interacting stress, where changes in law, other source terms and mixed contributions cannot be omitted.

## 3. What the actual Wilson law can pay, and exactly for which coordinate

On the original finite periodic Wilson measure take a simple straight spatial winding line \(\gamma_0\) at one time, of \(M\) links, with nonaliasing spatial lattice sides. No plaquette contains two such links: parallel sides are at different transverse locations, and the other sides have different orientation. On conditioning on *all* off-line links, each line link therefore has independent quaternion tilt \(p_b(g)=e^{b\operatorname{Re}g}/Z_b\) up to fixed left translation from its actual staple, with \(0\le b\le6\beta\). This is the interaction-preserving conditional factorization used in the [exposed fundamental perimeter estimate](2026-11-30-exterior-wilson-perimeter-filter-for-seam-words.md). Here we require the whole density, not just its fundamental mean.

In Haar polar angle \(\theta\), comparison with \(e^{-c b\theta^2}\sin^2\theta\) gives \(\|p_b\|_\infty\le C(1+b)^{3/2}\). The central Fourier eigenvalues are \(r_j=I_{j+1}(b)/I_1(b)\). Standard Bessel recurrence \(I_\nu-I_{\nu+2}=2(\nu+1)I_{\nu+1}/b\) and positivity show that the maximum for \(j\ge1\) is at \(j=1\) or 2. For \(b\ge1\), \(1-r_1\ge c/(1+b)\): restrict the normalized law to \(\theta\in[c_1/\sqrt b,c_2/\sqrt b]\), of uniformly positive probability, where \(1-\cos\theta\ge c'/b\). Also \(1-r_2=4r_1/b\ge c/(1+b)\) since \(r_1\) is the mean \(\cos\theta\), increasing in \(b\) with derivative its variance. Small \(b\) follows by compactness including the Haar endpoint. Thus each conditional convolution on centered \(L^2(\mathrm{Haar})\) has norm at most \(\rho=1-c/(1+6\beta)\), irrespective of the fixed translation. In the product's full density subtract its constant, use Cauchy–Schwarz at the two endpoints and the intermediate \(L^2\) contractions:
\[
 \|p_{\gamma_0\,|\,{\rm off}}-1\|_\infty
 \le C(1+\beta)^{3/2}\rho^{M-2}.
\]
Both endpoint \(L^2\) costs follow from \(\|p_b-1\|_2^2\le\|p_b\|_\infty\); the translates may be unrelated. This is conditional and uniform in the off-line law, so no independence of exterior means was substituted. For fixed physical winding length \(Ma\) and logarithmic \(\beta\), the bound tends to zero superpolynomially.

Let \(D(g)\) be geodesic distance to the nearer of \(\pm I\). Haar caps on SU(2) have polar density \(O(t^2)dt\), so for any \(\alpha<3\), radius \(r\le1\) and any possibly signed \(F\in L^2\) measurable off the line,
\[
 E_{\rm Wilson}\!\left[|F|^2\,{\bf1}_{D(U_{\gamma_0})\le r}\,D(U_{\gamma_0})^{-\alpha}\right]
 \le C_\alpha\left(1+C(1+\beta)^{3/2}\rho^{M-2}\right)r^{3-\alpha} E_{\rm Wilson}|F|^2 .
\]
This pays the inverse-square corner for a true raw holonomy even with arbitrary normalized off-line source multipliers. It can be used for marks with compact spatial support leaving such a line untouched; a global Fourier mark is not automatically off-line. More importantly, the flat effective harmonic \(u\) used in the oscillator calculation has **not** been coupled to the raw holonomy of the nonflat Wilson law. The near-Haar fact is precisely compatible with raw Wilson perimeter loss, and says nothing about a flowed, coherent or source-selected holonomy, conditional Hessian modes, or the ambient covariance of exterior means. Applying it to the wrong coordinate would discard the open problem.

**Decision.** Prove an actual law-level source estimate that either relates the collective harmonic coordinate to an admissible observable with a comparable source-weighted cap law, or controls the complete signed source and measure jointly without separate uniform perturbative bounds. A quadratic annular bound, deleting the exactly zero oscillator after setting \(u=0\), or a full-temperature partition bound is not a substitute. Maxwell/log-soft, neutral transmission, hidden states and coherent curvature controls still apply. No result for the missing inverse-5/2 moment, null exclusion or dense common physical gap. Frozen manuscript unchanged.

[Reproduction](verify-wilson-cubic-holonomy-timelike.mjs) directly differentiates the four SU(2) link exponentials by complex quaternion Taylor jets at ten refinements (including the exact unshifted vertex), checks the sign and scaling of the physical shell and the normalized Bose line, and reconstructs 12 one-link Haar character costs by angular quadrature. Finite arithmetic supports, not replaces, the analytic estimates; no separate referee.
