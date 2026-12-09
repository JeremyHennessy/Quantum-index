# Exact exterior averaging retains the native scalar power law on a compact Wilson diagonal

December 9 UTC · Track A C/D1, **negative control**. The previous [joint elimination result](2026-12-09-native-joint-elimination-harmonic.md) found the leading conditional harmonic quadratic and showed that smooth coherent samples keep the literal native source. Does averaging nevertheless force the *covariance* of two distant exact conditional means to lose the Maxwell signal? No, even for a sequence of genuine compact isotropic SU(2) Wilson laws. The sequence is specially chosen deep in the weak-coupling regime, on open boxes; it is **not** the prescribed four-dimensional logarithmic running or the native periodic continuum construction.

## 1. Exact retained covariance, no asymptotic use of a thermal error

Let Ψ be the fixed local gauge-invariant scalar polynomial of the [native trace section](2026-12-02-native-trace-single-scalar-section-and-coherent-calibration.md); use its translate Ψ_x on a nonwrapping stencil contained in an open cubical Wilson box. Apply exactly the original isotropic action and no source reweighting. At each of two disjoint stencils, choose a fixed admitted set of links inside a bounded local cell, optionally with overlapping faces *inside that cell*. Require that no face touches both sets, and each Ψ uses no free links of the other set. Let H be the exterior of their union and write P_x Ψ_x, P_y Ψ_y for the actual conditional means. The conditional measure factorizes into the two cells and the one-cell means depend only on their genuine retained surroundings. Therefore for **every** regulator and beta,
\[
 \mathrm{Cov}_W(P_x\Psi_x,P_y\Psi_y)=\mathrm{Cov}_W(\Psi_x,\Psi_y).
\]
There is no neglected conditional cross-innovation; the only cross term is the actual covariance of the exterior means. This equality is applied *before* taking limits or rescaling. In particular we do not divide the O(beta^−5/2) thermal error of approximating two individual means by a^8.

## 2. Original compact boxes approach exact-curl Gaussians at fixed lattice geometry

Use the connected open cubical edge graph with its full included faces. Fix a spanning tree and use the usual rooted gauge that sets every tree edge to identity. Changing variables leaf by leaf uses Haar invariance; gauge-invariant observables have precisely product Haar on the remaining links with the original action. The only minimum is the all-identity tuple: zero action means every face holonomy is identity, and the box's 2-skeleton is simply connected; all loops have trivial holonomy, so the tree gauge fixes every remaining link to identity. For Lie-algebra link logs X with tree coordinates zero the Hessian of the action is D^T D where D takes oriented linear curls on included faces, acting independently on three color components. It is positive definite on those coordinates because a curl-free edge cochain is a gradient and a gradient vanishing on the spanning tree is zero.

