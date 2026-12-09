# The actual Wilson law assigns exponentially small weight to the precise coherent-sheet tube

December 9 UTC · Track A C/D1. The [exact tree-gauged coherent sheet](2026-12-09-tree-gauge-wilson-thermal-bridge.md) can carry a nondecaying conditional swap signal despite thermal-small link values. This time the estimate is on the **original interacting measure** of an unordered neighborhood of that sheet, not on conditional propagation: its probability is at most \(8^{-m}\) for \(m\ge L^2/5\) independent-pivot markers. The argument proves a uniform bounded scalar price density for arbitrary staples and a sharper cap bound. It pays any polynomially bounded source window on the specified tube, with the original two-replica law and physical normalization unaltered. It does not bound all coherent bridges or the full signed stress response.

## 1. Exact exterior-uniform scalar anti-concentration

Take the finite periodic isotropic SU(2) action \(\exp(\beta\sum_p W_p)\) relative to probability Haar, \(W_p=\Re\operatorname{tr}U_p/2\), at \(\beta\ge1\). Assume nondegenerate tori (no repeated links in a face), and use any original number of time slices in that geometry. Condition on all links except one pivot \(e\) belonging to a face \(p\). Quaternion coordinates for its Haar law are uniform on \(S^3\). The exact one-link conditional Wilson density is an exponential tilt \(e^{\lambda b\cdot x}\) for a unit vector \(b\), with \(0\le\lambda\le6\beta\), since there are six staples of unit quaternion norm. Fixing the other three links, \(U_p\) is related to the pivot by left and right unit multiplication and possibly inversion, all orthogonal. Thus after rotating coordinates the face's scalar part \(s=W_p\) is one chosen coordinate of an \(S^3\) tilt with **arbitrary** pole \(b\), not normally aligned with that coordinate.

