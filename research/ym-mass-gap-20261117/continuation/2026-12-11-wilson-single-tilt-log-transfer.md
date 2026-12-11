# Paying the actual Wilson log-transfer change at one spatial tilt, not two

December 11, 2026 UTC · Track A D1 · base 6fa51ee608b00ba8ca9517e389b48394116c6f95.

**Result.** The magnetic log-transfer error in the original signed one-step comparison has a different quadratic budget. The two exponential moments of an exact spectral overlap law equal the original Wilson **single** site tilts, not the failed doubled tilt. The resulting bound also retains independently chosen original energy bands at both ends, including hot states. A compact Bianchi redistribution followed by the true Wilson chessboard comparison pays these moments uniformly for one spatial face, and linearly in support for compatible collection of faces or a whole spatial slice. No expansion in the magnetic change, no changed thermal period, no inverse heat applied to a source, and no assumption of small ordinary field variation is required. The estimate bounds the actual logarithmic component; it is not a small-frequency or full stress estimate.

## 1. An exact two-spectrum probability law in the original heat state

Use the genuine positive site transfer \(T\) on its compact Gauss-invariant support and original \(N\)-step state \(\omega_N(C)=\operatorname{Tr}(T^N C)/Z\), \(Z=\operatorname{Tr}T^N\). For a bounded real gauge-invariant spatial multiplier \(W\), let
\[
 B=e^{-W},\quad X=T^{1/2}BT^{1/2},\quad Y=\log X-\log T .
\]
The [magnetic polar correspondence](2026-12-11-wilson-log-kinetic-magnetic-remainder.md#1-keep-the-original-transfer-and-the-physical-polar-map) identifies \(\log X\) here with the deleted-spatial-weight log in the actual site coordinates. \(W\) may be arbitrary bounded on the assessed finite lattice. In particular this does not identify the interpolation as the literal full Wilson stress. The sandwich \(e^{-\|W\|}T\preceq X\preceq e^{\|W\|}T\) and operator monotonicity of log give common logarithmic forms and a bounded self-adjoint difference. After scaling both transfers by a common constant their negative logarithms are nonnegative and the bounded form difference gives common operator domain; an original \(T\)-eigenvector is in that domain. All uses of infinite-dimensional spectral sums below can instead be proved by nonnegative monotone limits of diagonal terms.

Write \(T u_i=t_i u_i\), \(X v_j=x_jv_j\). The positive table
\[
 m_{ij}=t_i^N|\langle v_j,u_i\rangle|^2/Z,\qquad
 \xi_{ij}=\log x_j-\log t_i
\]
has total mass one. It is the usual two-basis spectral overlap construction (cf. [Nussbaum–Szkoła, the two distributions in §2](https://arxiv.org/abs/quant-ph/0607216)), used here with unnormalized transfer eigenvalues in the log. It is **not** the joint spectrum of two noncommuting operators or a stochastic auxiliary clock.

For every fixed \(i\), the conditional second moment of \(\xi\) equals \(\|Y u_i\|^2\). The positive and negative conditional exponential moments are exactly
\[
 \sum_j|\langle v_j,u_i\rangle|^2 e^{\xi_{ij}}
  =\langle u_i,B u_i\rangle,\qquad
 \sum_j|\langle v_j,u_i\rangle|^2 e^{-\xi_{ij}}
  =\langle u_i,B^{-1} u_i\rangle .
\]
The first identity is direct. For the second, \(B^{1/2}T^{1/2}=U X^{1/2}\) with unitary \(U\) (injectivity and dense ranges). Taking adjoints shows \(X^{-1/2}T^{1/2}=U^*B^{-1/2}\) as a bounded form extension. This establishes the conditional inverse moment by positive spectral summation. There is no separately applied unbounded inverse transfer. The scalar inequality \(x^2\le e^x+e^{-x}-2\) now yields the exact pinched estimate
\[
 \langle u_i,Y^2 u_i\rangle\le \langle u_i,C_W u_i\rangle,\qquad
 C_W=e^W+e^{-W}-2I .
 \tag{1}
\]
It holds on any eigenspace, including degeneracies, because any vector in it can be included in an eigenbasis. **It is not** the generally false unpinched form \(Y^2\preceq C_W\).

## 2. Share the genuine blanks without dropping common energies

Fix \(\lambda,\rho\ge0\) with \(2(\lambda+\rho)=N\), including actual half-powers of the marked step. Let \(I,J\) be any selected sets of original \(T\)-energies, with projections \(\Pi_I,\Pi_J\), and let \(\mathcal S\) be any further contraction by an entry mask supported on those rows and columns (e.g. actual Bohr or allowed momentum restriction in a simultaneous basis). Put \(A_I=\omega_N(\Pi_I C_W)\), \(A_J=\omega_N(\Pi_J C_W)\), nonnegative by (1) or positivity of the traces. Scalar Hölder over the exact matrix entries and \(Y=Y^*\) give
\[
 \begin{split}
 Z^{-1}\|\mathcal S(\Pi_I T^\lambda Y T^\rho\Pi_J)\|_2^2
 &\le
   \left(Z^{-1}\sum_{i\in I,j\in J}t_i^N|Y_{ij}|^2\right)^{2\lambda/N}
   \left(Z^{-1}\sum_{i\in I,j\in J}t_j^N|Y_{ij}|^2\right)^{2\rho/N}\\
 &\le A_I^{2\lambda/N}A_J^{2\rho/N}.
 \end{split}\tag{2}
\]
At endpoints omit the factor with zero exponent. In particular the squared full packet cost is at most \(\omega_N(C_W)\), with the \(\omega_N\) of the **unaltered** Wilson transfer. The sets \(I,J\) need not be low and no partition from another period is used. For zero-frequency-free comparisons a scalar center can be subtracted from \(W\) (it adds only a scalar to \(Y\)). Both sides of (2) preserve which energy bands were selected. This is an envelope for the actual signed logarithmic operator, not for the full time-space signed stress.

For large support, an alternative to spending the right side of (1) as a raw second moment is to use the exact two exponential moments of \(\xi\) to tail-bound \(|\xi|\) and then integrate its **square**. This retains a logarithm of the tilt budget. The normalization, asymmetric blank placement and eligible masks remain exactly the same.

**Why an original spectral projection matters.** Take \(T=\mathrm{diag}(1,r)\) with \(0<r<1\) and \(W=\epsilon|v\rangle\langle v|\) for \(v=(1,1)/\sqrt2\). Then \(C_W\) kills \(u=(1,-1)/\sqrt2\). The derivative at \(\epsilon=0\), from the [relative log derivative](2026-12-11-wilson-log-kinetic-magnetic-remainder.md#2-a-signed-logarithm-inequality-at-arbitrary-magnetic-strength), is \(-\Phi_{\log T}(|v\rangle\langle v|)\), whose \(u\)-eigenvalue is \(-[1-f(\log r)]/2\ne0\) with \(f(x)=x/(2\sinh(x/2))\). Thus \(Y u\ne0\) for small nonzero \(\epsilon\). The result cannot be inserted into the old cutoff argument as a replacement Loewner form.

## 3. Paying a true once-tilted spatial Wilson source

Use the [uniform periodic Wilson partition doubling bound](manuscript-partial-color/PERIODIC-WINDING-COMMUTATOR-DOUBLING-2026-12-10.md) and the [original Wilson slab dissemination](manuscript-partial-color/MIDPOINT-ACTION-PROOF-2026-12-03.md#1-uniform-marked-wilson-moment-at-unshifted-lattice-times), with the [positive transfer convention](https://bib-pubdb1.desy.de/record/396349). Work on nonaliasing rectangular tori with side lengths multiples of \(2b\), \(b\) fixed sufficiently large for the declared tile interior. The upper partition ratio at any fixed coupling fraction \(c>0\) follows from finitely many doublings and monotonicity; if a final reduced coupling is below one, the finite \(\beta\) case follows directly from \(0\le S\le12V_4\). Thus \(\log[Z(c\beta)/Z(\beta)]\le C_c V_4\). We use the same group and same torus on both sides. No claim is made for a box or an unqualified tiling with an altered boundary action.

**One plaquette, or marked cells with their own interior halos.** For \(D_p=1-\tfrac12\operatorname{ReTr}U_p\), a true elementary cube boundary gives \(D_p\le5\sum_{q\in\mathrm{cube},q\ne p}D_q\): multiply the other five appropriately conjugated oriented faces to recover the inverse sixth and apply the bi-invariant chord triangle and Cauchy–Schwarz, with chord squared \(2D\). This is the compact cube identity used in [the original force contact calculation](2026-12-08-compact-wilson-covariant-gradient-contact-reduction.md#exact-operators-and-cube-closure), without a small-field condition. Each face of a nonaliasing four-dimensional torus touches four cubes (two normal directions, two sides). Their other five face sets are pairwise distinct. Writing their union as \(H_p\) gives \(\sum_{q\in H_p}D_q\ge(4/5)D_p\). In particular
\[
 \tfrac32 D_p\le\tfrac56\bigl(D_p+\sum_{q\in H_p}D_q\bigr).
 \tag{3}
\]
Place \(p\) and its halo strictly inside a single \(b\)-tile. More generally take \(m\ge1\) selected spatial plaquettes in distinct cells of one declared compatible tiled grid, with their respective halos each strictly inside its own cell. Disseminate each occupied tile exactly as in the original even-slab Hölder proof; unoccupied tiles contribute one. For any fully disseminated occupation type the reflected halo contributions are distinct and (3) means their coefficient stays at most \(5/6\) of the corresponding true action, hence the biased partition is bounded by \(Z(\beta/6)\). The tile-count reciprocal in Hölder makes the charge proportional only to the number of occupied cells. For \(H=\beta\sum_{p\ {\rm selected}}D_p\),
\[
              \log\omega_N(e^{3H/2})\le C_b m .
 \tag{4}
\]
Do not obtain (4) by independently tilting overlapping or uncontrolled boundary tiles, nor by applying Hölder for disjoint residue classes at the forbidden doubled tilt. One face always has a suitable translated grid in the stated geometry.

**Entire spatial slice, without a sparsity condition.** Let \(S_0\) be its entire spatial deficit, \(H=\beta S_0\). Sum the cube inequality over all its spatial faces and **both temporal** neighbors. The opposite spatial faces cost exactly \(S_{-1}+S_{+1}\), and each adjoining temporal face is incident to at most four of the original spatial-face cubes on its side. If \(V_{\mathrm{adj}}\) is the sum of the spatial deficits on these two neighboring slices and of the affected temporal deficits, then \(2S_0\le20 V_{\mathrm{adj}}\). Thus \((21/20)S_0\le(21/22)(S_0+V_{\mathrm{adj}})\). Place that whole three-layer block inside one temporal slab of width \(b\). Disseminate **only in time**, keeping all spatial links and once again using the original period. One occupied slab costs the global ratio \(Z(\beta/22)/Z(\beta)\) to the reciprocal number of time slabs, giving
\[
            \log\omega_N(e^{21H/20})\le C_b V_{\rm sp},
 \tag{5}
\]
where \(V_{\rm sp}\) is the number of spatial vertices. The same estimate holds for any subset at that slice with this extensive budget. It is not an assertion that the single-face and dense-slice tilts use the same halo coefficient.

## 4. Nonperturbative linear cost, and what remains unpaid

Use \(W=-\gamma H\), \(0\le\gamma\le1\), in (4) or (5), and denote \(n=m\) or \(n=V_{\rm sp}\) respectively. Together they give \(\log\omega_N(e^{sH})\le Cn\) for a fixed \(s>1\). For \(\gamma n\le1\), compare \(H\) to \(Cn/s+\operatorname{Exp}(s)\) by the actual exponential tail, and use \(2\cosh(\gamma H)-2\le\gamma^2 H^2 e^{\gamma H}\). This gives \(\omega_N(C_W)\le C'\gamma^2 n^2\) (the residual exponential moment is finite since \(s>1\)). For \(\gamma n>1\), the exact spectral overlap moments and scalar Hölder give \(\mathbb E_m e^{\xi}=\omega_N(e^{\gamma H})\le e^{C\gamma n/s}\) and \(\mathbb E_m e^{-\xi}\le1\). The two signed tails of \(\xi\) beyond \(C\gamma n/s+\log 2\) therefore have a rate-one total envelope; integration gives \(\mathbb E_m\xi^2\le C'\gamma^2 n^2\). Combining with the unchanged original-period heat sandwich proves
\[
 \boxed{\displaystyle
 Z^{-1/2}\|T^\lambda(\log(T^{1/2}e^{\gamma H}T^{1/2})-\log T)T^\rho\|_2
 \le C_b\gamma n .}
 \tag{6}
\]
This is stronger than estimating (4) or (5) directly as an exponentially expensive squared amplitude. The raw spatial multiplication \(\gamma H\) has the same linear thermal amplitude bound by its true tail. In the near-frequency shell \(|a\omega|\le1\), the bounded scalar multiplier of the genuine site magnetic mark therefore allows adding the raw term without reinstating the exponent-two cost. No term is discarded on the basis of being rare without paying the actual moment. The earlier logarithmic remainder proof still gives its useful second-order fractional comparison for small perturbations; (6) is a different nonperturbative budget at the full decrement.

- The [previous fully interacting doubled-tilt obstruction](2026-12-11-wilson-twisted-spatial-tilt.md) remains valid. (4) pays \(3/2\), (5) pays \(21/20\), and neither implies the failed tilt \(2\), even for a single face.
- The untwisted finite free Maxwell curl supplies a \(\beta\)-scaled plaquette variance \(\alpha=(V_4-1)/(2V_4)\) per real color. Its one-tilt Gaussian-square moment is \((1-\alpha)^{-1/2}\le\sqrt 2\), while the doubled one is \(\sqrt{V_4}\). Thus eliminating the doubled absolute debit does not distinguish a gapped model from the massless comparator. A fixed-gap commuting system with a coherent \(m\)-fold magnetic shift can cost order \(m\) in the absolute log norm; no physical connected improvement follows from (6).
- Full source normalization, conditional exterior means, cancellations between the true spatial and temporal pieces, and the sum of their weighted **nonzero** frequency shells remain unpaid. Hidden low states, coherent curvature and logarithmically improved gapless spectra are not ruled out. In particular (6) does not establish the inverse-\(5/2\) moment, the null exclusion, or a common continuum mass gap. The next task is to localize the still-extensive bound to the complete normalized signed source or find a signed coupling that pays the original exterior response.

[Reproduction script](verify-wilson-single-tilt-log-transfer.mjs): 144 noncommuting finite log and inverse-trace checks, 864 band/blank controls, 288 compact cube-face checks, 48 one-face and 48 entire-slice exact-quaternion redistributions, and Maxwell moment controls. The Fourier/tail and original Wilson probability statements use the above analytic argument, not these numerical fixtures. No separate referee or priority claim.
