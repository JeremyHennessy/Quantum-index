# Paper I: almost every cutoff power survives on unanchored periodic Wilson rows

December 12, 2026 UTC · Track B / Paper I · base c9f38fe1c1a20d41044ad05e5b05ccfb576d8afe · additive research only.

**Result.** On the original isotropic compact SU(2) site transfer, an extensive collection of periodic lines of partial-color cuts can have **no individually exposed square and no grounded component**, yet the normalized joint cutoff weight has the full leading weak-coupling exponent \(3/2\) per cut. The proof does not count a common free rotation twice. It pays sparse analytical holes only in a positive homogeneous comparison, controls each remaining actual path by an exact Dirichlet radial integral, and restores the true arbitrary-placement upper by Schatten Hölder. The existing positive cap lower gives equality of leading exponents for the stated one-time or identical equally spaced histories as row lengths and coupling grow. This is not an arbitrary hard-word lower or a mass-gap result.

## 1. A periodic Wilson geometry with no single-hit face

Use the physical split-site transfer \(T=R^*R,\ R=K^{1/2}M,\ Z_N=\operatorname{Tr}_{\mathrm{ph}}T^N\) and the same qualified pressure, tile and original positive partition assumptions as [the grounded site-cut theorem](PAPER-I-GROUNDED-SITE-CUTS-2026-12-12.md#1-actual-site-split-and-the-witness-graph). Use fundamental SU(2), \(\beta\ge1\), spatial cubic side \(n\ge8\) divisible by four and nonaliasing, and full Gauss projection. This is the [actual split site](PAPER-I-SITE-SEAM-SCALE-2026-12-12.md#2-upper-the-two-split-site-half-actions-already-pay-the-twist), not the kinetic midpoint. Fix a common finite nonempty central Casimir window
\[
  D=\sum_{\sqrt{c_j}\le R_0}(\dim V_j)^2 ,
\]
held fixed as \(\beta\) grows, with \(R_0\) a cutoff rather than the transfer factor \(R\).

At a marked site time choose one or more full periodic rows parallel to \(e_1\), with transverse sites in \((4\mathbb Z/n)^2\), using any subset of those rows. At every marked vertex take the proper partial star \(\{+e_1,-e_1\}\). The rotations commute at distinct sites even when two act on opposite ends of one link. A square with a selected direction contains exactly one selected row edge, hence two active corners, one at each end of that edge; all other spatial squares have zero active corners. Thus there is **no singly exposed square anywhere** for this family. Choose as distinct witnesses the \((e_1,e_2)\) square on the \(+e_2\) side of each selected \(e_1\)-link, with cyclic indices. The two-hit witness graph is one ungrounded \(n\)-cycle for each chosen row. Up to \(n^3/16\) cuts are allowed at a slice; word length, number of selected rows and time gaps do not change the constants.

On the flat configuration a common \(g\) all around one row leaves every selected link \(I\) exactly equal to \(g I g^{-1}=I\). This already falsifies deterministic coercivity in all \(n\) original rotation radii on a single such row. It does not establish a null excitation, a low physical transfer energy or a lower on the full cyclic Gibbs word.

## 2. Hole comparison leaves the exact original word untouched

For an integer \(1\le L<n\), put holes at positions \(0,L+1,2(L+1),\dots\) on each marked row, strictly below \(n\). They are only labels not retained in a **positive comparison**. In one row
\[
 h=\lceil n/(L+1)\rceil,\qquad
 \text{all remaining connected runs have length }1\le k\le L,
\]
and some runs may be empty. The last wrap gap obeys the same bound, even for adjacent holes. Let \(E\) be the full hard product of all the original fixed windows in a chosen spatial list and \(E_{\rm ret}\) the product omitting the holes (or omitting the holes in the declared central submasks). Then \(0\le E\le E_{\rm ret}\), as the products are of commuting orthogonal projections. In particular
\[
  \|R E R^*\|_N^N
      \le \|R E_{\rm ret} R^*\|_N^N
\]
by ordered eigenvalues of the two positive compact operators, with no claimed operator monotonicity of the \(N\)-th power. We never drop anything from a noncommuting unequal cyclic word. Every retained comparison run has one ground at each end, because an omitted rotation is exactly identity: full spatial squares incident to just one remaining variable then pay that variable. For a run of length \(k\) take \(x_i=\ell(g_i)=\sqrt{2h(g_i)}\), \(x_0=x_{k+1}=0\). The actual two-hit inequality, with boundary single hits included, gives
\[
 \frac12\sum_{\text{run witnesses }p}(h(U_p^-)+h(U_p^+))
       \ge \frac18\, x^{\mathsf T}L_k x,\qquad
 x^{\mathsf T}L_kx=\sum_{i=0}^{k}(x_{i+1}-x_i)^2 .
\]
Here \(L_k\) is the positive tridiagonal Dirichlet matrix, diagonal 2 and off-diagonals \(-1\). All dependences on transported link matrices drop out only in this *inequality*; neither the twists nor the actual Wilson expectations are independent.

Repeat the retained spatial list at all \(N\) sites only to bound its homogeneous \(N\)-norm. Extract a small fixed fraction of the above real half-action cost, and use the already verified split-site positive-kernel comparison and pressure:
\[
    \frac{Z_{\epsilon}(\boldsymbol g)}{Z_N}
     \le \frac{Z_{\epsilon}(\boldsymbol e)}{Z_N}
     \le \exp(CN m_{\rm ret})
\]
for the weakened path, uniformly in the twist array, where \(m_{\rm ret}\) is the number of retained marks per spatial list. In this inequality \(Z_\epsilon\) denotes only the residual, **after** extraction of the displayed radial penalty from the original integrand. The first comparison is the true physical ordinary \(N\)-factor Schatten bound with \(\Pi U_{\boldsymbol g}\Pi\) contractions, not a pointwise change to the unweakened kernel. There are at most \(2m_{\rm ret}\) distinct weakened squares per slice; circles with empty runs contribute no hidden pressure. Poissonized sweeps, shortened periods and unphysical traces are not used.

## 3. Exact radial/determinant debit and the logarithmic hole spacing

For fundamental SU(2) the Haar radius \(x=2\sin(\theta/2)\), \(0\le\theta\le\pi\), has density
\[
 (2/\pi)\,x^2\sqrt{1-x^2/4}\,dx\quad(0\le x\le2).
\]
This follows directly from the angle density \((2/\pi)\sin^2\theta\); no Gaussian approximation of Wilson configurations is made. The central cutoff kernel, including a central even hard submask, has absolute value at most \(D\). With the true exponent \(-c\beta x^{\mathsf T}L_kx\), the dimensionless radial upper is
\[
 I_k \ \le\ (CD)^k\!\int_{[0,\infty)^k}
         \prod_{i=1}^k x_i^2\ e^{-c\beta x^{\mathsf T}L_k x}\,dx .
\]
The ordinary Dirichlet facts \(\det L_k=k+1\) and
\(\sum_i x_i^2\le(k+1)^2 x^{\mathsf T}L_k x/2\) follow respectively from tridiagonal recursion and Cauchy–Schwarz on the partial sums of differences. Use **half** the action to bound the product
\[
 \prod_i x_i^2\,e^{-(c\beta/2)x^{\mathsf T}L_k x}
 \le \left(\frac{C(k+1)^2}{\beta}\right)^k
\]
via \(u e^{-v u}\le1/(ev)\) at each coordinate. The other half is an ordinary Gaussian integral with its **full determinant**. This gives
\[
 \boxed{\quad I_k\le (k+1)^{-1/2}
       \left[C D (k+1)^2\beta^{-3/2}\right]^k . \quad}             \tag{1}
\]
Bounding the entire integrand by the lowest eigenvalue and then doing independent Haar integrals would wrongly pay a third power of \(k+1\) at every hit. Conversely the tempting typical-radius estimate would pay just one power. It also fails for this radial integral: after scaling \(y_i=\sqrt\beta x_i\), the box within \(1/4\) of the tent \(y_i=\min(i,k+1-i)\) has total action \(O(k)\) and product of squared coordinates at least \((c k^2)^k\) by the elementary factorial bound. For \(k\le\sqrt\beta/2\) the tent fits inside the real compact radius domain, where the omitted square-root Haar factor in this box is also bounded below by a constant per coordinate. Hence its contribution is at least \(\beta^{-3k/2}(c' k^2)^k\) for the Haar **radial comparison integral with unit kernels**. This is not a lower on the actual Wilson twisting integrand after the radial inequality, and cannot be used as one.

Let a site list contain \(m\) marked cuts on \(q\) whole rows of length \(n\), so \(m=qn\), and \(R_L=q h\) holes. From (1), dropping determinant factors at most one and charging the original pressure,
\[
    Z_N^{-1/N}\|R E R^*\|_N
        \le C^{m}\,[D(L+1)^2\beta^{-3/2}]^{m-R_L}.
                                                                    \tag{2}
\]
Apply this normalized **homogeneous positive** bound at every list separately in \(\operatorname{Tr}_{\rm ph}\prod_t(E_tT)=\operatorname{Tr}_{\rm ph}\prod_t(RE_tR^*)\); ordinary \(N\)-fold Hölder gives the absolute upper for any unequal real site schedules. At each site all time positions in the actual trace and every hard cut label are preserved. An empty list contributes exactly one by using the true transfer. There is no implication of positivity of an unequal cyclic word.

For \(\beta\) large choose \(L=\min(n-1,\lfloor\log\beta\rfloor)\ge1\). Then \(R_L/m\le1/(L+1)+1/n\); even if \(n\le\log\beta\) the actual choice has exactly one hole per row. For total cut occurrences \(m_{\mathrm{tot}}>0\) with fixed \(D\), the absolute normalized upper has
\[
 \log|\mathrm{word}|
     \le -\tfrac32 m_{\mathrm{tot}}\log\beta
          +2m_{\mathrm{tot}}\log(1+\log\beta)
          +C_D m_{\mathrm{tot}}+
              C\,m_{\mathrm{tot}}\log\beta/n .                    \tag{3}
\]
A zero word satisfies the extended inequality. The same proof yields the exact finite-\(n\) product (2) rather than (3) if needed. At fixed \(n\) this does not rule out loss of a power due to the single hole, and it gives no fixed-\(n\) lower at that changed exponent. It improves the positive-fraction disjoint/grounded selection bound in the broad-row regime.

## 4. Leading exponent, attribution and limits

Take a single actual spatial list at a time, or one identical fixed list at equally spaced actual sites, with all original hard windows retained. The existing [positive site inverse-mean cap lower and monotone conversion](PAPER-I-SITE-SEAM-SCALE-2026-12-12.md#3-lower-exactly-where-the-site-source-and-the-two-coordinates-differ) needs no individual witness for the lower. Recall why overlap does not invalidate it: after exact corner cancellations, one variable occurs at most once in a given actual plaquette; its independent inversion average changes that matrix by \(O(\ell(g_i)^2)\). Bounded incidence, convexity of the real action and the original partition give \(c^{m_{\rm tot}}(D\beta^{-3/2})^{m_{\rm tot}}\) for the soft word. A positive trace (single list) or same ordered positive sandwich (repeat of one list at equal gaps) transfers it to the original hard word. These lower hypotheses are why (3) cannot silently become a two-sided result for arbitrary unequal words or a bound on a signed source.

Therefore on qualified pages with both \(\beta,n\to\infty\), the true log weight divided by \(m_{\rm tot}\log\beta\) tends to \(-3/2\) in the declared positive histories, even when **every** witness component is ungrounded before the comparison. This is suppression of a specific original cut history, not statistical independence of nearby cuts or a physical spectral threshold. The previous same-link opposite-end example is unaffected: on a component with only two duplicate projections, a hole fraction need not vanish. Coherent neutral rotations and signed magnetic cycles need not disappear. No Maxwell/log-soft, perimeter/rare amplification, hidden low-energy state or complete normalized stress conclusion is inferred.

**Priority and verification.** [Draper–Gupta §3.2 (47c), §3.3 (53c–d)](https://arxiv.org/html/2610.23681v1#S3.SS2) already give the split-site measurement and analogous singlet insertions. Their anisotropic SU(3) measurements are neither this actual isotropic bound nor implied by it. [Biskup–Chayes–Starr, Thm. 2.4, Eqs. (2.23)–(2.24)](https://arxiv.org/pdf/math-ph/0509017#page=9) supply classical dissemination under its proper hypotheses; min–max, Haar-angle formula and Dirichlet Gaussian integration are standard. The scoped extension is the combination of truly ungrounded physical row geometry, pruning only in the homogeneous comparator, and the sharp leading original Wilson suppression. Priority is unresolved, frozen manuscript/readiness B unchanged. [Exact internal controls](verify-paper-i-ungrounded-periodic-rows.mjs) checked 182,784 actual spatial plaquettes (15,232 two-hit, none single on full rows; 6,488 newly grounded incidences after holes), 19,040 coherent flat controls, 9,439 cycle partitions/64,739 runs, 707,264 Dirichlet Green entries, 2,560 energy checks and 640 radial box checks. No simulation of the interacting Gibbs probability or external referee is claimed.