For a self-contained estimate let \(d\) be the pole's first coordinate, \(A=\sqrt{1-s^2}\), \(B=\sqrt{1-d^2}\), and \(z=\lambda A B\). The Haar scalar density is \((2/\pi)A\,ds\), with uniform conditional \(S^2\) at fixed \(s\). The uniform \(S^2\) axial coordinate is uniform on \([-1,1]\), so the exact tilted density is
\[
 f(s)=\frac{2}{\pi Z_*(\lambda)}\,A\,e^{-\lambda[1-ds-AB]}\,\frac{1-e^{-2z}}{2z},
 \qquad Z_*(\lambda)=\int_{S^3}e^{\lambda(b\cdot x-1)}dH(x)
\]
with the continuous value at \(z=0\). The ordinary spherical exponential family is classical; cf. [Jung on von Mises–Fisher projection](https://projecteuclid.org/journals/electronic-journal-of-statistics/volume-15/issue-1/Geodesic-projection-of-the-von-MisesFisher-distribution-for-projection-pursuit/10.1214/21-EJS1807.full). Here the required line-coordinate estimate follows directly, without invoking an angular projection approximation.

For \(\lambda\ge1\), integrate over the cap of scalar coordinates along the **pole** in \([1-1/\lambda,1]\). There \(\sqrt{1-t^2}\ge\sqrt{1-t}\) and the weight is at least \(e^{-1}\); hence \(Z_*(\lambda)\ge 4(3\pi e)^{-1}\lambda^{-3/2}\). Also \((1-e^{-2z})/(2z)\le2/(1+z)\), and \(1-ds-AB=((s-d)^2+(A-B)^2)/2\). Setting \(x=\sqrt\lambda A,\ y=\sqrt\lambda B\) gives
\[
 f(s)\le3e\lambda\,\frac{x\,\exp[-(x-y)^2/2]}{1+xy}\le 6e\lambda .
\]
The last ratio is at most two: for \(y\ge x/2\) use \(x/(1+x^2/2)\le1\); for \(y<x/2\) use \(x e^{-x^2/8}\le2\). For \(\lambda\le1\) the whole normalized tilt is at most \(e^2\) relative to Haar and \(f(s)\le2e^2/\pi\). These constants also cover no staple and arbitrary cancellation. For the genuine scalar price \(X_p=\beta(1-W_p)\) the change of variables divides by \(\beta\); the result is
\[
 \Pr(X_p\in I\mid\text{exterior of }e)\le \min(1,100\,|I|)
\]
for **every** interval \(I\), not just near the identity or a fixed thermal range.

For \(0<\delta\le1\), the endpoint bound is stronger: the Haar probability of \(1-s\le \delta/\beta\) is at most \(4\sqrt2(3\pi)^{-1}(\delta/\beta)^{3/2}\). Multiply by the uniform full tilt height \(\max(e^2,(3\pi e/4)\lambda^{3/2})\) in the applicable regime. Using \(\lambda\le6\beta\) gives
\[
 \Pr(X_p\le \delta\mid\text{exterior of }e)\le\min(1,64\,\delta^{3/2}).
\]
Both bounds are independent of the original period, lattice volume, and all exterior fields.

## 2. Multiplication without independence assumptions on Wilson plaquettes

Choose marked faces \(p_i\) and one distinct pivot \(e_i\) per face so that **no plaquette contains two pivots**, including unmarked plaquettes. Conditional on all other links the actual action separates in these pivots. Each marked price depends on its own pivot and fixed exterior only. Neither Wilson plaquettes before conditioning nor the random exterior are assumed independent. Therefore any designated set of width-\(\delta\) intervals chosen from the exterior can be charged multiplicatively. In two independent replicas one may also condition on the complete other replica, so \(|X_p(U)-X_p(V)|\le\delta\) at a prescribed fraction \(\theta\) of these markers has probability at most \(2^m(200\delta)^{\lceil\theta m\rceil}\) when \(200\delta<1\), by a subset union. For the alternative event \(\min\{X_p(U),X_p(V)\}\le\delta\) at **every** marked face, condition on both exteriors and use the two cap bounds at each marker:
\[
 \Pr(\min\{X_{p_i}(U),X_{p_i}(V)\}\le\delta\ \forall i)
 \le (128\,\delta^{3/2})^m .
\]
The replica that supplies the small price can be different at every mark. This matters because a single choice of ordering of the unordered pair cannot in general be presumed. No dependence of the intervals or pivot placement on the removed variables is allowed without a separate selection cost.

## 3. Application to the exact coherent-sheet neighborhood

Use the previous sheet at \(x_1=x_4=0\), with a direction-1 active link over every site of the \(L\times L\) \(x_2,x_3\) plane, and direction-1/e4 boundary plaquettes running toward \(x_4=1\). Each boundary face has one active link with unordered template pair \(\{q,I\}\); its other three links have pair \(\{I,I\}\). Choose the active link as its pivot. Two possible pivots share some plaquette only when they are transverse nearest neighbors in the \(x_2,x_3\) torus. A greedy coloring with at most five colors (maximum degree four) gives a nonconflicting marker set of \(m\ge L^2/5\) faces, including periodic wrapping cases.

Let \(E_\eta\) be the unordered neighborhood in the specified exact tree gauge: for the links of the marked faces the actual unordered pair can be bijectively matched to each template pair with each chord error at most \(\eta/\sqrt\beta\). This requires a match **within each link**, with no agreed labeling between links or agreement of a globally named replica. For any actual labeling at a marked face, one replica has a member near the identity on the active link; that same replica's other three links there are all near the identity because both corresponding template entries are \(I\). The chord triangle inequality and bi-invariance give that replica's plaquette chord at most \(4\eta/\sqrt\beta\). Therefore, for the original gauge-invariant face prices, at least one replica has \(X_p\le8\eta^2\) at each marker. This implication holds for **every** labeling of the unordered pairs. It is accordingly safe to pay a projected event in the unordered-pair law using the original gauge-invariant probability; we do not confuse a rare ordering of otherwise common pairs with a rare unordered event.

At \(\eta=1/32\), \(\delta=8\eta^2=1/128\) and \(128\,\delta^{3/2}=1/\sqrt{128}<1/8\); hence
\[
 \Pr(E_{1/32})\le 8^{-m}\le \exp[-(\log 8)L^2/5].
\]
For fixed transverse physical extent this is \(\exp[-c/a^2]\). A predeclared finite union of translates with cardinality polynomial in \(a^{-1}\) preserves superpolynomial suppression. No assertion is made for the union of all adaptive sheets or for larger thermal chart neighborhoods.

## 4. True source-weighted debit, and what is not paid

For real original-law marks \(F,G\), write \(\Delta_F=F(U)-F(V)\) and similarly for \(G\). Since each replica marginal is unchanged, \(\|\Delta_F\|_p\le2\|F\|_p\). For any fixed \(p>2\), including the \(p=\infty\) limit,
\[
 \tfrac12\left|\mathbb E[\mathbf1_E\Delta_F\Delta_G]\right|
 \le 2 \|F\|_p\|G\|_p\,\Pr(E)^{\,1-2/p}.
\]
This pays the actual specified tube contribution to the separated covariance or its exact parity-bridge part, keeping the marked normalization as it stands. It covers the two previous thermal-energy plaquette probes (each absolute norm at most \(\beta\)); it also pays any native finite-cutoff normalized insertion with an **independently established polynomial** \(L^p\) bound, not an assumed one. Multiplying by a polynomial of the number of predetermined locations or windows is harmless; dividing by an unproved, possibly exponentially attenuated Wilson loop is not. The earlier conditional counterexample remains valid and prevents substituting a uniform bound on every start.

The quantitative gain is that the precise aligned coherent sheet is now paid in the original law, not that every long parity bridge forces narrow matched prices. The latter implication is unproved and probably needs vector/neutral-angle structure: signed matrix products are sensitive to orientations invisible to scalar prices. Typical surviving neutral configurations, the actually signed normalized stress response, and the inverse-5/2 remain unpaid. Neither Maxwell nor log-soft/hidden-state controls are excluded by local anti-concentration alone; no physical mass gap or common threshold follows. This is an original-law, fixed-physical-size exceptional weight estimate only.

[Executable witness](verify-wilson-plaquette-anticoncentration.mjs): 162,108 directional-density grid checks, 108 independent normalization quadratures, 324 cap controls, 117 periodic pivot packings with 2,332,824 neighbor checks, and four exact numerical constant checks. Floating-point grid and integrals are checks of the analytic proof, not a certification of its continuum claims or external referee review.
