# A short weighted Wilson slab pays rare magnetic excess at arbitrarily long original periods

December 18, 2026 UTC · Track A A3/D1 · compact periodic SU(2) Hamiltonian after ordered time refinement. This removes the period restriction in the local exceptional-field input, not the ordinary-field stress obstruction.

## 1. Keep the long part of the cycle in the original Hamiltonian

Take the exact setting of the [local thermal excess bound](2026-12-18-wilson-local-thermal-excess.md). For compatible active patches let \(m\) be their number, \(D_i\) the actual magnetic excesses, \(J=\sum_i(D_i-\tau/8)_+\), \(H_*=H_{\rm out}+K_R\), and \(\rho_{\mathcal B}=e^{-\mathcal BH}/Z_H(\mathcal B)\) on the physical Gauss sector. Use the original unshifted \(H\); a common energy shift cancels but no comparison energy is substituted in the Gibbs weights. From the prior weighted Gram determinant estimate on any \(0<b\le1\),
\[
 \sum_{j\le k}\log s_j(e^{\epsilon\kappa bJ}e^{-bH})
 \le -b\sum_{j\le k}E_j(H_*).
\]
The same positive-part integration proof there, with \(x_j=p\log s_j\), \(y_j=-pb E_j\), applies to **every finite \(p>0\)**. Indeed partial log sums are multiplied by \(p\), and \(\int e^t(x-t)_+\,dt=e^x\). Thus no even-integer exponent restriction occurs here: this is true singular-value domination, not a signed pointwise kernel estimate. In particular, for \(0<b\le\mathcal B\) and \(p=\mathcal B/b\),
\[
 \|e^{\epsilon\kappa bJ}e^{-bH}\|_{S_p}\le Z_*(\mathcal B)^{b/\mathcal B}.
\]

