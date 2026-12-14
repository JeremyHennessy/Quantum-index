# Paper I: a genuinely repeated compact Wilson seam rules out the original-law L² endpoint

December 14, 2026 UTC · Track B1 · exact base 9824a85a85392e5c12fb8940cb9a5f2c72d475ed. Additive to the [original-period manuscript packet](PAPER-I-ORIGINAL-PERIOD-CONSOLIDATED-2026-12-13.md) and its [finite-\(p\) source extension](PAPER-I-ORIGINAL-LP-REFEREE-2026-12-14.md). Internal proof and separately executed finite checks, not independent external peer review or a scientific priority claim. Frozen manuscript unchanged.

**Result.** The earlier one-hit argument excluded \(p<2\) and left \(p=2\) open for the *full admitted class*. That endpoint now fails in the actual compact law, already with **two** consecutive valid kinetic seam edits. An actual admitted column of edits, one at each native time step and no change to the period, excludes arbitrary unchanged marks measured in \(L^p\) for
\[
 1\le p\le \frac{1250}{477}=2.6205\ldots .
\]
Fundamental SU(2) and standard SO(3) both obey the obstruction. It applies to the positive trivial-color mask and can be witnessed by a **fixed, bounded gauge-invariant indicator**, not just an abstract norm-dual source varying with the coupling. No inference is made about the physical stress mark or the mass gap. This does not settle the \(p=2\) threshold for an isolated *single* edit.

## 1. An admissible geometry, not a quadratic surrogate

Work on the actual periodic isotropic four-dimensional torus with all sides \(L\), \(8\mid L\); \(V=L^4\), original temporal period \(N=L\), probability Haar and original Gauss averaging. Pick one stored spatial link in direction 1 with tail at the spatial origin. A singleton partial rotation at that tail in the kinetic insertion on the neighboring time step edits exactly one \(01\) temporal plaquette. Spatial half-actions remain unchanged as in the existing one-hit construction. Use either two consecutive such steps, or all original steps, with independent rotations \(h_j\) inside the trivial-color mask. There is only one edit on each time strip. In each strip lift the same adjacent \(12\) spatial square to obtain the literal single-exposed witness cube. In that strip only the one chosen temporal face is changed; adjacent cubes share a spatial end face, which is counted at most twice under the manuscript's guard. This remains true when the column closes through the original periodic seam. Temporal faces never alias between steps. In particular no extra rotation at the other end of the spatial link, enlarged time period, or multiple same-strip edit is needed.

Use the exact definitions \(W_h=e^{-\beta S_h}\), \(d\mu_\beta=W_0\,dU/Z_\beta\) and \(R_J(U)=\int W_h/W_0\,dh\). For fields and edits chosen in a common circle, cancellation of the affected plaquette angles is exact. In the two groups under consideration the cost is \(c_\rho(1-\cos\theta)\), where \(c_\rho=1\) for SU(2) and \(c_\rho=2/3\) for standard SO(3). Compact perturbations away from the circle will be controlled by strict inequalities and positive Haar measure; no assumption that typical fields lie in this circle is used.

## 2. Projection criterion and a fixed indicator

Let \(Q\) be the real orthogonal projection of plaquette cochains onto the image of the real edge curl. If a unit real vector \(b\) on the edited plaquettes is an eigenvector of the restriction of \(Q\) to those plaquettes with eigenvalue \(\lambda\), then \(x=Qb\) is a true curl, \(\|x\|^2=\lambda\), and \(x|_J=\lambda b\). Choose a real edge primitive and exponentiate it with a small fixed multiplier \(t\) in the chosen circle, inserting \(-t x|_J\) (with the proper face orientation) at the chosen edits. On these actual compact fields,
\[
 S_0=\tfrac{c_\rho}{2}t^2\lambda+O(t^4),\qquad
 S_h=\tfrac{c_\rho}{2}t^2\lambda(1-\lambda)+O(t^4).
 \tag{1}
\]
Thus for any finite \(p\ge1\) with \(1-1/p<\lambda\), choose \(t>0\) small enough that \(S_0/p-S_h\) is strictly positive at one full compact field and twist tuple. It persists on open product neighborhoods \(U\in E_0,\ h\in H_0\) with \(m_0/p-M_h>c>0\), where \(m_0=\inf_{E_0}S_0\) and \(M_h=\sup_{E_0\times H_0}S_h\). This uses the genuine compact action, not a Gaussian approximation for an integral or a statement about an unphysical angular law.

Saturate \(E_0\) by the usual lattice gauge action to obtain a measurable gauge-invariant set \(E\), independent of \(\beta\). The infimum \(m_0\) is unchanged. For each \(U\) in \(E\) the same integrated lower holds with a gauge-conjugated twist neighborhood, of the same Haar measure (\(h\) transforms at the chosen root of its seam). Equivalently \(\int W_h(U)dh\) is gauge invariant; a gauge closure can be taken as the union of the open translates, without fixing a local gauge. With \(F=1_E\) and \(Z_\beta\le1\),
\[
 \frac{\left|\int F R_J\,d\mu_\beta\right|}{\|F\|_{L^p(\mu_\beta)}}
 \ \ge\ |H_0|\,|E|^{1-1/p}\,
       Z_\beta^{-(1-1/p)}e^{\beta(m_0/p-M_h)}
 \ \ge\ c_E e^{c\beta}.                                             \tag{2}
\]
This includes \(p=1\). For the trivial mask the intended per-hit factor at large \(\beta\) is \(\beta^{-3/2}\), and even a constant relative-norm bound fails by (2) at fixed \(L\) and fixed exact hit list. Absolute expectation bounds, if valid for all bounded marks, are not contradicted: the original event has small measure, and the ratio in (2) is relative to its actual original-law norm.

