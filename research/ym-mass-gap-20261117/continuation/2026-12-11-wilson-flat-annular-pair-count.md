# Uniform two-sided annular control in the flat periodic Wilson Hessian

December 11, 2026 UTC · Track A C/D1 · base 96c3e2e09a7b5f8c4a1f04216139648238bea3cb.

**Result.** The complete Gaussian curvature sector of the **exact isotropic periodic SU(2) Wilson Hessian** at commuting spatial holonomies and trivial temporal holonomy has a volume-, phase- and mesh-uniform near-light-cone bound. The absolute normalized **noncontact quadratic-source** weight at each external momentum in a fixed nonzero physical annulus and \( |\omega^2-|q|^2|\le\delta\) is \(O(\delta+a^2+h^2)\), where \(a\) is mesh and \(h\) is the largest spatial momentum spacing. This bound retains both time images, all oscillator thermal occupations, collinear pairs (including the massless front), and derivative-only zero modes. It is stronger than the required half-power tube on this entire Gaussian comparison and is sharp in its \(\delta\) power for a free magnetic-energy source. It does **not** pay the full nonlinear compact measure, the native physical scalar calibration outside this quadratic normalization, the exact original compact thermal gauge projection, or the mass gap.

## 1. Take the full covariant quadratic regulator, not just a selected oscillator