Now set \(b=\min(1,\mathcal B/2)\), \(s=\mathcal B/2-b\). Use the short weighted slab just once and put the **unchanged** \(e^{-sH}\) on its right. By the ordinary Schatten Hölder inequality (standard trace-ideal theory; see [Simon](https://books.google.com/books?id=-1snx2pn59cC)), with exponents \(\mathcal B/b\) and \(\mathcal B/s\) (use \(I\) in \(S_\infty\) if \(s=0\)),
\[
 \begin{aligned}
 \frac{{\rm Tr}_G(e^{-\mathcal BH}e^{2\epsilon\kappa bJ})}{Z_H(\mathcal B)}
 &=\frac{\|e^{\epsilon\kappa bJ}e^{-bH}e^{-sH}\|_{S_2}^2}{Z_H(\mathcal B)}\\
 &\le \left(\frac{Z_*(\mathcal B)}{Z_H(\mathcal B)}\right)^{2b/\mathcal B}.
 \end{aligned}
\]
Both partition functions on the right use the **same original period**. The unweighted long part is not evolved under the cut comparison \(H_*\). That difference, rather than a better extensive heat estimate, removes the prior linear-in-period debit.

## 2. Bound and its original-Gibbs range

The previous exact shared Gauss average and isometric tilted lift give
\[
 \log\frac{Z_*(\mathcal B)}{Z_H(\mathcal B)}
 \le \mathcal B m\delta_k(\kappa)+k m\log\!\big[C(1+(\kappa/\mathcal B)^{3/2})\big],
 \qquad \delta_k(\kappa)=O_k(\kappa^{1/3}\log^{2/3}(2+\kappa)).
\]
The entire interacting exterior cancels; this is the same patch-size and potential comparison as before, not a new free thermal replacement. For \(Q=1_{\{D_i\ge\tau\ \forall i\}}\) it gives
\[
 {\rm Tr}(\rho_{\mathcal B} Q)
 \le \min\!\left(1,
 e^{-(7/4)\epsilon\tau\kappa b m+
 2b m\delta_k(\kappa)+
 (2b/\mathcal B)k m\log[C(1+(\kappa/\mathcal B)^{3/2})]}\right).
\]
In particular for any \(\mathcal B_0>0\) and all \(\mathcal B\ge\mathcal B_0\), fixed \(\tau,k\), and sufficiently large \(\kappa\), the right side is at most \(e^{-c_{\mathcal B_0,\tau,k}\kappa m}\), **uniformly in the full exterior volume and through arbitrarily late cooling**. In the cold limit at a fixed finite lattice the error term is \(2m\delta_k\), not \(\mathcal Bm\delta_k\); positivity of the compact heat semigroup yields the unique ground state there, so the same estimate passes to its equal-time law. No exchange of an infinite-volume and zero-temperature limit is needed for the finite-lattice assertion. More broadly \(\mathcal B\ge C_{k,\tau}\log(2+\kappa)/\kappa\) suffices for suppression \(e^{-c_{k,\tau}\kappa b m}\): for \(\mathcal B\le2\) the logarithm is \(O(\log(2+\kappa))\) in this range, and \(2b/\mathcal B=1\); choose \(C_{k,\tau}\) from the displayed constants, and use \(\delta_k=o(\kappa)\). At hotter periods the formula need not suppress anything.

## 3. Several marked times on the same original trace

Suppose genuine cyclic gaps \(\Delta_i>0\) sum to \(\mathcal B\), and on each declared cut \(Q_i\) marks \(m_i\) simultaneous fixed excesses in compatible spatial patches. Compatibility is required only **within** each time; the same spatial patch may recur. Use \(b_i=\min(1,\Delta_i)\) and \(p_i=\mathcal B/b_i\). Since \(Q_i e^{-\epsilon\kappa b_i J_i}\) has norm \(\le e^{-(7/8)\epsilon\tau\kappa b_i m_i}\),
\[
 \|Q_i e^{-b_i H}\|_{S_{p_i}} \le
 e^{-(7/8)\epsilon\tau\kappa b_i m_i}Z_{*,i}(\mathcal B)^{b_i/\mathcal B}.
\]
Split \(Q_i e^{-\Delta_i H}\) into this factor and \(e^{-(\Delta_i-b_i)H}\). The Schatten reciprocal exponents of all factors add to one, so the periodic marked trace divided by the original \(Z_H\) is bounded by
\[
 \exp\!\left[\sum_i b_i m_i\left(
 -\tfrac78\epsilon\tau\kappa+\delta_k(\kappa)
 +\frac{k}{\mathcal B}\log[C(1+(\kappa/\mathcal B)^{3/2})]\right)\right].
\]
The trace is the actual nonnegative \(Q_i\)-marked loop weight: on the upstairs space insert the Haar-averaged gauge transformation into the original periodic heat kernels; all multipliers and kernels in this assertion are nonnegative. The bound follows from trace Hölder even without predicting correlations among times. It suppresses \(\sum_i b_i m_i\), not the raw number of observations if gaps coalesce. At equal time two copies of the same indicator equal one copy; an exponent per arbitrarily close repeat would silently contradict that algebra. No claim about a different sign-changing mark is made here.

## 4. Consequence and limits

The [rest aggregation theorem](2026-12-18-wilson-rare-rest-aggregation.md) can now use \(q=e^{-c\kappa}\) uniformly above a fixed lower period, including a period that grows under refinement in this Hamiltonian normalization. This applies to the rare part of the exact nonzero-frequency rest signal and the unchanged-source comparison; it does not add the missing frequency power or pay the spatial volume of the propagation cone at physical normalization. Nothing bounds the ordinary field, correlated exterior means, coherent near-minimizers or surviving neutral dynamics. Massless Maxwell and logarithmically soft controls still survive any rare-field deletion, and extensive gapped systems need not have a small global excited heat trace. The result is for the **ordered Hamiltonian-time** regulator, not yet the native finite-step isotropic Wilson transfer or the complete continuum. Next return to the ordinary normalized stress response rather than optimizing constants in the now period-uniform rare bound.

[Reproducible checks](verify-wilson-short-slab-thermal-excess-2026-12-18.mjs): 47,742 finite checks, including noncommuting two-level Schatten products, positive repeated-mark loops, endpoint exponents without any temporal truncation, and the improved cold-period cost. These are internal supporting arithmetic, not an independent external review or the infinite-dimensional proof.
