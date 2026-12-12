# An exact fixed-area neutral Wilson plateau in physical units

2026-12-12 UTC · Track A C/D1 falsification control · base eb5a32bdc906bed81dad873e31daa7be72077ab8.

**Result.** In the original compact SU(2) Wilson law in two Euclidean dimensions, with two opposite equal physical slabs on a torus, two disjoint physically normalized plaquette-action probes have a strictly positive continuum connected covariance. The two probes' conditional covariance is exactly zero: the entire result comes from their actual common seam means. Its value is independent of separation at fixed torus area, decays explicitly in the ordered large-area limit, and is entirely zero-Bohr. This strengthens the [earlier finite-regulator diagonal control](2026-12-03-compact-2d-plaquette-source-bohr-control.md) by identifying the physically normalized retained means in the continuum and their exact covariance. It is a falsifier of inferring small ambient physical covariance from small local thermal mismatch, not a four-dimensional gap argument.

## Native seam law, not an auxiliary common random variable

Take square spacing \(a\), positive \(\beta\), an even time circumference in lattice steps, \(P\) total distinct plaquettes, and two equal slabs of \(P/2\) plaquettes each. Hold the physical aspect and both side lengths positive, \(Pa^2\to A>0\), \(\beta a^2\to\kappa>0\); write \(\tau=A/\kappa\). Use probability Haar, \(h=1-\tfrac12\operatorname{ReTr}U_p\), and its physically normalized insertion \(W_p=(\beta/a^2)h(U_p)\). Additive deterministic counterterms in \(W_p\) may be subtracted without changing separated covariance. For the two actual site seams let \(X,Y\) be the conjugacy classes of their spatial circle holonomies. Haar on each seam pushes forward to Haar on the holonomy class.

Use \(\chi_j\) of highest weight \(j\ge0\), \(C_j=j(j+2)\), \(z_\beta=\int e^{-\beta h}dU\), and \(k_j=I_{j+1}(\beta)/I_1(\beta)\). Compact character orthogonality gives the exact slab kernel (with the trivial one-plaquette normalization divided out):
\[
  K_a(x,y)=\sum_{j\ge0}\chi_j(x)\chi_j(y)k_j^{P/2}.
\]
To see why the actual two seams give this kernel, before joining the time circle, apply the original temporal Wilson convolution on each spatial edge with both endpoint gauge averages. There are no spatial plaquettes in this dimension. The physical Hilbert space on a spatial circle is the class functions of its holonomy, with one character for each common link label; each face contributes its scalar \(k_j\). The gauge-invariant one-plaquette insertion is the same convolution with its class weight multiplied by the mark. Thus its bridge depends only on the two actual class holonomies, not on extra variables discarded from either boundary. The two slabs are exactly independent conditional on the complete seams, and their gauge-invariant conditional expectations are functions of \(X,Y\). Their seam class law has density \(K_a(x,y)^2/Z_a\), \(Z_a=\sum_j k_j^P\). This is a positive kernel from the original integrals, not an assumption that the representation index is a classical conditioning variable.

Any one face \(p\) strictly inside either slab has the exact conditional mean
\[
 \mathbb E[W_p\mid \text{seams}]-b_a
 =-\frac{\beta}{a^2}\frac{D_a(X,Y)}{K_a(X,Y)},\qquad
 D_a(x,y)=\sum_j\chi_j(x)\chi_j(y)k_j^{P/2}\partial_\beta\log k_j,\qquad
 b_a=-\frac{\beta}{a^2}\partial_\beta\log z_\beta .
\]
Indeed \(h e^{-\beta h}=-\partial_\beta e^{-\beta h}\) on **one** face; differentiating the full homogeneous product would erroneously insert \(P/2\) extra copies. Centered marked covariance for two separate slabs is therefore precisely the variance of this nonconstant conditional mean. The mean calculation under \(K_a^2/Z_a\) uses \(\int K_aD_a\), the second moment uses \(\int D_a^2\). Both are diagonal by Haar orthogonality. In particular at the finite regulator
\[
 \operatorname{Cov}(W_p,W_q)=(\beta/a^2)^2\operatorname{Var}_{\pi_a}(\partial_\beta\log k_j), \qquad
 \pi_a(j)=k_j^P/Z_a,\quad p\ne q .
\]
The identity for any two distinct faces also follows from the two marked convolutions and trace, including for faces in the same slab. No same-face/contact claim is made.

