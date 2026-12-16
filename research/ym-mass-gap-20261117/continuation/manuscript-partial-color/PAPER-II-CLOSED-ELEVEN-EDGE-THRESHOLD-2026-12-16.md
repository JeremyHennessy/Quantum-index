# The exact onset of eleven simultaneous soft pair cuts on the six-carrier SU(2) singlet

December 16 UTC · Track B additive companion · base 74ad8ea5cc9e5ee5c66df0d4097cde7e71227101. Readiness B; no Wilson transfer or mass-gap claim.

Write \(V_n\) for highest weight \(n\), physical spin \(n/2\). Let \(E=\{Xi,Yi:i=a,b,c,d\}\cup\{ab,ac,XY\}\) and \(B_{n,\alpha}=\sum_{e\in E}P_e(J\le\lfloor\alpha n\rfloor)\) on \(\operatorname{Inv}(V_n^{\otimes 6})\). The range is defined by pair spin \(J\), not its doubled highest weight. For each fixed interior ratio the difference between the largest eigenvalue and the stated integer is \(O_\alpha(e^{-c_\alpha n})\):
\[
\begin{array}{c|ccc}
\alpha & (0,1/2)&(1/2,\sqrt{2/5})&(\sqrt{2/5},1)\\
\lim_{n\to\infty}\|B_{n,\alpha}\| &8&10&11.
\end{array}
\]
The ratios \(1/2\) and \(\sqrt{2/5}\) themselves are not settled. In particular the previously unresolved \(1/\sqrt 3\) is now inside the 10 regime. The difference between \(1/\sqrt3\) and \(\sqrt{2/5}\) detects the effect of the singlet restriction: on the unrestricted six-fold tensor product the norm is already asymptotically eleven for \(\alpha>1/\sqrt3\) (and at most ten up to an exponential error below that value).

## 1. Sharp closed geometry, with a quantitative margin

For a unit-vector configuration write \(S=\sum_i u_i\) and \(m_{ij}=|u_i+u_j|/2\). The hub \(X\) sees every other vertex. If all eleven edges satisfy \(m_{ij}\le\rho\), then
\[
u_X\cdot S\le 1+5(2\rho^2-1)=10\rho^2-4.
\]
For \(\rho<\sqrt{2/5}\), the all-eleven mask thus requires \(|S|\ge4-10\rho^2>0\). This uses the geometry of exactly one full-degree hub, not the clique obstruction for arbitrary frames.

The bound is attained in a closed configuration. Put
\[
\begin{aligned}
X &= (\sqrt{3/5},0,\sqrt{2/5}),&
Y &= (-\sqrt{3/5},0,\sqrt{2/5}),\\
a=d &= (0,3/\sqrt{10},-1/\sqrt{10}),&
b=c &= (0,-3/\sqrt{10},-1/\sqrt{10}).
\end{aligned}
\]
The six directions sum to zero. Nine edge dot products (the hub edges and \(XY\)) equal \(-1/5\), and \(ab,ac\) equal \(-4/5\). The maximal \(m^2\) is therefore \(2/5\). This geometry is forced at the closed optimum up to orthogonal equivalence: equality at both hubs forces all ten hub incidences to attain dot product \(-1/5\). The leaf vectors then lie on the intersection of the sphere with the two independent affine planes given by these dots, hence have just two choices. Closure requires two of each; the two chords require \(b,c\) opposite to \(a\) in this two-choice sense, hence \(d\) shares \(a\)'s choice.

## 2. A singlet **operator** bound, not just trial-state exclusion

Use the [prior coherent-mask inequality](PAPER-II-CUTOFF-SPECTRAL-TRANSITION-2026-12-16.md): fix \(\alpha<\rho<\sqrt{2/5}\), and let \(Q_e\) integrate \(|w(u)\rangle\langle w(u)|\) in the product coherent resolution over \(m_e\le\rho\). Here \(w\) is the normalized raw six-carrier product and the resolution measure has total mass \((n+1)^6\). Pair multiplicity-free reduction and the one-axis binomial tail give \(P_e\le Q_e+(n+1)^2e^{-n(\rho-\alpha)^2}I\). This bound holds on the full tensor product. Pointwise the sum of masks is bounded by \(10+1_{\{|S|\ge4-10\rho^2\}}\); to use that inequality on the singlet we must pay the mass of the nonclosing set in **operator norm**.

