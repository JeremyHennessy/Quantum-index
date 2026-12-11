# The original-period partition deficit pays a literal Wilson site-mark change, but not at square-root rate

December 11, 2026 UTC · Track A C/D1 · base 30d4d07367aa67be20796dc0ce02952f2a698874.

**Result.** For a fixed, bounded literal site mark, a hard midpoint deletion in the actual finite Wilson transfer has a same-period marked-amplitude bound using only its true partition deficit, the mark norm, and the two unchanged time arcs. No moment of the recomputed signed bridge or modular supremum of projected source norms is needed in this stated class. At the middle of a balanced half, the general rarity exponent is **1/4**, not 1/2. A genuine compact Wilson control with positive spatial coupling rules out a uniform improvement from rarity and boundedness alone. The result does not bound the original interacting covariance or the complete normalized physical stress.

## 1. Ordered powers measured at the actual period

Use the [balanced Wilson two-cut setting](manuscript-partial-color/BALANCED-CUT-AFFINITY-PRIORITY-2026-12-11.md), with the original site transfer \(B=X^*X\), deleted site transfer \(C=X^*QX\), and positive midpoint \(A=XX^*\). Here \(Q=I-P\) is the actual gauge-invariant retained projection; no \([P,A]=0\) assumption is used. For the original period \(N=2b\), set \(Z=\operatorname{Tr}B^N>0\), \(Z_Q=\operatorname{Tr}C^N>0\), \(z=Z_Q/Z\) and \(\delta=1-z\). All norms below use this period, including all common thermal energies. The earlier scalar trace-convexity argument gives \(\delta\le N\operatorname{Tr}(P A^N)/Z\).

