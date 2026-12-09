# Same-period positive wire measures resolve low physical Bohr frequencies

December 9 UTC · Track A C/D1. Instead of deleting loops to reduce the auxiliary count noise, insert the **physical real-time phase** in the [positive ambient two-seam Wilson frame](2026-12-09-positive-ambient-wilson-wires.md). Opposite Euclidean arcs of the same original period then give a genuine positive joint wire law at each real time. Its low-frequency average and its exact zero-frequency projection are positive, with identical marginals. A signed difference of their two-mark responses extracts only *positive, small physical energy differences* of the original bare temporal plaquette source. Source-weighted finite real-time truncation costs the original physical fluctuation, not the large count variance or a different partition trace. This does not yet bound the weight as the frequency cutoff goes to zero in the prescribed physical limits.

## 1. The exact real-time deformation of the positive same-period frame

Use a compatible finite compact isotropic SU(2) Wilson torus with \(N=2(p+1)\) temporal steps, \(p\ge1\), spatial lattice spacing \(a>0\) taken equal to temporal spacing. The geometric Wilson construction and its physical positivity are classical; see [Lüscher](https://doi.org/10.1007/BF01614090). On the physical slice pass from the actual \(T\) to \(A=T/\|T\|\), and let \(Z=\Tr A^N\). The frame from the earlier note is
\[
 A=\sum_\omega b_\omega|F_\omega\rangle\langle F_\omega|,\quad
 b_\omega\ge0,\quad
 \rho(\omega)=b_\omega\langle F_\omega,A^{N-1}F_\omega\rangle/Z .
\]
Here \(b_\omega\) includes the scalar vacuum normalization; all \(F_\omega\) may be chosen real because they are spatial Wilson loop products with their usual real magnetic half-weight. Their dependence on \(\omega\) and the exact gauge projection are unchanged. The positive spectrum is \(\lambda_i=e^{-a E_i}\), with real basis in each eigenspace. If treating a zero kernel abstractly, imaginary powers can be taken as zero there in this expression, since the positive powers \(p\) eliminate it. The true compact finite Wilson transfer is strictly positive on the physical space.

For any real \(t\) set
\[
 P_t(\omega,\eta)
 =\frac{b_\omega b_\eta}{Z}
  \left|\left\langle F_\omega,A^{p+it/a}F_\eta\right\rangle\right|^2 .
                                                               \tag{1}
\]
All entries are nonnegative and the matrix is symmetric (the transfer is represented by a real symmetric kernel; its complex powers are symmetric under transpose). Summing one coordinate uses the **original** frame on that seam:
\[
 \sum_\eta b_\eta\big|\langle F_\omega,A^{p+it/a}F_\eta\rangle\big|^2
 =\langle F_\omega,A^{2p+1}F_\omega\rangle .
\]
Thus every \(P_t\) is a normalized joint probability with the same marginal \(\rho\), and the total remains \(\Tr A^{2p+2}\), not a shorter or longer heat trace. The proof uses an actual physical time phase, not \(t\) steps of a wire update chain. The joint law is positive even when the corresponding time-dependent bilinear form on functions is not positive semidefinite. For example a swap insertion with nonzero Bohr frequency gives a cosine, which can be negative. The exact center selection \(q(\omega)=q(\eta)\) is preserved at all \(t\) because \(A\) and its powers commute with the original center symmetries.

For real marks \(f,g\) with the requisite weighted sums let \(B_f=\sum_\omega b_\omega f(\omega)|F_\omega\rangle\langle F_\omega|\). The statement first holds for finite bounded insertions, and in particular for the bare signed packet \(f_v=\sum_e v_e(\beta-m_e)\) by absolute trace-norm convergence of the polynomially marked series. At \(t=0\) this is the actual Wilson one-step insertion for \(Q_v=\sum_e v_e\beta(1-\Re P_e)\). For \(f=f_v-E_\rho f_v\) it remains the original globally centered insertion, \(B_f=B_{f_v}-(E_\rho f_v)A\). The spectral expansion of (1) gives
\[
 \sum_{\omega,\eta}f(\omega)P_t(\omega,\eta)g(\eta)
 =\frac1Z\sum_{i,j}(\lambda_i\lambda_j)^p (B_f)_{ij}(B_g)_{ji}
                         e^{it(E_j-E_i)} .                      \tag{2}
\]
The sign convention on \(t\) can be reversed (the paired form is real and even). For equal marks this is the cosine/characteristic transform of a **positive physical Bohr measure** \(\nu_f\). It includes all common endpoint energies with the full original period. This is distinct from the [native smooth-window compression comparison](2026-12-09-native-kinetic-hybrid-smooth-bohr.md): here we do not truncate or change propagation and the frame covers only the one-seam temporal plaquette insertion, not its complete native stress source.

## 2. A normalized low-frequency probability and an exact plateau probability

For \(\epsilon>0\) average (1) against
\[
 w_\epsilon(t)=\frac{1-\cos(\epsilon t)}{\pi\epsilon t^2},\qquad
 \int_{\mathbb R} e^{it\omega}w_\epsilon(t)\,dt
       =\left(1-\frac{|\omega|}{\epsilon}\right)_+ .
\]
The continuous value at zero is used. The Fourier identity follows directly by convolving two frequency indicators of length \(\epsilon\) and inverting; in particular the time weight is nonnegative and integrates to one. Call the resulting joint law \(P_{\le\epsilon}\). Also take the real-time Cesàro mean over \([-R,R]\) and send \(R\to\infty\) **at this fixed lattice**. Equivalently write the pointwise limit
\[
 P_{=0}(\omega,\eta)=\frac{b_\omega b_\eta}{Z}
   \sum_{\lambda>0}\lambda^{2p}
       |\langle F_\omega,E_\lambda F_\eta\rangle|^2.              \tag{3}
\]
Here \(E_\lambda\) is the full spectral projection, not an arbitrary rank-one splitting of a degenerate eigenspace. Formula (3) follows by grouping the absolutely summable scalar spectral coefficients of the amplitude and averaging cross terms. It has the same \(\rho\)-marginal directly by inserting \(\sum b_\eta |F_\eta\rangle\langle F_\eta|=A\); thus no lost mass is hidden in Cesàro passage. For polynomially marked insertions, (2) and its weighted time averages follow also by absolute convergence, e.g. the coefficient majorant is the Hilbert–Schmidt Cauchy bound of the two marked operators dressed by \(A^{p/2}\).

Write \(D_\epsilon=P_{\le\epsilon}-P_{=0}\) as a bilinear form on wire functions. The two probabilities are individually nonnegative; their difference need not be nonnegative entrywise. By (2)–(3)
\[
 D_\epsilon(f,f)
  =\int_{0<|\omega|<\epsilon}(1-|\omega|/\epsilon)\,\nu_f(d\omega)
  \ \ge0,\qquad
 \nu_f\{0<|\omega|\le\epsilon/2\}\le2D_\epsilon(f,f).              \tag{4}
\]
Conversely \(D_\epsilon(f,f)\le\nu_f\{0<|\omega|<\epsilon\}\). Thus the filtered form is positive semidefinite, with mixed-mark Cauchy–Schwarz, despite its signed entries. The zero-frequency subtraction is complete (vacuum and all degenerate excited equal-energy blocks). The fixed marginal also kills all global constants; since both laws pair along identical center labels, the difference kills all class-indicator functions, including the persistent between-class mean term. Consequently one may use class-centered \(f\) in (4) **without paying a global auxiliary wire gap or assuming the class probabilities small**. This subtraction still leaves arbitrarily small positive differences in any sector. Those, not parity mixing, are the actual unresolved target.

## 3. Finite real-time truncation paid in physical, not count, units

Let \(P_{\le\epsilon,R}\) average over \(|t|\le R\) with the weight \(w_\epsilon\) renormalized there. It is still a positive coupling with marginal \(\rho\) (this renormalized finite cutoff need not be a positive spectral filter). For a real signed **bare temporal** packet \(f=f_v-E_\rho f_v\), \(|C_f(t)|\le\nu_f(\mathbb R)=C_f(0)\). At \(t=0\) the positive frame is the exact two opposite Wilson seams, and the underlying bare plaquette price marks are distinct spacetime plaquettes. Their exact periodic connected equality then gives by physical Cauchy–Schwarz
\[
 \nu_f(\mathbb R)
   = \operatorname{Cov}_W(Q_v(0),Q_v(p+1))
   \le \operatorname{Var}_W(Q_v(0))
   \le C\|v\|_1^2 .
\]
The last constant is uniform on the compatible original tori with \(\log(2+\beta)/N\) bounded by the [unshifted Wilson plaquette moment](manuscript-partial-color/MIDPOINT-ACTION-PROOF-2026-12-03.md#1-uniform-marked-wilson-moment-at-unshifted-lattice-times), and \(v\) carries the actual deterministic normalization. There are no raw count moments on the right. For two signed packets use the spectral coefficient Cauchy–Schwarz bound \(|C_{f,g}(t)|\le C\|v\|_1\|w\|_1\). Since \(\int_{|t|>R}w_\epsilon(t)\,dt\le4/(\pi\epsilon R)\), one obtains the explicit normalized truncation error
\[
 \left|\sum f(\omega)[P_{\le\epsilon}-P_{\le\epsilon,R}](\omega,\eta)g(\eta)\right|
       \le \frac{8C}{\pi\epsilon R}\|v\|_1\|w\|_1 .              \tag{5}
\]
No common-energy cutoff, truncated heat tail or bound on a growing-volume partition ratio is used. Inequality (5) concerns only the finite real-time **filtered** integral; approximating the exact plateau by finite-time averaging uniformly in the regulator would circularly require control of near-degenerate gaps. The formula retains the plateau (3) exactly, rather than treating \(\epsilon>0\) as a gap.

## 4. Exact nonimplication and scope

A positive joint wire law at every time cannot be used to assert unsigned decay or an auxiliary relaxation rate. Even after removing all exact zero and center terms, positive near-zero measures can have any small-frequency masses allowed by the physical source (e.g. fixed mass on differences tending to zero, Maxwell-type gapless continua, or logarithmically improved soft weight). The finite-lattice \(D_\epsilon\to0\) says nothing uniform in refinement/volume. The estimate (5) makes a resolved-frequency diagnostic possible without amplifying count noise but needs times of order at least \(1/\epsilon\); it delivers no inverse-5/2 bound for the complete normalized stress source. One needs a genuinely new uniform bound on (4) or on the appropriate subtraction of normalized two-marker amplitudes. Other Euclidean placements and multi-step stress insertions do not automatically share the rank-one wire factorization.

[Checks](verify-wilson-real-time-wire-windows.mjs) check 144 normalized laws, 2736 exact marginals, 26080 exact independent complex amplitude squares, 192 filtered coefficient checks and 64 center-constant annihilations, including 48 signed plateau-subtracted arrays, negative dynamic correlations, signed plateau-subtracted entries and a finite-dimensional near-zero obstruction. These are finite algebra checks, not a numerical Wilson spectrum or external referee review.
