# A source-local cooling condition for the unchanged two-slice Wilson exterior

December 21 UTC · Track A1/A3/C/D1. True periodic thermal measure and its vacuum comparison on a **fixed finite spatial regulator**. The target is the retained joint law, not the already-paid conditional stitch. This is a quantitative sufficient condition and a test of its scale; no claim of controlling the actual continuum low-frequency signal.

## 1. Compare the actual two-slice conditional channel

Use the compact spatial Wilson Hamiltonian \(H=-\alpha\Delta+V\) on the gauge-invariant sector, with its positive gauge-averaged kernels. Real \(V\) is smooth and bounded on the fixed regulator. The heat kernel on the full compact link space is positive; gauge averaging preserves strict positivity and composition on invariant functions. Equivalently work on the compact gauge quotient with pushforward Haar reference \(\rho\) and the induced positive kernel. Positivity improvement gives a simple strictly positive continuous ground state \(\phi_0\), and smooth heat kernels at positive times; shift its energy to zero. These are fixed-regulator properties. Use the classical [intrinsic ground-state transform](https://www.numdam.org/item/AIHPA_1985__43_2_181_0.pdf#page=3), with \(\pi=\phi_0^2\rho\) and \(k_t(x,y)=K_t(x,y)/[\phi_0(x)\phi_0(y)]\). The \(k_t\) are symmetric Markov kernels relative to \(\pi\).

At the **unchanged original period** \(B>d>0\), the exact joint law \(J_B\) of slices at \(0,d\) and the vacuum joint \(J_\infty\) satisfy
\[
 dJ_\infty=\pi(dx)\pi(dy) k_d(x,y),\qquad
 \frac{dJ_B}{dJ_\infty}=\frac{k_{B-d}(x,y)}{1+\Theta_B},
 \quad
 \frac{d\pi_B}{d\pi}=\frac{1+e_B(x)}{1+\Theta_B},
\]
where \(e_t(x)=k_t(x,x)-1\ge0\), \(\Theta_B=\int e_B\,d\pi\). These follow from the original trace with both exact kernels, not from independently drawing the two exteriors. Write \(Q_B\) for conditional expectation across the two thermal slices and \(Q_\infty\) for the vacuum Markov step. Under the unitary \(U:L^2(\pi_B)\to L^2(\pi)\) multiplying by \(u=\sqrt{(1+e_B)/(1+\Theta_B)}\), the conjugated kernel equals
\[
 k_d(x,y)\frac{k_{B-d}(x,y)}{\sqrt{(1+e_B(x))(1+e_B(y))}}.
\]
The total thermal partition cancels here. The remainder \(k_t(x,y)-1\) is a positive-definite kernel (not pointwise nonnegative), hence \(|k_t(x,y)-1|\le\sqrt{e_t(x)e_t(y)}\). With \(\epsilon_t=\|e_t\|_\infty\), the kernel ratio differs from one by at most \(\epsilon_{B-d}+\epsilon_B\). Markov contraction or the Schur test then gives that same original-channel operator-norm error. Subtracting the rank-one constant contributions costs at most another \(2\epsilon_B\) because \(\|u-1\|_2\le\epsilon_B\) and both vectors are unit. This is a bound on the whole conditional response, not a one-step acceptance rate or a positive physical-frequency estimate. At fixed regulator \(\epsilon_t\le e^{-(t-t_0)\lambda_1}\epsilon_{t_0}\) for \(t\ge t_0>0\) by the exact spectral diagonal. That version presupposes the threshold being used and cannot establish a uniform one.

## 2. Remove the global heat-trace condition from the **sufficient test**, not by assumption

Let \(F,G\) be any true coordinate readouts of the two full retained slices, such as fixed normalized gauge-invariant curvature marks after admissible conditional collar integration. Subtract their vacuum means. For \(J_\infty\), let
\[
 W(F,G)=\mathbb E_{J_\infty}\!\left[\frac{k_{B-d}(X,Y)}{1+\Theta_B}\,\middle|\,F(X),G(Y)\right],
 \qquad W_F=\mathbb E_\pi\!\left[\frac{1+e_B(X)}{1+\Theta_B}\,\middle|\,F(X)\right],
\]
and define \(W_G\) similarly. These are **compressed densities of the exterior readouts**, not a new reference law and not a conditional-exterior resampling. Exact integration gives a directly usable error test:
\[
 |\operatorname{Cov}_{J_B}(F,G)-\operatorname{Cov}_{J_\infty}(F,G)|
 \le \|F G\|_{L^2(J_\infty)}\|W-1\|_{L^2(J_\infty)}
 +\|F\|_{L^2(\pi)}\|W_F-1\|_{L^2(\pi)}
  \|G\|_{L^2(\pi)}\|W_G-1\|_{L^2(\pi)} .
\]
Both means are kept and the same physical normalization multiplies every term. Jensen shows \(W_F\) and \(W_G\) are the corresponding single-coordinate projections of \(W\) because \(J_\infty\) has the correct marginals. The test applies on finite regulators and does not assume a small \(\Theta_B\); its price is a **joint source-relevant** likelihood norm, not separate marginal agreement. It cannot be applied to conditional marks whose actual functions change with \(B\) without also budgeting that source change. It does not identify the channel operator with the physical transition spectrum. Near-degenerate thermal pairs can survive a comparison that is small in this norm at any fixed separation, so even this bound would need frequency-resolution-dependent cooling to control an inverse fifth.

## 3. Extensive exactly gapped comparator

Take \(m\) identical independent two-state positive cells with ground vector constant and excited energy \(1\). At \(d\) and \(B-d\) let \(a=e^{-d}\), \(b=e^{-(B-d)}\). Then the genuine equal-time marginal stays uniform, and the exact thermal conditional multiplier on a cell's centered line is \(q=(a+b)/(1+ab)\), with \(q-a=b(1-a^2)/(1+ab)>0\), since the two kernels multiply entrywise. The global heat excess is \((1+ab)^m-1\), which diverges as \(m\to\infty\) for any finite \(B\). But the original conditional operator comparison on the entire centered product space is
\[
 \sup_{1\le k\le m}|q^k-a^k|\le (q-a)/(1-q),
\]
by telescoping and \(kq^{k-1}\le\sum_{j=0}^{k-1}q^j\). It tends to zero with cooling at fixed \(d\), uniformly in \(m\). Ordinary maximal-correlation tensorization is classical, see [Witsenhausen](https://epubs.siam.org/doi/10.1137/0128010) and [Liu–Wong–Kong](https://doi.org/10.1093/biomet/81.1.27); the computed original-period multiplier and error here simply verify that the contemplated comparison need not require global heat smallness. In fact the compressed density on any subset of cells is exactly that subset's two-slice ratio; unmarked cells' pressure factors cancel. This cancellation has **not** been proved for the interacting Wilson exterior.

Neither this product cancellation nor fixed-regulator intrinsic ultracontractivity supplies the gauge-invariant interacting estimate. Maxwell with a low spatial oscillator has \(a,q\to1\) at low frequency and the product contraction ceiling then ceases to be useful. Logarithmic soft spectra and dark states are not excluded. The exact remaining task is a source-local interacting upper bound on the compressed joint likelihood, or a more direct original-law soft-shell estimate controlling the same exterior means, at physical spacing and appropriate resolution. Do not extend global kernel estimates just by reducing their prefactor; they can fail already on a gapped product. The full signed stress (including electric insertion), inverse moment, common threshold and continuum construction remain open.

[Internal replay](verify-wilson-two-slice-retained-bridge-comparison-2026-12-21.mjs): 26,877 exact rational assertions on the cell multiplier, uniform tensor-power comparison and pressure growth. The native conditioned kernel identities and sufficient estimate are analytic; no external refereeing.