For integer \(1\le k\le b\), take \(p=N/k\ge2\). Then
\[
\frac{\|B^k-C^k\|_{S_p}}{Z^{1/p}}\le \kappa_p \delta^{1/p},\qquad
\kappa_2=1,\quad \kappa_p=2^{1-1/p}\quad (p>2).
\tag{1}
\]
Indeed, set \(U=B^k,\ W=C^k\). On each positive eigenvector of \(C\), the spectral theorem and scalar Jensen give \(\langle e,Ue\rangle\ge \langle e,Be\rangle^k\ge\langle e,Ce\rangle^k\). Thus \(\operatorname{Tr}(W^{p-1}U)\ge\operatorname{Tr}W^p\). This does **not** assert Loewner order of \(B^k\) and \(C^k\). Schatten duality bounds \(\|(U+W)/2\|_{S_p}\) below by \(\|W\|_{S_p}\). Apply the classical [McCarthy inequality, as displayed in Bourin–Lee (1.2)](https://arxiv.org/pdf/2004.09993#page=1) to \(U,W\). Multiplication by \(2^p\) yields \(\|U-W\|_p^p\le 2^{p-1}(Z-Z_Q)\). For \(p=2\), directly expand \(\operatorname{Tr}(U-W)^2\) with the same overlap lower bound to remove the factor 2. Dual tracing and the Clarkson inequality extend by Schatten convergence from finite-rank compressions of \(U,W\); the positive eigenbasis argument can be applied directly on the separable gauge-invariant Hilbert space. There is no spectral inversion, special sign choice or different period in the proof. Uniform convexity is established mathematics.

## 2. Pay the signed mark without dividing by the compressed kernel

Let \(V\) be a fixed real gauge-invariant multiplication mark in the site chart, with \(v=\|V\|_\infty<\infty\). Keep the genuine insertion at the same time in both laws: \(M=B^kVB^r,\ M_Q=C^k VC^r\), \(k,r\ge1,\ k+r=b\). For example, a fixed finite-cutoff local spatial stress contribution uses its actual coefficient in \(v\); no physical bound on that coefficient is assumed. This setup does **not** identify it with the entire signed path stress or a kinetic midpoint mark.

Write \(m=M/\sqrt Z,\ m_Q=M_Q/\sqrt{Z_Q}\). The inserted products are in \(S_2\) by Hölder, since \(k/N+r/N=1/2\). Split their difference into \((B^k-C^k)VB^r+C^kV(B^r-C^r)\), then correct the partition normalization of \(M_Q\). Equation (1) gives
\[
\|m-m_Q\|_{S_2}
\le v\left[\kappa_{N/k}\delta^{k/N}
  +z^{k/N}\kappa_{N/r}\delta^{r/N}
  +1-\sqrt z\right].
\tag{2}
\]
The last term uses \(\|M_Q\|_2\le v\sqrt{Z_Q}\); reversing the telescoping order is also permitted. This is not a repeated postselection. The genuinely fixed mark time supplies the two exponents. At center, each is \(1/4\), and the bound need not become small if the shorter arc tends to zero as a fraction of the original period.

In the original positive position kernel \(a=B^b/\sqrt Z\), the recomputed *original* predictor \(h=m/a\) is bounded by \(v\). Put \(c=C^b/\sqrt{Z_Q}\) and \(h_Q=m_Q/c\) on \(c\ne0\). The [amplitude identity](2026-12-11-wilson-hard-cut-bridge-node.md) then yields
\[
\|h-h_Q\|_{L^2(|c|^2)}
\le\|m-m_Q\|_{S_2}+v\sqrt{2(1-\sqrt z)}.
\tag{3}
\]
The changed predictor may have no fourth moment. Its \(L^2\) norm costs at most \(v\), even in that case, because it cannot exceed \(\|m_Q\|_{S_2}\). Thus the two changed conditional means can be compared by applying (3) to each leg; the change of the law applied to the two **original** bounded predictors uses the previously paid affinity. Possible additional marked amplitude on \(c=0\) is included in (2), not declared to be reconstructed by (3). The [older two-source deletion criterion](2026-12-05-original-period-two-source-conditioned-deletion.md) has more flexible cuts and modular-weighted source charges. Equations (1)–(3) replace those charges only in this fixed same-transfer, fixed bounded site-mark setting. They do not bound the original conditional covariance or magically show it is small.

## 3. Genuine Wilson falsification of a square-root marked price

Take the actual compact SU(2) open square of the [bridge-node analysis](2026-12-11-wilson-hard-cut-bridge-node.md), but in the opposite coupling limit: \(\beta\downarrow0\), fixed even \(N\), and \(\lambda_j=[I_{j+1}(\beta)/I_1(\beta)]^4\). At zero spatial tilt \(B=K_\beta,\ C=K_\beta^{1/2}(I-|\chi_1\rangle\langle \chi_1|)K_\beta^{1/2}\). Thus \(\delta=\lambda_1^N/Z,\ \lambda_1\sim(\beta/4)^4,\ Z\to1\). The last assertion follows directly from the positive power series for the Bessel functions and its factorial bound in \(j\), uniformly for \(0<\beta\le1\). For the unchanged literal plaquette \(V=\cos x\), an actual matrix element is
\[
|\langle\chi_1,(m-m_Q)\chi_0\rangle|=\lambda_1^k/(2\sqrt Z).
\]
Swapping \(0,1\) supplies the corresponding \(r\) element. The deleted mark element is exactly zero on that removed representation at the reference point; no subtraction of comparable terms is needed. Consequently no bound uniform in this coupling family can replace the exponent \(\min(k,r)/N\) in (2) by a larger one using only \(\delta,v,k,r,N\). The comparison for a centered source is unchanged in these off-diagonal entries. This is an amplitude obstruction, not a corresponding claim of sharpness for the nonlinear predictor metric (3).

It persists with strictly **positive** spatial coupling on every sufficiently small positive-\(\beta\) regulated square: read \(X=K_\beta^{1/2}e^{uV/2}\) with the same midpoint projector, and fix \(\beta\) first. The bounded congruences are continuous in the required Schatten ideals; the normalized marked amplitude and deficit are continuous in \(u\). Choose \(u_\beta>0\) small enough to keep the exhibited entry at least half its reference size and the deficit within a factor of two. No uniform positive range of \(u_\beta\), isotropic weak-coupling lower bound, or result on the continuum source is claimed. At the kinetic reference the fixed-regulator vacuum gap is nonzero, so a gap elsewhere in a construction does not justify a uniform square-root error for such changes.

## 4. Decision and verification

The abstract estimate is an application of standard Schatten convexity and Hölder. The open-square lower bound is a scope control with the literal compact Wilson coefficients. Adding arbitrarily many independent unmarked gapped factors cancels their partitions in the normalized amplitude and does not make the full heat trace a necessary small parameter. Taking \(P=0\) leaves every signal unchanged, including in a gapless comparator such as transverse Maxwell or a log-soft spectral measure. Thus this estimate cannot certify decay, null exclusion, an inverse-5/2 trace moment, or a common gap. The genuinely missing inputs are a bound for the **complete physically normalized signed marks** in their true interacting joint law, and direct suppression of the surviving exterior contribution. Two serious attempts now exclude obtaining these from simple unmarked rarity or higher recomputed moments alone. Pivot to an actual joint two-source Wilson estimate rather than further improving the constants of this transfer comparison.

Reproducible [fixture](verify-wilson-marked-arc-partition-deficit.mjs): 4,500 exact integer matrix-power comparisons (including 254 noncommuting ordered matrix pairs and 1,125 sharp-constant Hilbert cases); 30 floating compact Wilson coefficient checks across five \(\beta\)'s and six arc placements. The finite power-series truncation checks corroborate the analytic scope test; they do not prove enrichment to isotropic continuum, separate referee acceptance, or originality.
