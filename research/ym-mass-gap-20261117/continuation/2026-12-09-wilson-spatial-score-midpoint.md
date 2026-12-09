# The bare spatial Wilson score cannot be a bounded wire mark

December 9 UTC · Track A C/D1. The [positive ambient wire laws](2026-12-09-positive-ambient-wilson-wires.md) and [real-time wire test](2026-12-09-wilson-real-time-wire-windows.md) directly cover the bare temporal plaquette. A natural way to include the undifferenced spatial score is a bounded signed read of a positive frame for that same transfer. This is impossible, even at fixed volume and full isotropic coupling and even if the frame is changed. A different **actual kinetic-midpoint** insertion is bounded in such a frame. On the original even Wilson period it approximates the genuine **unscaled** spatial source in every resolved band with root-weight error \(O(\beta^{-1})\), independent of either endpoint energy. That error is not small by itself for the thermally normalized spatial score \(\beta(1-V_p)\). The contact-free full native stress is not identified with the bare score.

## 1. Exact test on physical Gauss singlets at nonzero spatial coupling

On the gauge-invariant slice space of a finite nonaliasing cubic torus take the actual compact \(SU(2)\) positive transfer \(T=MKM\), in the [physical transfer construction](https://bib-pubdb1.desy.de/record/396349). All temporal couplings are the same \(\beta>0\), \(K\) has normalized product eigenvalues \(k_j=I_{j+1}(\beta)/I_1(\beta)\) on each link label, and \(M\) is the full nonzero Wilson spatial half-action, in particular the actual isotropic one. For the real half-trace \(V_p\) of an elementary spatial plaquette \(p\), the genuine symmetric coupling insertion is
\[
 B_p=\left.\frac{d}{ds}e^{sV_p/2}T e^{sV_p/2}\right|_{s=0}=\{V_p,T\}/2 .
\]
This inserts the arithmetic mean of the two endpoint half-traces of the *original* step. A centered or thermally normalized bare score adds a multiple of \(T\) and/or rescales \(B_p\). A time-plaquette action derivative \(M K'_e M\) is another genuine insertion; \(K'_e\) is diagonal on link types with or without a coupling-dependent scalar normalizer.

For **any** continuous or discrete positive frame \(T=\int |F_\omega\rangle\langle F_\omega|d\nu(\omega)\), a bounded signed diagonal read \(B=\int f(\omega)|F_\omega\rangle\langle F_\omega|d\nu(\omega)\), \(\|f\|_\infty\le L\), has
\[
 |\langle x,B y\rangle|\le L\sqrt{\langle x,T x\rangle\langle y,T y\rangle}.
\]
This is scalar Cauchy–Schwarz in the frame, including if \(f\) is complex. No discrete frame, particular wires or pointwise bound on the Wilson kernel is required.

For each highest weight \(j\ge0\), let \(\varphi_j\) be the character \(\chi_j\) of the actual plaquette holonomy. These are orthonormal physical singlets because integrating any free link of this plaquette pushes to probability Haar; their four edge labels are \(j\) and all others zero, so \(K\varphi_j=k_j^4\varphi_j\). The fundamental multiplicity-one fusion \(V_p\varphi_j=(\varphi_{j+1}+\varphi_{j-1})/2\), with the absent term zero at \(j=0\), is exact. Put \(x_j=M^{-1}K^{-1/2}\varphi_j\); this is a legitimate finite-norm vector for every \(j\), with \(\langle x_j,T x_j\rangle=1\). As \(V_p\) commutes with \(M\),
\[
 \langle x_{j+1},B_p x_j\rangle
 =\tfrac14[(k_j/k_{j+1})^2+(k_{j+1}/k_j)^2]
 \ge (j+2)^2/\beta^2 .
\]
The inequality is [DLMF 10.29.1](https://dlmf.nist.gov/10.29.E1), \(I_{j+1}/I_{j+2}=2(j+2)/\beta+I_{j+3}/I_{j+2}\). Thus a bounded diagonal read is impossible. The magnetic \(M\) was not expanded or replaced; its exact congruence cancels in this necessary form test, not in physical propagation. The witness vectors are not claimed thermally typical or near low physical energy.

The same obstruction holds for a real finite sum of spatial insertions with any nonzero coefficient at \(p\), plus arbitrary bare temporal plaquette derivatives and scalar normalizations. The temporal insertions and \(T\) have zero off-diagonal matrix element on these two test vectors. For a different nonaliased spatial face \(q\), choose an edge of \(q\) outside \(p\); its Haar integral against the two character vectors is zero with the other links fixed. The \(q\)-term therefore has zero entry too. This proves noncancellation for the combined *bare* action score, not for every multi-step gauge-invariant polynomial or for the pinned native source. Unbounded diagonal reads, such as the existing temporal count estimator, and nondiagonal frame insertions are outside the no-go.

## 2. A genuine midpoint replacement and its exact deficit

Use the [actual positive kinetic split](2026-12-02-actual-positive-kinetic-midpoint-electric-tail.md). On the physical space \(R=K^{1/2}M=W T^{1/2}\); the polar \(W\) is unitary since \(R\) and \(R^*\) are injective. The new insertion \(\widetilde B_p=R^*V_pR\) marks the exact auxiliary kinetic midpoint by the same literal plaquette half-trace of its links. It is not equal to the site score. It is a bounded read in the positive midpoint frame, obtained from the real smooth feature vectors \(R(z,\cdot)\), with the same one-step unmarked transfer \(R^*R=T\). This uses the already established nonnegative kinetic square-root kernel on the gauge space, not positivity of a fractional power of the fully interacting \(T\).

The exact defect is \(B_p-\widetilde B_p=R^*D_p R\) as a bounded sandwiched form, where on finite simultaneous type vectors
\[
 D_p=\tfrac12(K^{-1/2}V_p K^{1/2}+K^{1/2}V_p K^{-1/2})-V_p.
\]
For an allowed four-link shift with kinetic ratio \(r=K_{\mathbf j+\eta}/K_{\mathbf j}\), the matrix entry of \(V_p\) is multiplied by \(\tfrac12(\sqrt r+1/\sqrt r)-1\). This is the **even** half-dressing defect, not the odd current of the [previous batch](2026-12-09-wilson-full-coupling-local-current.md). In the notation of that result, \(r\in[B_{\mathbf j}^{-1},B_{\mathbf j}]\). Hence the nonnegative scalar multiplier is bounded by \((B_{\mathbf j}-1)^2/2\); once again there are at most \(16\) shift maps with mutually orthogonal images for distinct inputs of a fixed shift. Cauchy–Schwarz and the input norm split give
\[
 \|D_p\phi\|^2 \le4\langle\phi,(B_{\mathbf j}-1)^4\phi\rangle
               \le(C/\beta^2)\langle\phi,(1+S_p)^{16}\phi\rangle .
\]
Here \(S_p=\sum_{e\in p}j_e(j_e+2)/(\beta+j_e+1)\) and the last inequality is the explicit local envelope from the current proof for \(\beta\ge1\). Factorial \(K^{1/2}\) decay on the four affected links makes \(D_p R\) bounded at fixed regulator and allows finite-type approximation in the sandwiched identity. This also establishes that every actual transported eigenvector \(W u_i=R u_i/\sqrt{\lambda_i}\) is in its form domain. No physical-sector cutoff or volume truncation is applied.

For the actual original \(Z=\operatorname{Tr}T^N\), \(\widetilde\rho=(RR^*)^N/Z\), the same [selected four-link electric tail](2026-12-09-wilson-full-coupling-local-current.md#2-pay-the-actual-thermal-form-with-four-link-types) pays the sixteenth power uniformly, since it bounds **all** moments of fixed order by the original \(N\)-step trace on the same unnormalized kernels. Therefore
\[
                  \sum_i (\lambda_i^N/Z)\|D_p W u_i\|^2\le C'/\beta^2.
\]
This comparison explicitly pays the high-type form growth shown in section 1; replacing it by a sup bound would fail.

## 3. Original-period undifferenced band estimate and exact mixed frame

Take even \(N\ge4\), \(m=N/2-1\). For a genuine self-adjoint signed one-step insertion \(B\), in the actual physical \(T\)-basis define
\[
 \nu_B(I)=Z^{-1}\sum_{E_j-E_i\in I}(\lambda_i\lambda_j)^m |B_{ij}|^2.
\]
This is the genuine antipodal spectral weight of the marked step at the unchanged period. The strict positive frequency windows remove precisely the equal-energy block, including all degeneracies; neither endpoint energy is bounded. The root weight on a fixed band is a Hilbert norm. By the exact defect and symmetry,
\[
\begin{split}
 \nu_{B_p-\widetilde B_p}(\mathbb R)
 &= Z^{-1}\sum_{ij}(\lambda_i\lambda_j)^{N/2}
      |\langle W u_i,D_p W u_j\rangle|^2\\
 &\le Z^{-1}\sum_j\lambda_j^N\|D_p W u_j\|^2
 \le C'/\beta^2 .
\end{split}
\]
Arithmetic–geometric mean followed by swapping \(i,j\) gives the first inequality; nonnegative exhaustion justifies the sums. Consequently \(\left|\sqrt{\nu_B(I)}-\sqrt{\nu_{\widetilde B}(I)}\right|\le C\sum_p|v_p|/\beta\) **for every band**, where \(B\) may include actual bare temporal scores left unchanged, and \(\widetilde B\) changes only the spatial sum with coefficients \(v_p\). The estimate also holds for the whole real frequency axis; it does not put an artificial detuning multiplier in front of the mark. For an oriented positive interval bounded above by \(v\), using instead \(\lambda_i^{N-2}\) raises the root-error bound by at most \(\exp((N/2-1)av/2)\); do not silently substitute that denominator-free orientation estimate at increasing period.

The approximate bare scalar **can** enter a single positive experiment on the original clock: give weight \(1/2\) to the already proved genuine wire frame for \(T\), and weight \(1/2\) to the midpoint frame for \(T\), on their disjoint union. Its unmarked frame still sums to \(T\). Give each branch twice its own real mark, so the marked operator is exactly the sum of the unchanged temporal and replacement spatial insertions. For opposite arcs of length \(m\) use the absolute square of the true amplitude through \(T^m\exp(itH)\) between the two feature vectors (with \(H=-a^{-1}\log(T/\lambda_{\max})\)). Inserting the common full frame proves the same original \(Z\) and marginals, as in the [real-time wire proof](2026-12-09-wilson-real-time-wire-windows.md). This includes temporal–spatial cross terms in one law; evaluating separate quadratic forms would lose them. Trace-norm integrability of the genuine temporal polynomial counts is the existing wire estimate, and midpoint read boundedness is literal. The approximate positive law does not purport to replace the exact action or the full native stress.

## 4. Decision and remaining physical obstacle

This separates a real impossibility from a qualified replacement. Bounded score positivity cannot exactly represent even the *bare* time-space scalar score at full coupling. The concrete replacement preserves every fixed frequency band in an absolute **unscaled** sense with controlled high common energies and unchanged period, but after multiplying by \(\beta\) its proven root error is order one; native physical normalization can be harder. It is not permissible to infer a small relative covariance from this estimate, especially in thin bands or for an attenuated Wilson loop. No decay of the surviving neutral contribution, explicit connection to the selected native stress, inverse-5/2 moment or common mass gap is proved. A simple gapped extensive system with independent spectators passes the bound without small full heat trace. The approximate midpoint statement does not rule out Maxwell, log-soft spectra, hidden states or coherent exterior transmission. A genuinely new next step is to test whether the **even midpoint defect**, after the actual native normalization and exact contact removal, has a separately paid field-dependent remainder or a surviving undifferenced neutral term. Do not try another bounded representation of the entire score simply by changing the positive frame.

[Verification](verify-wilson-spatial-score-midpoint.mjs): 6,384 exact Haar and fusion identities; 2,268 exact dressing forms; 18,144 same-period comparisons; 11,340 mixture-frame marginal/normalization checks; 6,192 local envelope checks. This is arithmetic alongside an analytic Wilson proof and explicit comparators, not a simulation of the interacting spectrum or an external peer review.
