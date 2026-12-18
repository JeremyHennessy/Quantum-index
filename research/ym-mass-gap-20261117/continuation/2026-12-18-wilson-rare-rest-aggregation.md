# The rare Wilson patch bound aggregates at exact rest without a volume factor

December 18, 2026 UTC · Track A A3/D1 · actual compact SU(2) Hamiltonian, ordered continuous time, fixed mesh and original finite Gibbs period. This controls an exceptional part of the normalized homogeneous source, not the remaining ordinary part.

## 1. Local split without altering the law

Use \(H=a\sum L^2+\kappa W\), \(a=1/(2\kappa)\), on the original periodic Gauss sector and original physical Gibbs state \(\rho_{\mathcal B}\). Let \(M_x\) be the standard bounded magnetic cell in the [exact rest-cell identity](2026-12-18-wilson-two-packet-exact-momentum.md), with any specified common source calibration included in \(M_x\). Fix one size-bounded active patch and its translates, and let \(D_x\) be its actual magnetic excess including the inactive stencil. Different translates can overlap: the input below uses only the **single-patch** consequence of the [thermal trace estimate](2026-12-18-wilson-local-thermal-excess.md) on each translate. Write \(q\in(0,1]\) for its explicit, volume-uniform upper bound on \({\rm Tr}\rho\,1_{\{D_x\ge\tau\}}\), \(\tau>0\) fixed. At fixed \(\mathcal B\) and large \(\kappa\) one may use \(q=e^{-c_{\mathcal B,\tau}\kappa}\) for a fixed stencil.

Because the fixed-stencil \(D_x\) is Lipschitz, first approximate it uniformly within \(\tau/4\) by a smooth function on the finite product of link groups. Haar-average under the full gauge action on the stencil vertices; it preserves the approximation bound, smoothness and support on the same links. Choose a smooth cutoff of the resulting scalar which is zero through \(5\tau/4\), one above \(7\tau/4\), with values in \([0,1]\). Call it \(\chi_x\); thus it vanishes for \(D_x\le\tau\) and equals one for \(D_x\ge2\tau\). Translate a single fixed cutoff. Neither smoothing derivatives nor support depend on volume, coupling, temperature or spectral resolution. Let \(R_x=M_x\chi_x\), \(O_x=M_x(1-\chi_x)\). These are gauge-invariant smooth magnetic multipliers, and \(R_x+O_x=M_x\) as operators. For a common scale \(M\) controlling cell amplitude and the finitely many Fourier/derivative norms below, we have
\[
 \operatorname{Tr}(\rho R_x^2)\le M^2 q .
\]
No exterior law is replaced and no thermal energy is projected out.

## 2. The original Wilson cone applies to the smooth cutoff itself