## Across refinement, uniformly over seam classes

Here is a majorant permitting the cutoff limit in these **normalized** kernels. Put \(r_n=I_{n+1}(\beta)/I_n(\beta)\), \(n\ge1\). Under the [Bessel positive integral](https://dlmf.nist.gov/10.32.E2), integration by parts gives \(r_n=\mathbb E t\) for density proportional to \(e^{\beta t}(1-t^2)^{n-1/2}\) on \([-1,1]\), so \(0<r_n<1\). The [Bessel recurrence](https://dlmf.nist.gov/10.29.E1) gives \(r_n^{-1}=2(n+1)/\beta+r_{n+1}\), hence
\[
 \frac{I_{n+2}}{I_n}=1-\frac{2(n+1)r_n}{\beta}
       \le (1+2(n+1)/\beta)^{-1}.
\]
Multiply every two steps (an omitted one-step ratio is \(\le1\)). For \(j\ge2\), the top half of the two-step factors give \(k_j\le\exp[-c\min(j^2/\beta,j)]\) with an absolute \(c>0\). Thus \(k_j^{P/2}\le C_{\tau_0}\exp(-c_{\tau_0}j)\) when \(P/\beta\ge\tau_0>0\), with extra power decay in the large-index strip not needed below. Character sup norms are at most \(j+1\).

For the low indices let \(\theta\) be the class angle under the single-plaquette density proportional to \(\sin^2\theta\,e^{\beta\cos\theta}\) on \([0,\pi]\). Then \(k_j=E f_j\) for \(f_j=\chi_j/(j+1)\), and \(\partial_\beta k_j=\operatorname{Cov}(\cos\theta,f_j)\). Averaging the weights \(-j,-j+2,\ldots,j\) proves
\[
 f_j=1-C_j\theta^2/6+O((j+1)^4\theta^4).
\]
This error uses the global cosine remainder, with no angle or weight exceptional set. For each fixed \(m\), \(\mathbb E\theta^{2m}=(\mathbb E|G|^{2m})\beta^{-m}+O_m(\beta^{-m-1})\) for \(G\) standard real three-dimensional Gaussian. For example, scale \(u=\sqrt\beta\,\theta\); \(1-\cos\theta\ge 2\theta^2/\pi^2\) and the difference of the rescaled density from \(u^2e^{-u^2/2}\) is dominated in weighted \(L^1\) by \(O(\beta^{-1})(u^4+u^6)e^{-c u^2}\) using the sine and exponent remainders. Dividing by the normalizer has the same rate. In particular \(\operatorname{Var}(\theta^2)=6/\beta^2+O(\beta^{-3})\). For \(j\le\beta^{1/8}\) this yields
\[
 \log k_j=-C_j/(2\beta)+O((j+1)^4/\beta^2),\qquad
 \beta^2\partial_\beta\log k_j=C_j/2+O((j+1)^4/\beta).
\]
The sign in the derivative is positive to leading order: it is \((C_j/12)\operatorname{Var}(\theta^2)\) before dividing by \(k_j\). Above the cutoff use the rough bound \(|\partial_\beta\log k_j|\le 2+j/\beta\) from \(I_n'/I_n=r_n+n/\beta\); the exponential index majorant makes this tail negligible after any fixed polynomial in \(\beta\). On compact intervals of \(P/\beta\) bounded away from zero, summing the polynomial error against the index majorant gives uniform kernel error \(O(\beta^{-1})\) if the limits are evaluated at the running \(P/\beta\) and \(\beta a^2\). Replacing them by \(\tau,\kappa\) adds \(O(|P/\beta-\tau|+|\beta a^2-\kappa|)\) in a compact positive parameter neighborhood.

The limit \(K_\tau=\sum_j\chi_j(x)\chi_j(y)e^{-\tau C_j/4}\) is the class compression of the ordinary compact SU(2) heat kernel at time \(\tau/4\), with the product round metric giving eigenvalue \(C_j\). In particular it is bounded below by a positive constant at fixed \(\tau>0\): the group heat kernel is strictly positive on the connected compact group and averaging its kernel over conjugation preserves its positive minimum. Equivalently positivity follows from the heat maximum principle. The ratio itself, including the conditional mean, now converges uniformly:
\[
 \mathbb E[W_p\mid\text{seams}]-b_a
 \ \longrightarrow\
 -\frac{1}{2\kappa}\,
 \frac{\sum_j C_j\chi_j(X)\chi_j(Y)e^{-\tau C_j/4}}{K_\tau(X,Y)}.
\]
As \(x,y\) are arguments of deterministic kernels, this is a comparison on actual class spaces, not a coupling of samples between regulators. Combined with uniform convergence of the induced seam densities, it implies convergence of the moments on both true measures. Compact Wilson with the assumed topology is essential to this representation. The two-dimensional character expansion and heat limit have established antecedents (see [Lohmayer–Neuberger, torus reduction](https://arxiv.org/abs/1403.1770) and [Witten, two-dimensional gauge theory](https://arxiv.org/abs/hep-th/9204083)); this control claims no scientific priority.

## Physical size, signed packets, and why this does not pay the main target

Let \(\pi_\tau(j)\propto e^{-\tau C_j/2}\). The limiting ambient covariance at distinct locations is exactly
\[
 \frac{1}{4\kappa^2}\operatorname{Var}_{\pi_\tau}(C_j)>0 .
\]
At \(\tau\to\infty\) it is \(9e^{-3\tau/2}/(4\kappa^2)+O_\kappa(e^{-3\tau})\). The first two fluxes \(C_0=0,C_1=3\) give the leading variance and \(C_2=8\) is already smaller than that error; the correction from normalizing and subtracting the mean is of order \(e^{-3\tau}\). For arbitrary real disjoint source smears with coefficients \(a^2 f(p)\) and \(a^2g(q)\), including signed ones, the separated covariance is precisely the same constant times their two area integrals in the limit. It is a rank-one static background; a zero-mean smear kills it, but would no longer test the complete scalar for this purpose. Its unscaled thermal covariance (the covariance of \(\beta h\)) is only \(O(a^4)\). Ignoring such errors or demanding small microscopic residuals does not control the physically scaled covariance.

At every mesh the channel is diagonal in the **actual** transfer eigenstates, so plateau subtraction removes the entire separated signal. No positive Bohr weight, spacelike leakage or near-zero nonzero-frequency obstruction is claimed from this example. This distinguishes it from genuinely gapless Maxwell, logarithmically improved soft spectra and hidden low-energy states, which remain separate mandatory tests. Coherent nonabelian curvature, dynamically mixed neutral configurations and sign cycles of the four-dimensional magnetically active theory are not declared absent. The four-dimensional next test must keep the off-diagonal magnetic response under physical normalization; subtracting this comparator's static background neither pays the inverse-5/2 moment nor gives a dense-family gap.

[Reproduction fixture](verify-wilson-fixed-area-neutral-plateau.mjs): direct two-seam Haar quadrature versus the independent single character trace (60 moments); 400 character inner products, 160 centered Bessel finite-difference checks, 320 ratio bounds, and 4 large-area controls. These are floating-point consistency checks for the analytical bounds, not peer review or a four-dimensional simulation.
