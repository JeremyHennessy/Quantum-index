# Actual aggregate kinetic compression preserves smooth native Bohr windows at all common energies

December 9 UTC · Track A C/D1. The [geometric endpoint comparison](2026-12-09-native-bohr-both-endpoints.md) preserves the native hard band after cutting its two **original** energy-basis amplitudes. Here the energy basis and Bohr frequencies themselves may change: an actual finite-rank Wilson kinetic compression is substituted in two integer propagation arcs. The complete signed native packet is preserved, the compressed measure stays positive, and the comparison has no absolute common-energy cutoff, no shorter partition function and no raw coincident-source envelope. The estimate is absolute and smooth-frequency, not a bound on the surviving low-frequency mass.

## 1. An actual defect paid by the original period

Let `A=T/\Lambda`, `\Lambda=\|T\|`, be the true positive isotropic SU(2) site transfer, `N>4h` whole steps, `Z=\operatorname{Tr}A^N`, and `z_1=Z^{1/N}`. Use the same native signed `h`-step self-adjoint source packet `P=A^g M A^g` as in the endpoint comparison (with `g≥1`; the inner packet `M` retains positive physical clearance for the reflected four-copy source test below). Set `m=h−2g`. On a whole spatial slice of `k` links, let `Q` delete total actual kinetic label cost `\sum_e n_e(n_e+2)/(\beta+n_e+1) > L_* k` for fixed sufficiently large `L_*`. Put
\[
 B=R^*(1-Q)R/\Lambda,\quad T=R^*R,\quad 0\le B\le A,\qquad
 \|A-B\|_{S_N}\le \epsilon z_1,\quad \epsilon\le e^{-c k}.
\]
These are the actual [joint midpoint cutoff](2026-12-02-actual-aggregate-kinetic-cut-through-physical-gaps.md) and [positive high-electric estimate](2026-12-02-actual-positive-kinetic-midpoint-electric-tail.md). The stronger-action comparison in their proof uses the same unnormalized period and a positive pointwise majorant; **B itself need not be a nonnegative position kernel**. One must not import the pointwise relative-defect/path comparison of the [older positive polynomial grid](2026-12-06-native-original-period-schatten-bohr-comparison.md). Finite rank of B and preservation of the ordered bounded physical spectrum are inherited from the actual joint cutoff; the new obligation here is the signed smooth-window weight at arbitrarily high common energies.

## 2. Exact repartition of the two arcs, including odd periods

Take Fourier convention `f(\omega)=\int e^{it\omega}\widehat f(t)\,dt` and allow the **full signed frequency axis**, with positive spectral mass. For `\tau=t/a`, the original characteristic numerator is exactly
\[
 \operatorname{Tr}\{ A^{N-2h+2g+i\tau} M A^{2g-i\tau} M\}.
\]
Indeed a matrix term has phase `e^{it(E_j-E_i)}` and weight `Z^{-1}\lambda_i^{N-2h}|P_{ij}|^2`. Both endpoint energies are summed with no ceiling. Let `\ell=N/4-m`, `e=N/2-\lfloor N/2\rfloor`, and take the native pad only from the long arc:
\[
 W=A^\ell M,\quad W_e=A^{e/2}W,\quad
 u=\lfloor N/2\rfloor-2g,\quad v=2g,\quad p=\frac{N}{N/4+e/2}.
\]
Then the exact expression is `\operatorname{Tr}(A^{u+i\tau} W_e A^{v-i\tau}W_e^*)`, with `u,v≥2g` and `u+v+2N/p=N`. In the original trace the two heads have consumed exactly `2\ell+e` from the long arc. Odd N only changes the power in **untouched** A padding. Only the two actual integer arcs `u,v` are compressed; no assumed realization of a fractional B step or equality in the original source-free block outside those arcs is needed.

Let `J=\|W\|_{S_4}/Z^{1/4}`. Then `\|W_e\|_{S_p}\le J Z^{1/p}` by the exact native power allocation. Write `C=M M^*`; in the true A eigenbasis
\[
 J^4\le Z^{-1}\operatorname{Tr}\{ C^2 A^{4\ell}\}
\]
by symmetric arithmetic-geometric mean. This is the [original-period four-copy budget](2026-12-03-actual-complete-cut-source-weighted-rare-midpoint.md): four compact copy/reflection packets with strictly separated supports and one real remainder of length `4\ell=N-4m`, not a growing-separation limit of a four-mark test or a shorter heat trace. Under the assessed all-separated-test premise it is bounded on the admitted fixed-period mesh tail; the compact profile also has the prescribed subsequent large-period limit. Only the genuine geometric placement with that clearance is claimed.

