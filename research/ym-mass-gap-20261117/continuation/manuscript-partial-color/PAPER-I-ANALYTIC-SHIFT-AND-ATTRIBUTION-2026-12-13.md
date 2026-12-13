# Paper I: a short analytic-shift proof and an exact attribution decision

December 13, 2026 UTC · additive Track B1 consolidation · exact base 5c7c154afc522ea68863af09e873c3e500d7c69e. Frozen manuscript unchanged. This replaces the longest coefficient calculation as a proof dependency for [Paper I, Theorem II](PAPER-I-ORIGINAL-PERIOD-CONSOLIDATED-2026-12-13.md#1-common-finite-setting-and-three-separate-theorems); it does not replace the actual Wilson normalization, Theorem I's lower/upper scopes, or the [arbitrary-lift obstruction](PAPER-I-CROSSING-SIGNED-CUT-2026-12-13.md).

**Outcome.** The heterogeneous Gaussian-to-factorial upper for the original signed path has a direct proof by complex shifts. The harmonic-analysis mechanism is already present in **Lassalle (1978), Propositions 2 and 4 and the proof of Theorem 1, around (17)**. The mathematical work specific to Paper I is the local relative Wilson growth estimate, the dimension-free Casimir debit and the resulting \(\beta\)-dependent saturation at the genuinely unchanged original-period normalization. The new proof is stronger at the conditional-matrix level: it handles different actual nonnegative face couplings and controls full Fourier matrices, not just their central traces.

## 1. Pointwise relative growth on the actual fibers

Let \(G\) have the same normalized Haar, bi-invariant metric, dimension \(d\ge1\) and finite-dimensional unitary Wilson representation \(\rho\) as in Paper I. Keep \(U\) fixed and all actual rotation variables \(h=(h_j)\). A face word \(P_p(U,h)\) is a product of original unitary links and specified insertions of \(h_j\) or \(h_j^{-1}\), with at most a fixed number of occurrences per face; a single rotation touches at most a fixed number of faces. For this fiber lemma allow any nonnegative face couplings \(\beta_p\), leaving the bounded incidence unchanged. Write
\[
 W(U,h)=W_0(U)\exp\!\left(\sum_p\beta_p v_p(U,h)\right),\qquad
 b_j=\max\{1,\sum_{p\ni j}\beta_p\}.
\]
Use the actual original affine normalization of its Wilson trace. A constant part cancels in every ratio. For analytic continuation use
\[
 v_p(U,h)=\frac{\operatorname{tr}\rho(P_p)+\operatorname{tr}\rho(P_p^{-1})}{2\dim\rho}
\]
for its normalized real-trace part. Continuing a nonholomorphic operation \(\operatorname{Re}\) would not justify a contour shift.

Choose any unit vectors \(X_j\) and numbers \(t_j\ge0\); put \(h_j(z)=h_j e^{z t_j X_j}\). Only the prescribed faces change. There is no replacement of a product of noncommuting letters by a single exponential. Each original trace and inverse trace has a Taylor coefficient at order \(k\) of size at most \(C_\rho S_p^k/k!\), \(S_p=C_\rho\sum_{\text{occurrences of }j\text{ in }p}t_j\): multiply the ordinary matrix-exponential series in their actual order and take norms, including reversed factors in the inverse word. As the combined \(v_p(U,h(z))\) is real for real \(z\), its Taylor coefficients are real. Thus only its even coefficients can raise the real part at \(z=i\), and
\[
 \operatorname{Re}v_p(U,h(i))-v_p(U,h)
   \le C_\rho(\cosh S_p-1)
   \le C\sum_{j\in p} [\cosh(c_0t_j)-1].
\]
The last step is Jensen on the bounded list of occurrences, not a probabilistic independence assumption. Summing actual face penalties proves the uniform pointwise estimate
\[
  |W(U,h(i))|\le W(U,h)\,
       \exp\!\left(C\sum_j b_j[\cosh(c_0t_j)-1]\right).                 \tag{1}
\]
In particular there is no \(\exp(C\beta|J|)\) cost in the small shift regime. No mode of the conditional density, regular-field restriction or conditional product factorization appears.

## 2. Shift the inverse matrix in the right order

For an irrep tuple define its full conditional matrix
\[
 A_{\boldsymbol\pi}(U)=\int W(U,h)
           \bigotimes_j \pi_j(h_j)^{-1}\,dh,\qquad
 R_j=\sqrt{c_{\pi_j}}.
\]
Let \(H_j=i\,d\pi_j(X_j)\) be Hermitian. Haar invariance for real translations \(z_j\), then uniqueness of entire continuation in one variable at a time, proves exact invariance of the integral of the *translated product*. Entire integrability on each finite compact set of complex parameters follows from the matrix exponential bounds and compactness of the original domain. For the chosen shifts this gives
\[
 \left(\bigotimes_j e^{t_j H_j}\right)A_{\boldsymbol\pi}(U)
       =\int W(U,h(i))\bigotimes_j\pi_j(h_j)^{-1}\,dh .                  \tag{2}
\]
Here \(\pi_j(h_j e^{i t_j X_j})^{-1}=e^{-t_jH_j}\pi_j(h_j)^{-1}\); cancellation is on the **left** of the matrix for a right translation. This is the right-shift companion of Lassalle's invariant left-shift formula, not a new contour identity.

Take the \(X_j\) independently uniform on the metric Lie algebra sphere (the two-point symmetric sphere if \(d=1\)). Its adjoint invariance makes \(\mathbb E e^{t_jH_j}=q_{\pi_j}(t_j)I\) by Schur; no assumption that each direction is conjugate to one fixed Cartan vector. If \(Y\) is an eigenvalue of \(H_j\) sampled with the normalized trace and then over the sphere, its distribution is symmetric and \(\mathbb E Y^2=c_{\pi_j}/d\), by the Casimir identity and spherical second moments. As \(x\mapsto \cosh(t\sqrt x)\) on \(x\ge0\) has a nonnegative power series and is convex, Jensen gives
\[
 q_{\pi_j}(t_j)=\mathbb E\cosh(t_jY)
        \ge\cosh(t_jR_j/\sqrt d)\ge \tfrac12 e^{t_j R_j/\sqrt d}.
\]
This normalized-trace gain loses no polynomial in the irrep dimension. At \(t_j=0\) its exact value is one. Averaging (2), taking operator norm (the remaining matrices are unitary), and using (1) proves, simultaneously for arbitrary independent choices of \(t_j\),
\[
 \frac{\|A_{\boldsymbol\pi}(U)\|_{\rm op}}{\int W(U,h)\,dh}
   \le \prod_j \frac{\exp(C b_j[\cosh(c_0t_j)-1])}{q_{\pi_j}(t_j)}.
\]
Optimizing with the conjugate of \(\cosh u-1\) proves
\[
 \boxed{\ \|A_{\boldsymbol\pi}(U)\|_{\rm op}
       \le C^{|J|}\!\left(\int W(U,h)\,dh\right)
             \exp\!\left[-c\sum_j R_j\log(1+R_j/b_j)\right]\ } .         \tag{3}
\]
In detail, the conjugate is \(x\,\mathrm{arsinh}\,x-\sqrt{1+x^2}+1=\int_0^x\mathrm{arsinh}\,s\,ds\asymp x\log(1+x)\), with uniform constants. Thus the moderate and far regimes are paid by the same formula. A coordinate with no actual weighted incident faces has identically zero nontrivial Fourier coefficients by Haar orthogonality. Formula (3) is dimension-free for the normalized coefficient, and uniform in independent face strengths and \(U\); it says nothing by itself about the value of the physical partition quotient.

## 3. Summation and exact normalization

Return here to the stated original isotropic exposed-cube geometry of [consolidated Paper I](PAPER-I-ORIGINAL-PERIOD-CONSOLIDATED-2026-12-13.md#2-internal-proof-ledger-for-i-and-the-normalization-used-in-ii), with real \(\beta\ge1\). Then \(b_j\lesssim\beta\). In a central projector the Fourier trace costs \(\prod_j\dim\pi_j\) and the kernel weights the same dimensions once more. The elliptic count \(D(r)\le C(1+r)^d\) gives, with \(\phi_\beta(r)=r\log(1+r/\beta)\),
\[
 \sum_\pi(\dim\pi)^2e^{-c\phi_\beta(\sqrt{c_\pi})}\le C\beta^{d/2}.
\]
For \(\sqrt{c_\pi}\le\beta\), use \(\phi_\beta\gtrsim c_\pi/\beta\) and sum dyadic shells beginning at \(\sqrt\beta\). Beyond \(\beta\) use \(\phi_\beta\gtrsim\sqrt{c_\pi}\). Splitting half the exponent off proves the corresponding tail bound \(C\beta^{d/2}e^{-c'\phi_\beta(r)}\) for **every** \(r\ge0\). Conversely a finite submask can be bounded by its raw rank sum \(D_j\), irrespective of neighboring radii. There is no penalty from assigning a far-tail radius next to a small face window.

For \(F(U)\) bounded complex and unchanged, integrate its absolute bound against the genuine witness estimate \(Z^{-1}\int dU\,dh\, W\le C^{|J|}(H/\beta)^{d|J|/2}\). This pays, with the original unmarked \(Z\), exactly the product of finite-mask factors \(\min(1,D_j\beta^{-d/2})\) and heterogeneous tail factors \(e^{-c'\phi_\beta(r_j)}\), times \(C^{|J|}H^{d|J|/2}\|F\|_\infty\). Absolute summation gives Fourier inversion at all identities and the same product error for replacing identity by each finite window; for a term of that expansion one uses only its actual remaining high-tail hit set. The homogeneous physical geometry and exact pressure argument are still indispensable here. In particular (3) does not silently establish a new outward partition quotient for inhomogeneous actions, nor replace the sharper \(H\) placement of the unmarked trace theorem.

## 4. Attribution and falsification ledger

| Ingredient | Directly checked primary precedent | Current contribution or limitation |
|---|---|---|
| Matrix Fourier coefficient stays fixed under a holomorphic group translate; normalized character obtained by averaging | [Lassalle, Propositions 2 and 4; proof of Theorem 1, physical pp. 123–126, (13), (17)](https://www.numdam.org/article/AIF_1978__28_1_115_0.pdf#page=13) already moves the representation factor across the matrix, averages its conjugates and divides by its normalized character. [Saburi, introduction and Theorem 2](https://www.jstage.jst.go.jp/article/kyotoms1969/33/6/33_6_953/_pdf/-char/ja#page=9) gives the general analytic Fourier-decay context. | **Previously established mechanism**, not original. Sphere/Casimir Jensen is an elementary dimension-uniform variant. Lie group products and operator norm preserve it. A fixed-strip theorem without quantified growth does not pay the stated coupling or incidence dependence. |
| Small- and large-shift cost | Standard holomorphic trace and Legendre transform; the single SU(2) Fourier/Bessel rate is already explicit in [Oeckl–Pfeiffer](https://arxiv.org/abs/hep-th/0008095). | Relative cost (1) follows by an explicit Wilson word check including inverse and shared noncommuting factors. It avoids replacing the original conditional mass by a worse fixed-strip sup norm. Formula (3) is a quantitative application of known harmonic analysis and this local check, **not a separate originality claim for a new Fourier principle**. |
| Exact original-period saturation and signed path observable | [Draper–Gupta (47c)–(48)](https://arxiv.org/html/2610.23681v1#S3.SS2) expressly split a link and compute its occupation expectation; [Tong et al., Theorems 6 and 12](https://arxiv.org/pdf/2110.06942#page=40) treat real-time truncation and an isolated-eigenstate tail. | Neither supplies the same unchanged-path original-period \(Z\) estimate or the exposed-witness partition debit here. Neither is implied by this absolute signed bound. The combined finite Wilson witness and original normalization is the point still worth presenting as a scoped application/extension; broader originality remains unresolved. |

The exact shared-face \(SU(2)\) coefficient has \(r\log r\) at fixed coupling; this controls the far scale, not the full lattice optimum. In the compact-circle phase \(e^{\beta\cos(x-y)}\) each marginal is uniform while the joint Fourier coefficients \((n,-n)\) are nonzero. The proof above retains that dependence and is valid also for Abelian/Maxwell comparators, so it is not an infrared argument. The arbitrary bounded lifted sign of the Dirichlet kernel is not holomorphic in \(h\) and still breaks saturation. Unmarked \(Z\) cannot be replaced by a rare or cancelling signed expectation. Neither physical source normalization, log-soft hidden states, coherent curvature nor the missing inverse-\(5/2\) moment is addressed. No theorem on comparable-coupling low physical Bohr weights, continuum mass generation, all paper modules or scientific priority is claimed.

[Internal reproduction](verify-paper-i-complex-shift-2026-12-13.mjs) checks 567 exact \(SU(2)\) Casimir/normalized trace gain cases, 320 genuinely shared \(U(1)\) contour sign shifts, 180 real-growth controls with noncommuting quaternion words and repeated inverse variables, 70 Legendre regimes and 42 compact Weyl/tail sums. These are scoped checks of the algebra, not external review. **Editorial decision:** use the analytic proof for the saturated signed path cutoff in the additive Paper I packet; move the longer derivative/Taylor route to an alternate proof and keep the signed and unmarked physical lower, dynamics, and true witness modules separate. Preserve the frozen manuscript and readiness B.