Use the same spatially constant commuting links as the [flat Wilson holonomy calculation](2026-12-11-native-flat-holonomy-neutral-pair.md), allowing every spatial holonomy in the same Cartan and holding temporal holonomy trivial. All plaquettes are identity. Differentiate the actual normalized plaquette trace twice; the Hessian is the square of the covariant lattice curl in all colors and all orientations. This uses the periodic spatial link field (not a change to the original temporal boundary condition). For each adjoint color character \(\alpha\) decompose into spatial plane waves. Let \(V=L_1L_2L_3\); the shifted lifted momenta \(\kappa\) are on \(2\pi n_i/L_i+\vartheta_{\alpha i}/L_i\), viewed in the Brillouin torus with period \(2\pi/a\), where opposite colors have opposite shifts. The adjoint flat geometry is classical, cf. [van Baal, §§2–3](https://arxiv.org/pdf/hep-ph/0008206#page=8); we use exact lattice symbols rather than a continuum dispersion as an input. Write
\[
 d_i(\kappa)=\frac{e^{ia\kappa_i}-1}{a},\quad D(\kappa)=\sum_i|d_i|^2,\qquad
 E_a(\kappa)=\frac{2}{a}\operatorname{arsinh}\left(\frac{a\sqrt D}{2}\right).
\]
For \(D>0\) the complex direction \(d\) can be removed from spatial link amplitudes by the linearized gauge quotient on each time slice. On the two spatial \(d\)-orthogonal directions the Hessian is exactly the oscillator with action \(a\sum_t(|D_t A|^2+D|A|^2)/2\), \(D_t\) the forward divided difference. The temporal potential remains in the electric longitudinal direction only, enters as \(d A_0\) with no time derivative, and has white covariance in time. Its cross-time terms therefore vanish at nonoverlapping source supports; deleting it by pretending it is a massive transverse mode is not permissible. This decomposition follows also by expanding \(\sum_{i<j}|d_i A_j-d_j A_i|^2=D|A|^2-|\langle d,A\rangle|^2\). It is the covariant Gaussian/linearized quotient at fixed holonomies, not the trace over all nonlinear compact physical states.

With the exact finite inverse period \(B=Na\), periodic time covariance of each transverse component at lag \(l=0,\ldots,N\) is
\[
 G_l=\frac{a}{2\sinh(aE)}
        \frac{e^{-aEl}+e^{-aE(N-l)}}{1-e^{-BE}} .
\]
The formula follows by solving the finite cyclic second difference and its jump at zero or by discrete Matsubara inversion. On either noncontact image every curvature leg contributes at most \(C E\): spatial factors have norm at most \(\sqrt D\le CE\), and temporal differences contribute \((e^{\pm aE}-1)/a\) with \(|aE|\le2\operatorname{arsinh}\sqrt3\); phase/stagger shifts of finitely many lattice units give bounded factors. Together with the residue \(a/(2\sinh(aE))\le 1/(2E)\), a curvature-to-curvature image has absolute coefficient bounded by \(CE(1+n_B(E))\) before its indicated time exponential. Here \(n_B(E)=(e^{BE}-1)^{-1}\). Assume \(B\ge B_0>0\).

At \(D=0\) the spatial constant-in-time gauge-flat directions are in the Hessian kernel and do not contribute to \(F\). The remaining electric derivative has exact covariance \(a^{-1}1_{l=0}-B^{-1}\) by the temporal Fourier sum over all nonzero frequencies. Magnetic entries vanish. Consequently the derivative-only separated contribution remains bounded by \(1/B_0\), **not** set to zero. There are only finitely many color modes with \(D=0\), even at a central holonomy. This distinction is essential in light of the earlier fixed-box near-center discontinuity; a uniform upper bound does not require uniform convergence of individual weights at that boundary.

Use a centered, Cartan-neutral quadratic in spatial/temporal curvature components with a bounded sum of absolute coefficients, supported on a fixed number of neighboring lattice offsets; include covariant transports at the displayed flat background and allow a finite signed stencil, not just a single face. Spatial Fourier-normalize the mark with \(V^{-1/2}\) for each external \(q\). With oscillator normalization \(V^{-1/2}\) for each line, its two-point Wick coefficients have \(1/V\) per internal \(\kappa\) after the spatial sum. Equivalently the coefficient measure uses \(h_1h_2h_3/(2\pi)^3\) per grid point. Bound the **complete** coefficient sum in absolute value; no low-energy restriction on the initial occupation is made. The scalar coefficient \(b/\beta\) and nonlinear source/section control of the interacting theory are not supplied here. All estimates are for nonoverlapping time stencils, where the white longitudinal and other contact pieces cannot silently change the spectral weights. For a reflection-even qualified Gaussian mark this is a bound on its positive-frequency part; the absolute-mode bound does not require a sign assumption on individual signed stencil terms.

## 2. Exact thermal kinematics, both sides of the cone, and a discrete cylinder bound

The two curvature legs of a neutral quadratic source have opposite color shifts, so internal physical momenta are \(\kappa\) and \(q-\kappa\) on the momentum torus. The separated two Wick pairings give the sum frequencies \(E_a(\kappa)+E_a(q-\kappa)\) and the difference frequencies \(|E_a(\kappa)-E_a(q-\kappa)|\), with their associated weights before/after reflection in the actual period. Keep \(0<Q_0\le Q=|q|\le Q_1\) and the principal lift of \(q\), with sufficiently small \(a\). The difference frequencies are strictly **below** \(Q\) for every finite \(a\) and \(q\ne0\), even with unbounded common energy as \(a\to0\). Differentiate the exact dispersion:
\[
 |\nabla E_a|^2=
 \frac{\sum_i\sin^2(a\kappa_i)}{a^2D(1+a^2D/4)}<1\quad (D>0).
\]
Integrate along the shortest momentum-torus segment from \(\kappa\) to \(\kappa-q\), allowing isolated zero points by continuity and absolute continuity. This bounds even the wrapped branches. It does not claim that the whole continuum limit has a one-sided cone at this finite regulator. In particular an exactly collinear split of a positive spatial momentum is strictly **spacelike** at finite \(a\) for the massless sum branch: each \(E_a(\kappa)<|\kappa|\) for nonzero principal \(\kappa\). One cannot identify the finite mesh timelike boundary with the continuum boundary or drop all spacelike data.

On the full principal Brillouin cube, with \(c_0=2\operatorname{arsinh}(\sqrt3)/(\pi\sqrt3)>0\),
\[
 c_0|\kappa|\le E_a(\kappa)\le|\kappa|,\qquad
 0\le|\kappa|-E_a(\kappa)\le a^2|\kappa|^3/12.
\]
The lower bound uses the chord lower bound for sine and the concavity ratio of asinh on the bounded interval. The last uses the integral Taylor upper loss of sine and asinh; combine the two losses via the reverse triangle inequality for the three spatial components. On the region with no alias and both Euclidean lengths at most \(R\), the sum or difference thus differs from its continuum counterpart by \(O(a^2R^3)\).

For a lattice transition in the squared collar \(|\omega^2-Q^2|\le\delta\), the ordinary frequency differs from \(Q\) by at most \(\delta/Q_0\). Set \(\epsilon=C(\delta+a^2R^3)\). Write \(z=\kappa\cdot q/Q\), \(\rho=|\kappa-zq/Q|\), \(u=|\kappa|\), \(v=|q-\kappa|\). The sum branch, with \(u+v\le Q+\epsilon\), lies in a cylinder with
\[
 -\epsilon/2\le z\le Q+\epsilon/2,\qquad
 4\rho^2\le (Q+\epsilon)^2-Q^2.
\]
Indeed \(u+v\ge|z|+|Q-z|\) and \(u+v\ge\sqrt{Q^2+4\rho^2}\), the latter by applying the triangle inequality to \((z,\rho)\) and \((Q-z,\rho)\). This pays the collinear degeneracy without a nonzero angular derivative at \(\rho=0\). On the difference branch interchange the two ends so \(u\ge v\). The exact inequality
\[
 Q-(u-v)=\frac{Q}{u+v}\big[(u-z)+(v-(z-Q))\big]
 \ \ge\ \frac{Q\rho^2}{2uv}
\]
uses \(u-z\ge\rho^2/(2u)\), \(v-(z-Q)\ge\rho^2/(2v)\); zero lengths give the axial case separately. The other sign is the corresponding reflected cylinder. Thus \(\rho^2\le 2R^2\epsilon/Q_0\) and the magnitude of \(z\) is bounded by \(R+Q_1\). Neither count requires a rational axis, angular bins or a property of a fitted density.

Associate a disjoint rectangular cell of volume \(h_1h_2h_3\) to each shifted grid point. Their union is contained in the same physical cylinder with radius and half-length enlarged by at most \(\sqrt3 h/2\), \(h=\max h_i\). Taking its ordinary volume gives a bound for \(V^{-1}\) times the number of admissible internal momenta. For the bounded sum branch (both energies at most a constant on this annulus), this is \(C(\delta+a^2+h^2)\). For the difference branch with energies bounded by \(CR\) and no alias it is at most \(C R^6(\delta+a^2+h^2)\) for \(R\ge1,h\le1\). These constants are independent of the shift and color; sum the fixed finite color factors. No mesh frequencies have been treated as absolutely continuous.

## 3. Normalize the entire finite-period thermal sum

In the sum branch both energies are bounded by \(Q_1+1\) for small \(\delta\). Its forward image weight is bounded by \(C E_1 E_2(1+n_B(E_1))(1+n_B(E_2))\), uniformly bounded since \(E n_B(E)\le B_0^{-1}\); the backward image is paid by the same expression. In the difference branch a reverse exponential for one leg multiplies its weight by \(e^{-B E_\mathrm{initial}}\), turning its Bose factor into \(n_B(E_\mathrm{initial})\). Bin the **smaller** energy in \([j,j+1)\), \(j=0,1,\ldots\); both frequencies differ by a bounded amount in the collar, hence both Euclidean lifts are \(O(j+1)\) by the exact dispersion sandwich. The weight in either image, with its appropriate orientation, is bounded by
\[
 C(1+j)^2 e^{-B_0j}
\]
because \(E n_B(E)e^{B_0 E}\le E+B_0^{-1}\). For \(j<c/a\) with a sufficiently small fixed \(c>0\), all lifts in this band are too small to alias; apply the \(R^6\) cylinder bound and sum the polynomial against the exponential. For \(j\ge c/a\) use the exact regulator count \(V^{-1}\#\{\kappa\}=a^{-3}\) per color, and the band upper energy \(O(a^{-1})\), giving \(O(a^{-5}e^{-c'B_0/a})=O(a^2)\) across the entire tail. If one line is derivative-only at \(D=0\), its noncontact coefficient is \(O(B_0^{-1})\), the other has bounded energy, and its contribution is \(O(1/V)=O(h^3)\) on this annulus since there are only finitely many zero options. Two zero lines cannot have this nonzero external \(q\). Contact/equal-frequency terms are not silently assigned to a positive shell; the annulus collar is away from zero frequency. This proves
\[
 \boxed{\quad |{\cal M}^{\rm quad}_{a,L,B;q}|(|\omega^2-Q^2|\le\delta)
      \ \le C(\delta+a^2+h^2).\quad}
\]
The notation is the sum of absolute noncontact image coefficients, or an upper bound on the corresponding signed measure; using the fixed bounded native-style annular packet only decreases it up to its constant multiplier. When integrating over a bounded external momentum annulus, the normalized external grid volume is bounded there uniformly and the same inequality follows. Uniformity in \(B\ge B_0\) is not obtained by discarding the reverse image or making a heat trace small.

A fixed-volume refinement keeps the floor \(h^2\); order the mesh and volume limits for fixed collars first. In any subsequently obtained weak limit in this comparison, continuous test cutoffs and then monotone convergence give \(O(\delta)\), including zero collar mass as \(\delta\downarrow0\); its dyadic half-power sum is finite. This is not an inverse moment at fixed \(a\) or a license to exchange simultaneous limits. The criterion of the [preceding relative-angle test](2026-12-11-native-annular-relative-angle.md) is thus paid here by **two transverse spatial dimensions and actual residues**, not by assuming one-dimensional angular regularity at collinearity.

## 4. Sharp control and why this is not the missing Wilson estimate

In the continuum free transverse Maxwell control take the local magnetic-square mark and fix \(Q>0\). On \(Q/3\le z\le2Q/3\) and sufficiently small \(\rho\), the continuum invariant squared mass of the pair is \(s=(u+v)^2-Q^2\asymp\rho^2\), with derivative in \(\rho^2\) bounded above and below. Pick the matching transverse polarization on both nearly parallel momenta; its two magnetic creation factors have a dot product bounded away from zero in this compact region and the Wick weights add positively. Hence the physical weight of \(\delta/2<s\le\delta\) is bounded below by \(c\delta\) as well as above by \(C\delta\). Small-mass continuum modes are real; the finite half-moment for this channel is not a gap. The actual Maxwell trace and hidden channels cannot be inferred from this separate magnetic mark. Log-soft stress spectra, broad interacting neutral color transmissions, rare source amplification and coherent curvature are not controlled by the above free two-line geometry. Time-discrete positivity of the nonlinear Wilson transfer is classical [Lüscher](https://doi.org/10.1007/BF01614090); it does not imply the quadratic dispersion, product residues, or the absence of unequal-band thermal lines [already exhibited with a conserved tensor](2026-12-11-native-annular-relative-angle.md).

**Decision.** The periodic quadratic, spatial-flat part of the two-sided shell budget is now resolved uniformly, not just one oscillator or a fixed lattice size. Do not optimize that comparison further without an interacting bridge. Seek an original-period spectral comparison for **the full normalized interacting source** with a quantitatively summable additional near-cone weight. It must handle nonflat fields, nonlinear spectral mixing (including thermally populated multiparticle states), the actual compact Gauss projection, and source normalization under the prescribed limits. A local Gaussian fit, small absolute error, or scissor removal of near-zero harmonics is not that bound. The original scalar inverse moment and common dense physical threshold remain open. No change to Track B readiness or the frozen manuscript.

**Fixture.** [Reproduction](verify-wilson-flat-annular-pair-count.mjs) directly checked 4,500 dispersion/velocity points (including 186 wrapped segments), 912 periodic Fourier/curvature pairs, 114 derivative-only values, 4,336 shifted-grid points in supported cylinders, 216 translated-cell volume bounds, 400 normalized Bose-tail inequalities and 48 genuine collinear spacelike shifts. These are corroborating arithmetic and numerical checks, not an independent referee or a nonlinear computation.