For B keep **exactly** `W_e`, including its A padding and complete M, and use the actual unmarked hybrid companion
\[
 W_0=A^{N/4+e/2},\qquad Z_{\rm hyb}=\operatorname{Tr}(B^u W_0 B^v W_0^*).
\]
Thus setting the path source to one gives precisely this positive normalizer. The compared measure `\nu_B` has masses `Z_{\rm hyb}^{-1}\lambda_i(B)^u\lambda_j(B)^v|(W_e)_{ij}|^2` at `-a^{-1}\log\lambda_j(B)+a^{-1}\log\lambda_i(B)`. This is finite dimensional because only the positive B supports of the two arcs survive. Changing the common reference eigenvalue in both energies leaves their difference alone; zero B eigenvalues contribute no mass. This is a hybrid finite-rank spectral representation, not a new positive classical Wilson path law or a claim of a cheap matrix.

## 3. Smooth comparison with no energy ceiling or amplitude envelope

For real `s` and any integer `w\ge2g` on the clock, apply the [prior divided difference proof](2026-12-06-native-original-period-schatten-bohr-comparison.md#the-real-power-budget-including-the-imaginary-perturbation) to `X=A^g,\ Y=B^g` in the mixed eigenbases. It only needs positive compact operators and `\|X-Y\|_{S_{N/g}}\le g\epsilon z_1^g` by integer telescoping; it does not need pointwise relative kernels at this step. In detail the residual term beyond `x^{1+is}+y^{1+is}` in the divided difference of `x^{2+is}` is `x^{is}\sqrt{xy}\,h_s(\log(x/y))`, where `h_s(r)=(1-e^{-isr})/(2\sinh(r/2))`. Because `r/(2\sinh(r/2))` is in `H^1`, its Fourier transform is in `L^1`, and `\|\widehat h_s\|_1\le C|s|` by integration of modulations. The mixed-eigenbasis identity factors each residual multiplier into two half powers and `X-Y`, so the norm is controlled by Schatten Hölder at real heat cost exactly 2g. At a null leg the residual is zero and the remaining terms agree. Set `s=\tau/g` and telescope the extra real integer powers \(w-2g\). This gives
\[
 \|A^{w+i\tau}-B^{w+i\tau}\|_{S_{N/w}}
       \le Cw\epsilon(1+|\tau|/g)\,Z^{w/N}.
\]
Fractional exponents occur only in the norm allocation and the mixed-basis identity, not in a new probabilistic cut. Each undifferenced factor costs at most `Z^{w/N}`, since \(B\le A\) implies \(\|B\|_{S_N}\le \|A\|_{S_N}\) by min–max. The same real telescoping for `W_0` gives `|Z_{\rm hyb}/Z-1|\le (u+v)\epsilon`; in particular it is positive if \(N\epsilon<1/2\).

Each difference of characteristics with denominator Z is bounded by `C J^2N\epsilon(1+|t|/(ag))` by the exact original clock Hölder bound on the two arcs and the two unchanged insertions. The hybrid numerator has modulus at most `J^2 Z`, so switching to its exact denominator contributes at most `2J^2N\epsilon`. Integration proves
\[
 |\mu_A(f)-\nu_B(f)|\le C J^2\,N\epsilon
       \int (1+|t|/(ag))|\widehat f(t)|\,dt .
\]
At fixed admitted physical spatial volume \(k\asymp a^{-3}\), and for the native \(ag\) bounded below, the error is superpolynomial in the mesh, even for a fixed algebraic narrowing \(\eta=a^\kappa\) of a smooth test template (the Fourier cost is \(O(1+\eta^{-1})\)). This pays an actual compression error at physical resolution, including arbitrarily large **common** endpoint energies, and avoids the shorter spectator heat ratio. It does not estimate the actual compressed measure. The [superclose doublet control](2026-12-06-all-lattice-lags-exact-bohr-nonidentifiability.md) still defeats inverse moments without uniform infrared control. Already a two-level diagonal PSD cutoff can move a positive atom across a sharp closed edge with vanishing perturbation; only smooth tests or explicitly gapped upper/lower brackets are justified. The same approximation is compatible with Maxwell and the existing soft, hidden and neutral cases. No continuum limit, physical inverse-5/2 moment or common mass-gap claim is added.

[Independent fixture](verify-native-kinetic-hybrid-smooth-bohr.mjs): 39,525 exact clock allocations (20,553 odd), 238 mixed-symbol checks, 288 original-trace/normalizer/complex-error scenarios each with noncommuting positive matrices, and 13 hard-edge and 13 null-leg controls. A first numerical sanity test required close raw masses even for the deliberately large 0.1 frequency shift; the actual edge sequence uses shifts at most 0.01. Arithmetic fixtures reproduce branches but do not replace the Schatten proof or constitute a separate referee. No change to the frozen manuscript/readiness.