The [all-spin force cone](2026-12-17-wilson-all-distance-magnetic-cone.md) bounds \([\alpha_t(X_e),B]\) for smooth local \(B\), with initial data given by its bounded first invariant derivatives. To apply it with a *cutoff* in the evolved endpoint, extend the smooth cylinder function on \((S^3)^k\) to a smooth compactly supported ambient function of its finitely many real quaternion coordinates (radial tubular projection and smooth compact cutoff). Its Fourier transform has finite first absolute moment; the constant is fixed for the cutoff, with the magnetic/common calibration retained as \(M\). For jointly commuting coordinate multipliers \(X\), write it by Fourier inversion. They remain commuting under \(\alpha_t\); Duhamel's exponential identity gives
\[
 \|[e^{i\sum\xi_j \alpha_t(X_j)},B]\|
 \le\sum_j|\xi_j|\ \|[\alpha_t(X_j),B]\|.
\]
This proves the same cone for \([R_0,\alpha_t(R_x)]\), with prefactor \(CM^2 a|t|\) and exponent \(-\mu d(0,x)+v|t|\), \(v=C_\mu\sqrt{a\kappa}=O(1)\). The fixed stencil radius is absorbed into \(C\). This proof would not allow directly inserting a discontinuous indicator. The general [bounded-interaction locality theorem](https://arxiv.org/abs/1810.02428) gives useful background, but its magnetic interaction norm alone would not pay this coupling-uniform speed. Bounds are first in the upstairs Hilbert space and then restrict to the invariant physical space.

## 3. Positive thermal Gram and finite propagation give the volume-uniform bound

Let \(h_\eta(\omega)=(\omega/\eta)\operatorname{sinc}(\omega/(4m\eta))^{2m}\), \(m\ge5\), as in the [diagonal-to-rest test](2026-12-17-wilson-diagonal-to-rest-maxwell-sharp.md). Its odd time kernel has uniformly bounded \(L^1\) norm, support in \(|t|\le1/(2\eta)\), and its positive lobe is bounded below on \([\eta,2\eta]\). The finite Gibbs cross form obtained by integrals of the odd commutator has the positive-energy Gram weights
\[
 Z^{-1} e^{-\mathcal B E_i}(1-e^{-\mathcal B\omega})h_\eta(\omega)
 \quad\text{for }\omega=E_j-E_i>0.
\]
Equivalently use the real symmetric part; all observables here are selfadjoint and the real part gives the cosine-symmetrized cross entry, which suffices for the rest sum. To see it directly, pair the two ordered eigenvalue terms in the trace of the commutator and integrate the odd time kernel; the real part of the product of matrix entries remains. This form is positive on all real linear combinations, so signed cross entries are bounded in absolute value by the diagonal after translation. Perfectly stationary blocks are invisible. Since both \(\sup_{\omega>0}h_\eta(\omega)\) and \(\sup_{\omega>0}(\omega/\eta)h_\eta(\omega)\) are finite uniformly in \(\eta\), the diagonal bound for \(R_x\) is
\[
 C_m M^2 d_\eta,\qquad d_\eta=q\min(1,\mathcal B\eta).
\]
The second factor follows directly from detailed balance **inside the positive form** and is retained even for rare fields. It is not a conjectured extra physical power.

At exact rest let \(\mathscr R=V^{-1/2}\sum_xR_x\). Inside graph radius \(L\), summing the Gram bound costs at most \(CM^2(1+L)^3 d_\eta\). Outside the radius the signed thermal kernel is bounded by the integrated commutator cone, regardless of any correlated thermal means. Uniformly over tori, the number of sites in a distance shell is at most the corresponding cubic bound up to fixed constants (one can instead use a minimum-image cubic norm with fixed conversion). Thus for \(0<\eta\le1\),
\[
 \mathcal Q_\eta(\mathscr R)
 \le CM^2\left[(1+L)^3d_\eta+
 (a/\eta)(1+L)^2 e^{-\mu' L+C'/\eta}\right].
\]
Pick \(L=\lceil C_0(1+\eta^{-1}+\log(1/d_\eta))\rceil\), with \(C_0\) large enough and \(\kappa\ge1\). The second term then costs at most \(CM^2 d_\eta\) times the same cubic factor (absorb the polynomial using spare exponent). No condition on the size of the full torus: if the radius exhausts it, the tail is empty. The bounded positive lobe proves the identical upper bound on the exact positive commutator shell. For the **original forward** shell divide by \(1-e^{-\mathcal B\eta}\); this cancels the corresponding order of \(\min(1,\mathcal B\eta)\). In particular
\[
 \nu_{\mathscr R,\mathcal B}([\eta,2\eta])
 \le C M^2 q\,[1+\eta^{-1}+\log(1/d_\eta)]^3 ,
\]
with all common energies retained and **no ambient-volume factor**.

Because the original rest stress is a known multiple of the homogeneous magnetic mark plus a stationary Hamiltonian term in these units, the nonzero-frequency comparison for the complete unchanged source is obtained by the same multiple and the triangle inequality for square roots of the common forward-shell quadratic form. Thus the difference between the square roots for the uncut magnetic mark and its ordinary part is at most the square root of the displayed bound. The mixed term has not been discarded or assumed positive. Actual physical renormalization and clock factors, if applied, must multiply this exact comparison rather than be set to one.

## 4. Exact scope and falsification

The localized bound is useful at fixed resolution even when ambient volume is arbitrarily large and the global Gibbs heat trace is extensive. It does not use independence, so common rare episodes do not invalidate it. By contrast, a naive static estimate for \(V^{-1/2}\sum_xR_x\) from single-site smallness costs \(Vq\): identical rare indicators give exactly this obstruction for the unconnected square. The thermal commutator locality is the additional input. The result has no fixed-\(\kappa\) summable gain as \(\eta\downarrow0\); its upper bound instead allows a cubic growth in inverse resolution. At weak coupling with \(\kappa\) only logarithmic in inverse mesh, the displayed \(q\) may or may not beat physical source scaling and the propagation-volume cost; no rate is assumed. The finite-period single-patch input does not automatically persist at a period diverging in lattice units. This rules out using the result as an inverse-fifth or physical-scale argument without additional information.

Ordinary near-minimizers, exterior-conditioned means, Maxwell transverse pairs, logarithmically soft spectra and hidden neutral levels may still carry the complete low-energy signal. This estimate says nothing about that signal and is not a mass-gap theorem. **Next decisive question:** can an interacting signed estimate on \(O_x\), with the correlated exterior contribution present, supply the gain over the Maxwell benchmark?

[Check script](verify-wilson-rare-rest-aggregation-2026-12-18.mjs): 25,788 checks of exact finite Gibbs weight identities and inequalities, torus near counts and geometric tail allocation. Finite numerical checks do not prove the full operator comparison; the smooth functional-calculus and thermal Gram arguments are supplied above.
