# Actual joint Haar limit for raw winding arrays with source-aware deleted links

December 11, 2026 UTC · Track A C/D1 · base 5907f97800c6d84346691ba835b82171d52c3882.

**Result.** The actual isotropic periodic compact SU(2) Wilson law makes even a whole dense array of **adjacent raw straight winding holonomies** jointly close to independent Haar, conditional on the unrefreshed links. One can generally keep a prescribed source support fixed. This is a relative joint-density estimate, so it controls positive source-weighted singular tests, not merely low moments. Two adjacent raw loops' scalar traces remain separated in mean square even at vanishing physical separation. The most central loop in a large raw array has inverse-square moment growing as \(K^{2/3}\), whereas any one loop pays the radius-\(r\) inverse-square cap at order \(r\). Therefore neither spatial averaging of many raw loop traces nor substituting their nearest-center angle can reconstruct the coherent low coordinate seen by the full normalized stress.

## 1. A selection retaining the actual support

Fix one spatial direction \(j\) on the original periodic nonaliasing Wilson lattice. The winding lines in that direction are indexed by three **transverse** cell coordinates, one of which may be periodic Euclidean time. Denote the line lengths in edges by \(M\), the number of chosen lines by \(K\). These full parallel lines have disjoint links but adjacent ones can appear together in a plaquette. We do not assume they are conditionally independent if all their links are selected.