At every *fixed* box, scale logs by sqrt(beta). Taylor expansion of the compact action and smooth Haar density gives the Gaussian with curvature covariance P_box, orthogonal projection onto the space of real exact curls on the box in each color. Indeed the image of D on the tree-zero logs is its full image because any cochain can be made tree-zero by subtracting a gradient. For moment convergence, use a fixed sufficiently small chart with action bounded below by c_box||X||², then dominated convergence after scaling. Outside, compactness gives exp(−c'_box beta) times only polynomial normalizer/observable costs. The central symmetry of the quadratic operator here is only color invariance, not exact reflection of every sample. Since an invariant adjoint linear term vanishes, β[Ψ_x−Ψ(1)] tends in joint moments to its degree-two curl polynomial Q_x. In particular the covariance of these rescaled original scalar observables, equivalently β² times the covariance in section 1, converges to Cov_G(Q_x,Q_y). The constants are allowed to depend on the box and on stencil locations; no logarithmic running rate follows. For primary precedent on Gaussian weak coupling and tree gauge see [Chatterjee, Theorem 2.1 and §3](https://arxiv.org/pdf/1602.01222#page=3), concerning U(N) free energy, not the following separated source calculation.

For clarity about the open-box comparison, fix any finitely supported 2-form f. For sufficiently large boxes containing f, the variational quantity
\[
 \frac12\langle f,P_{\mathrm{box}} f\rangle
   =\sup_{u \text{ exact on box}}\{\langle f,u\rangle-\|u\|^2/2\}
\]
is decreasing as the boxes grow: restriction of a larger exact cochain is exact in the smaller box, and its norm only decreases. It dominates the corresponding supremum for the closure of global \(\ell^2\) exact curls. Conversely the maximizing vectors have global zero extensions of norm at most ||f||; a weakly convergent subsequence has a closed global limit, since every fixed cube identity eventually lies in the open box. Fourier transform identifies global closed \(\ell^2\) 2-forms with the closure of global exact curls: outside the zero-measure locus of q=0, closedness means \(q\wedge u=0\), so \(u=q\wedge(\iota_{\bar q}u)/|q|^2\); cut off \(|q|<\epsilon\) to obtain an honest \(\ell^2\) primitive and pass to the limit. Weak lower semicontinuity of the norm now gives the reverse bound on the limiting supremum. Polarization proves entrywise convergence on any finite stencil set. This is where the open-box Gaussian covariance is actually connected to the infinite-lattice one, without imposing periodic toron behavior.

## 3. Full fixed scalar, not the squared single-plaquette benchmark

With \(q_\mu=e^{ik_\mu}-1\), put \(s=\sum_{i=1}^3|q_i|^2\). The infinite-lattice one-color curvature matrix is the orthogonal Fourier projection onto \(q\wedge\mathbb C^4\). Its (μν,ρσ) entry equals
\[
 \frac{\delta_{\nu\sigma}q_\mu\bar q_\rho
       -\delta_{\nu\rho}q_\mu\bar q_\sigma
       -\delta_{\mu\sigma}q_\nu\bar q_\rho
       +\delta_{\mu\rho}q_\nu\bar q_\sigma}{|q_0|^2+s}.
\]
At nonzero time separation n, integrate \(1/(|q_0|^2+s)\) in time to get \(g_n(s)=e^{-|n|\omega}/\sqrt{s(s+4)}\) with \(\omega=2\operatorname{arsinh}(\sqrt{s}/2)\). A factor \(q_0\) or \(\bar q_0\) makes a neighboring first difference and a \(|q_0|^2\) factor makes \(2g_n-g_{n+1}-g_{n-1}=-s g_n\) away from its time contact. Thus a temporal (0,i) diagonal entry has numerator \(-\sum_{j\ne i}|q_j|^2\) away from contact, whereas a spatial (i,j) entry has \(+|q_i|^2+|q_j|^2\). One must keep this sign before contracting the complete scalar.

At a physical temporal separation T>0 and spatial separation zero, rescale k_spatial by a, with n a→T. The limits of a^−4 times the cross covariances of individual time-centered stencil faces equal the continuum matrix
\[
 K(T)=\frac{1}{\pi^2 T^4}\,J,\qquad J=\operatorname{diag}(-I_3,I_3)
\]
in temporal-then-spatial oriented basis. Bounded stencil offsets do not affect this limit. In the integral, shift n by the bounded time offsets and note that a first time difference is bounded by \(C\sqrt{s}g_{n-c}\) (the factor \(1-e^{\pm\omega}\) has that bound on the compact Brillouin cube), so all numerator terms after time integration have magnitude at most \(C s g_{n-c}\) when n exceeds the bounded offsets. After k=a p this gives an integrable bound \(C|p|e^{-cT|p|/2}\); bounded spatial stencil phases tend to one. Off-diagonal limits vanish by spatial reflection of at least one component. The radial/angular integral for a spatial diagonal is \(\int (p_i^2+p_j^2)e^{-T|p|}/(2|p|)\,d^3p/(2\pi)^3=1/(\pi^2T^4)\), as in the [single-plaquette baseline](PHYSICAL-NORMALIZED-MASSLESS-SCHUR-BENCHMARK-20261130.md). This step establishes all six components and both orientations, not just its spatial square.

For one color write Q as \(f^\top A f\) in m stencil slots, with A real symmetric. All three colors have the same A and there is no mixing between them by global adjoint invariance. Let E embed a constant oriented two-form into those slots. The literal native symbol gives \(E^\top A E=c_\Psi I_6\) for the fixed nonzero scalar normalization \(c_\Psi\) (equal to one when the symbol is the unhalved curvature-square norm). The cross covariance of stencil vectors divided by \(a^4\) tends to \(EK(T)E^\top\). Wick's rule for three independent colors gives
\[
 \lim a^{-8}\mathrm{Cov}_{G}(Q_x,Q_y)
 = 6\,\mathrm{tr}\!\left(A E K E^\top A E K^\top E^\top\right)
 =\frac{36\,c_\Psi^2}{\pi^4 T^8}.
\]
In particular every high-pass modification of A with zero constant compression is irrelevant to this leading separated limit; the *signed* temporal component cannot make the calibrated simultaneous scalar contractions cancel. The fixture also includes a nonscalar mixed-electric–magnetic matrix where one cross contraction is negative; a positivity rule for arbitrary quadratic probes would be false.

## 4. A genuine compact sequence, with explicit limits and no inference about physical running

Take a=1/m. At each m consider finitely many integer temporal displacements in the range ceil(sqrt(m)) through m² on the temporal axis, and their fixed stencil slots. Choose a large open box containing them so that the finite Gaussian **quadratic covariances** all approximate the corresponding infinite-lattice values within \(a^9\); the projection convergence and Wick polynomial continuity above allows this. Next take a common β_m large enough that for this exact box all the compact β_m²-rescaled covariances differ from those Gaussian covariances by at most \(a^9\). The fixed-box theorem allows β_m also above any chosen lower bound tending to infinity. This does not bound which value suffices. For every fixed T>0 use nearest lattice distance, in that range eventually. By the exact first identity the same compact sequence obeys
\[
 \lim_{m\to\infty} a^{-8}\beta_m^2
 \mathrm{Cov}_{W,\mathrm{open}}(P_x\Psi_x,P_{y(T)}\Psi_{y(T)})
   =\frac{36\,c_\Psi^2}{\pi^4T^8}.
\]
One can replace β_m² a^−8 by the ratio to the same covariance at fixed T_0>0: the ratio tends to \((T_0/T)^8\), with a genuinely nonzero denominator eventually. Any common nonzero scalar multiplication of the literal finite stencil cancels there. Subtracting the value at \(T+\Delta\) on the same sequence gives a positive difference asymptotic to \(8\Delta(36c_\Psi^2/\pi^4)T^{-9}\); the limits take m first and then T large. This does not equate β_m with the native terminal multiplier, identify a physical Hamiltonian from the Euclidean reference test or establish any physical positive or negative threshold. The sequence uses open boundaries and chooses β after box size. It is not a competitor for the mandated fixed-period logarithmic coupling limit and gives no lower bound there or on the native invariant-mass inverse moment. Its use is to rule out a uniform massive conclusion based on fixed-cell integration, exact conditional innovation cancellation or the signed scalar stenciling, without a new interacting estimate sensitive to the physical running and exterior dynamics.

[Arithmetic verifier](verify-native-wilson-weak-coupling-diagonal.mjs): 6,669 exact Green recurrences, 7,410 contact identities, 9,216 constant-symbol compression entries, 256 distinct signed Wick contractions and one nonscalar negative control; independent-scale quadrature matches the analytic coefficient in the stated numerical tolerance. The first numerical attempt used 0.00012 rather than the observed finite-n 0.00012426 residual at n=64; corrected the tolerance transparently and added n=128 at a stricter 0.00004. No numerical result is needed for the proofs or used as a compact-ensemble simulation. Separate mathematical referee pending. No schedule, production, frozen manuscript, gap or originality claim.