## 3. Two consecutive seams: strict failure of the full-class endpoint

For the Fourier variable \(k\), write \(a_i=|e^{ik_i}-1|^2=2-2\cos k_i\), \(D=\sum_i a_i\), and omit the single zero mode from fractions with denominator \(D\). In a \(01\)-plaquette component the curl projection has multiplier \((a_0+a_1)/D\), from exterior product with the discrete difference vector. The zero mode is zero. Its on-face diagonal is \(\alpha=(1-1/V)/2\) by the exchangeability of the four axes. Let
\[
 c_j=\frac1V\sum_{k\ne0} (1-a_j/2)\frac{a_0+a_1}{D}.
\]
Since \(c_0=c_1,\ c_2=c_3\) and \(\sum_j (1-a_j/2)=4-D/2\), one gets \(c_0+c_2=-1/V\). Swapping coordinates 0 and 2 inside the sum gives
\[
 c_0-c_2=-\frac1{4V}\sum_{k\ne0}\frac{(a_0-a_2)^2}{D}.
\]
Thus for the antisymmetric normalized vector supported on the two consecutive temporal faces,
\[
 \lambda_2=\alpha-c_0
 =\frac12+\frac1{8V}\sum_{k\ne0}\frac{(a_0-a_2)^2}{D}>\frac9{16}.
 \tag{3}
\]
To check the last strict inequality, with \(E_k\) the uniform full momentum average use the exact moments \(E_k(a_0-a_2)^2=4\) and \(E_k[(a_0-a_2)^2 D]=32\) (single-coordinate moments \(2,6,20\); the inequality is strict because \(D\) varies on the nonzero weighted support). Weighted Cauchy–Schwarz gives \(E_k[(a_0-a_2)^2/D]>16/32\). Equation (1) now gives strict negative action difference against the \(L^2\) requirement, with a two-seam example even at \(p=16/7\) by (3). The relative sign between consecutive seams matters. Testing only disjoint one-face variances or copying a positive scalar diagonal would miss this direction.

## 4. Full time column: an exact stronger obstruction

The restriction of \(Q\) to the same spatial anchor over all native time steps is circulant. The alternating mode \(b_t=(-1)^t/\sqrt L\) is an exact eigenvector. Its temporal frequency is \(\pi\), so \(a_0=4\) and the eigenvalue is
\[
 \lambda_{\rm col}
  =E_{\mathbf k}\frac{4+a_1}{4+a_1+a_2+a_3}
  =\frac13+\frac83 E_{\mathbf k}(4+a_1+a_2+a_3)^{-1}.
\]
The second equality uses exchangeability of the spatial axes, not any continuum limit. Put \(Y=(a_1+a_2+a_3)-6\). On the even torus translation of all three spatial momenta by \(\pi\) makes \(Y\) symmetric, with \(|Y|\le6\), \(E Y^2=6\) and \(E Y^4=90\). Then
\[
 E(10+Y)^{-1}=\tfrac1{10}E\left(1-Y^2/100\right)^{-1}>
 \tfrac1{10}(1+6/100+90/10000),
 \qquad \lambda_{\rm col}>\tfrac{773}{1250}.
 \tag{4}
\]
The remainder is strictly positive since \(Y\) is not almost surely zero. Equations (1)–(2) prove the stated \(p\) range including the rational endpoint. More precisely the construction for each fixed \(L\) excludes \(p<1/(1-\lambda_{\rm col}(L))\). The fixed finite fixture gives \(\lambda_{\rm col}(8)\simeq0.619059\), not a claim about the optimal repeated-mask threshold. A four-dimensional numerical extrapolation or an increase in the native period with \(\beta\) is unnecessary.

## 5. Interpretation, precedent and limits

- Amend the manuscript's claim from “\(L^2\) endpoint unresolved” to “false for the admitted repeated class; isolated single seam unresolved.” The established upper for sufficiently large finite \(p\) survives. The strongest envelope between the proved obstruction and the available high-\(p\) upper is still unknown. The result rules out replacing the existing large-\(p\) source budget by the ordinary thermal Hilbert norm **for all** source marks.
- [Draper–Gupta §3.3](https://arxiv.org/html/2610.23681v1#S3.SS3) gives the group-averaging projector/path identity for partial representations. The theorem here uses the original kinetic single-face edit and its adjacent/time-column placement to disprove a specific relative original-law source norm estimate. It does not claim that the group averages, Fourier curl projection, or Hilbert norm duality are new. The explicit geometry and fixed original-field counterexample are the comparison point; no comprehensive priority assertion follows. The inherited literature and its operator-slot distinctions remain intact.
- This is an actual compact coherent-field test that has a Gaussian analogue, not a mass-generation argument. The event is a rare source-weighted amplification example; it need not describe typical Gibbs fields, correlated exterior means, the physical stress source, low physical energies or the inverse-\(5/2\) target. It does not alter manuscript readiness B or authorize external contact.
- The [fixture](verify-paper-i-adjacent-l2-obstruction-2026-12-14.mjs) independently sums the Fourier projectors on \(L=8,16,24\) and curls a real edge primitive on all 24,576 oriented plaquettes at \(L=8\). It verifies the exact edited column and the compact sign at three small amplitudes at the rational claimed endpoint, and separately rejects extrapolating that sign to a larger amplitude. Those executable checks supplement, rather than replace, the strict analytic small-amplitude argument.