The Cartesian product of the three transverse cycle graphs has a proper three-coloring: color a path by alternating 0,1 and use color 2 on the last vertex of each odd cycle; take the sum of the three colors modulo 3. Any allowed subset of lines inherits this coloring. At any longitudinal index \(t\in\{0,\ldots,M-1\}\), keep only links whose line has color \(c_t\). Exclude every link used by the complete prescribed source stencil(s) or another data set that must remain fixed. A plaquette with two edges in direction \(j\) meets parallel neighboring lines at the **same** longitudinal index, which have different colors. Every other plaquette contains zero direction-\(j\) edges. Thus each plaquette contains at most one selected link; the full compact path law conditionally factors on the selected links, whatever the original coupling, time period, and exterior geometry. This is the exposed-link idea behind [the rigorous Wilson perimeter upper bound](https://www.sciencedirect.com/science/article/pii/0370269382908152), but used on all harmonics and on a whole tagged array.

For arbitrary fixed forbidden-link masks, let \(L_x\) be the number of eligible longitudinal locations on a line \(x\). There is a common deterministic color sequence with at least \(L_x/6\) selected links on every line provided \(\sum_x e^{-L_x/24}<1\). To see this choose the \(c_t\) independently uniformly from three colors; on each individual line the count is binomial \((L_x,1/3)\). The lower-tail event below half its mean has probability at most \(e^{-L_x/24}\) by the exponential Markov inequality (or its elementary multiplicative Chernoff form), and the union bound does not require independence across lines. Fix one successful sequence **before** sampling the field; no selection uses observed holonomy, source value or noise. In particular a fixed positive fraction of eligible physical length on each line suffices throughout a fixed-size box for all small \(a\). For a global source occupying every link the condition can fail, and is not assumed. The proof does not introduce a disjoint exterior law; it conditions the original probability law while retaining the full actual source whenever its support admits the selection.

## 2. Exact conditional law and relative error

Let \(\mathscr H\) contain all unselected links. Conditionally on \(\mathscr H\), the \(m_x\) selected links on each line are independent translated central SU(2) Wilson tilts with \(0\le b\le6\beta\). Other factors in its ordered winding product are now deterministic. Multiplying a central tilt by deterministic quaternions on either side gives another translated central tilt, with the same mean-zero \(L^2\) convolution contraction and one-link endpoint density bound. The paths on distinct lines are disjoint, so the resulting \(U_x\)'s are now jointly independent **conditional on this one common \(\mathscr H\)**. They are not replaced by an independent thermal model.

The [single raw-loop Fourier estimate](2026-12-11-wilson-cubic-holonomy-timelike.md#3-what-the-actual-wilson-law-can-pay-and-exactly-for-which-coordinate) gives, also with deterministic intervening factors,
\[
 \|p_x-1\|_\infty\le \epsilon
 :=C(1+\beta)^{3/2}
 \exp\{-c(m_{\min}-2)/(1+6\beta)\},\qquad
 m_{\min}=\min_x m_x\ge2 .
\]
Indeed after subtracting constants, the two end factors use their \(L^2\) norms and all intervening translated convolutions use the same mean-zero contraction. Write \(\pi\) for Haar probability on SU(2). For \(\epsilon<1/2\) the product of all \(p_x\)'s lies in \(\left[(1-\epsilon)^K,(1+\epsilon)^K\right]\) pointwise. Its deviation from one in \(L^\infty(\pi^{\otimes K})\) is bounded by \(e^{2K\epsilon}-1\), uniformly in \(\mathscr H\). This controls **relative** errors even on events far rarer than \(e^{2K\epsilon}-1\): for every nonnegative Haar-integrable array functional \(G\) and possibly signed \(F\in L^2\) measurable on \(\mathscr H\),
\[
 (1-\epsilon)^K E|F|^2\,\pi^{\otimes K}(G)
 \le E_{\rm Wilson}[|F|^2G((U_x)_x)]
 \le (1+\epsilon)^K E|F|^2\,\pi^{\otimes K}(G).
\]
Integrability extends by monotone approximation. No bare upper bound on \(|F|\) is required; its actual norm and physical multiplier are unchanged. At fixed physical dimensions and period, \(K=O(a^{-3})\), \(m_{\min}\gtrsim a^{-1}\) with macroscopic eligible length, and \(\beta=O(\log(1/a))\) give \(K\epsilon=o(a^A)\) for any fixed \(A\). More generally only the displayed product budget must be small; infinite volume, growing period or a dense source cannot be interchanged without supplying it. The conclusion is a bare line estimate, not an infrared limit uniform under all geometries.

## 3. Why this disqualifies a coherent raw-loop surrogate

Let \(Y_x=\operatorname{ReTr}(U_x)/2\), so Haar mean zero and variance \(1/4\). For any two different lines, including transverse neighbors one mesh step apart,
\[
 E[(Y_x-Y_y)^2\mid\mathscr H]=\tfrac12+O(\epsilon),
 \qquad \operatorname{Var}(Y_x\mid\mathscr H)=\tfrac14+O(\epsilon).
\]
The constants do not grow with \(K\) (use the two-coordinate marginal). Thus raw unit traces cannot be mean-square samples of one smooth scalar harmonic, even with arbitrary off-selected source weight, at fixed adjacent physical separation tending to zero. If \(H_x\) is any square-integrable \(\mathscr H\)-measurable coherent prediction, then \(E[(Y_x-H_x)^2\mid\mathscr H]\ge 1/4-O(\epsilon)\) by conditional variance. Under the same relative comparison the average of \(K\) traces has mean-square \((1+o(1))/(4K)\) when \(K\epsilon\to0\): it collapses to zero, not to a nontrivial external angle. These claims concern gauge-invariant traces; they do not rely on comparing based holonomies in arbitrary gauges.

The **nearest-center selection** is not fixed by averaging. Let \(D_x=d(U_x,\{\pm I\})\), \(D_*=\min_x D_x\), in geodesic angular distance. Haar class density gives the exact per-loop cap
\[
 v(r)=\pi(D_x\le r)
     = (2r-\sin2r)/\pi=(4/(3\pi))r^3+O(r^5)
 \quad(0\le r\le\pi/2).
\]
Thus \(K^{1/3}D_*\) tends, conditionally and uniformly along small-\(\epsilon\) sequences, to the law with survival \(e^{-c_0s^3}\), \(c_0=4/(3\pi)\). For fixed \(s\) use conditional independence and cap probabilities in \([(1-\epsilon)v,(1+\epsilon)v]\). For any \(0<\alpha<3\), the inverse moment also converges uniformly:
\[
 K^{-\alpha/3}E[D_*^{-\alpha}\mid\mathscr H]
    \longrightarrow c_0^{\alpha/3}\Gamma(1-\alpha/3).
\]
Use the layer cake for \(X^{- \alpha}\), \(X=K^{1/3}D_*\). The probability near zero is bounded by \(C s^3\) from the union bound and the conditional one-loop density bound; this supplies an integrable \(C\,t^{-3/\alpha}\) tail in \(t=X^{-\alpha}\). Fixed-\(s\) convergence then passes through the layer cake. The constant follows by writing \(c_0 X^3\) as a unit exponential in the limit. The result holds also after averaging against \(|F|^2/E|F|^2\) for any nonzero allowed source. For inverse-square cost at \(K\asymp a^{-3}\) this is \(\asymp a^{-2}\), despite the one-line \(O(r)\) cap debit. This is a precise incompatibility between individual raw rarity and a minimum-angle collective substitution, not evidence of a physical divergence of stress.

## 4. Decision

Even the whole raw array with retained source support does not reveal a common harmonic mode. The difference with a spatially coherent flat-connection coordinate is detectable directly in the **actual interacting Wilson measure**, not just by imposing a Gaussian comparator or independent neighboring bands. This does not rule out a renormalized or genuinely covariantly smoothed holonomy whose response uses shared plaquettes; its law and dependence on the literal stress have to be established, rather than inherited from the bare array. Pivot from raw winding coordinates to the interacting signed retained-cut force and coherent curvature. The quadratic/cubic soft-mode controls, Maxwell, rare relative amplification, and surviving neutral sector are not resolved by the array theorem. No stress tail, inverse-5/2 moment, null exclusion, common threshold, or original publication priority follows.

[Independent finite fixtures](verify-source-aware-winding-array.mjs): 2,382 transverse cycle edges, 192,942 elementary conflict checks including odd and even side lengths, 4,200 masked line allocations, 35 exact-Haar cap comparisons and five inverse moment integrations. The compact conditional-density and limiting claims use the analytic argument above; no separate referee.