Let \(\Pi\) be the singlet projector. For \(S\ne0\), a total angular momentum measurement along \(S/|S|\) is the sum of \(6n\) independent spin-\(1/2\) measurements on \(w\). Its mean is \(n|S|/2\). The singlet lies in the zero magnetic-number subspace on that axis. Hoeffding therefore yields
\[
\|\Pi w\|^2\le \Pr(M\le0)\le e^{-n|S|^2/12}.
\]
Integrate the trace of the positive compressed coherent resolution on the nonclosing set. Its operator norm is at most its trace, at most \((n+1)^6e^{-n(4-10\rho^2)^2/12}\). Consequently
\[
\|B_{n,\alpha}\|\le 10+11(n+1)^2 e^{-n(\rho-\alpha)^2}
 +(n+1)^6e^{-n(4-10\rho^2)^2/12}.
\]
This is uniform over every normalized six-carrier singlet, including states that are not coherent products. For \(\alpha<1/2\) the earlier triangle-free graph bound gives eight; for all \(\alpha>1/2\) the previous closed trine gives a lower bound tending exponentially to ten. No separate estimate is needed at \(\alpha=1/\sqrt3\).

## 3. Eleven genuine projections simultaneously close to one

For \(\alpha>\sqrt{2/5}\), take the closed witness in §1. The axis-averaged high-\(J\) tail of the prior note applies to **all eleven** edges with a strict common margin. In detail, for \(m_e<\gamma<\alpha\) and any measurement axis, the mean of the pair magnetic number is at most \(nm_e\). Its probability of reaching \(\lceil\gamma n\rceil\) is exponentially small by the \(2n\)-spinor tail. Rotation averaging of that spectral projection acts by \((J-\lceil\gamma n\rceil+1)_+/(2J+1)\) on the spin-\(J\) irrep, bounded uniformly below for \(J>\lfloor\alpha n\rfloor\) at large \(n\). Thus every pair's squared rejection norm is exponentially small for the raw coherent product.

Normalizing after Haar projection costs only a power of \(n\). For this explicit witness the quadratic matrix \(\sum_i(I-u_i u_i^{\rm T})\) is diagonal with entries \(24/5,12/5,24/5\); closure cancels the linear term. The norm-squared formula integrates \(\prod_i(s+i x\cdot u_i)^n\) on unit quaternions. Its modulus is strictly below one off the two identity caps; each cap gives the same positive Gaussian leading term of order \(n^{-3/2}\), since the central sign is \((-1)^{6n}=1\). Domination follows from the positive quadratic matrix. All \(P_e\) commute with \(\Pi\), so each normalized rejection remains exponentially small. Summing squared rejection norms proves the 11 lower bound by the Rayleigh quotient. The actual projectors need not commute with one another, and this is not claimed to give an exact finite-\(n\) joint eigenspace.

## 4. Falsification controls and precedent

On the full tensor product take \(X,Y,a,b\) to be the four regular tetrahedral directions, put \(c=b,d=a\), and do not project. All eleven edges then have dot \(-1/3\), so the same pair tail proves attainment above \(1/\sqrt3\) without singlet closure. The \(X,Y,a,b\) clique and the usual positive-mask bound exclude all eleven strictly below \(1/\sqrt3\). This is a negative control on the new result: forgetting the singlet projection predicts the wrong threshold by a nonzero interval.

[Livine–Speziale, §3, equations (14)–(15), (25)–(26)](https://arxiv.org/pdf/0705.0674#page=10) already provide coherent intertwiners, the preference for closed configurations, and the noncollinear saddle normalization. Neither those ingredients nor the general use of a concentration tail is asserted original. The proposed contribution here is the sharp graph-specific onset in the **operator spectrum**, matching a quantitative global singlet projection upper bound to an explicit closed witness, and the separation from the unrestricted tensor result. Mathematical extension supported internally; priority remains unresolved. The exact-arithmetic companion checks the Gram geometry, the uniqueness combinatorics and the clique control. These fixtures do not substitute for the operator proof.

This is the *upper* edge of a representation-projector sum, not a physical excitation energy, lower positive edge, source estimate, or evidence for the Yang–Mills mass gap. Paper II remains separate from the frozen manuscript. Next manuscript question: decide what can be proved at the critical ratios without assuming commutation or replacing exact truncations by smooth masks. Return the next primary work batch to the original physically normalized Wilson source.
