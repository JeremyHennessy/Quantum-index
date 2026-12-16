# A sharp first cutoff transition in the eleven-cut SU(2) spectral edge

December 16 UTC · Track B additive companion · base 2a0d8101dc2c76f1a47888812ecba322e0d8005f. Readiness B; not a physical transfer result.

Let \(E=\{Xi,Yi:i=a,b,c,d\}\cup\{ab,ac,XY\}\); on \(\operatorname{Inv}(V_n^{\otimes6})\) sum the eleven genuine pair-spin projections onto \(J\le q_n=\lfloor\alpha n\rfloor\), giving \(B_{n,\alpha}\). For each *fixed* ratio in the following open ranges there are constants \(C_\alpha,c_\alpha>0\) with
\[
 \begin{array}{ll}
 0<\alpha<1/2: & |\|B_{n,\alpha}\|-8|\le C_\alpha e^{-c_\alpha n},\\
 1/2<\alpha<1/\sqrt3: & |\|B_{n,\alpha}\|-10|\le C_\alpha e^{-c_\alpha n}.
 \end{array}
\]
The estimate is also exact asymptotically in the individual \(++\) symmetry sector for both \((X\,Y),(b\,c)\). This strengthens the [literal quarter result](PAPER-II-ELEVEN-CUT-UPPER-SPECTRUM-2026-12-16.md) from a single ratio to two open regimes and finds a jump in the limiting maximum. The two boundary ratios and ratios above \(1/\sqrt3\) are not decided.

## 1. Operator upper bounds: the geometric mask is stronger than a cut

For angle-free notation use \(m(u,v)=|(u+v)/2|\). Fix any intermediate \(\rho>\alpha\) and integrate the product coherent rank-one projectors over \(m(u,v)\le\rho\) with the usual \((n+1)d\Omega/(4\pi)\) identity-resolution measures. This defines the invariant pair operator \(Q_e\). It commutes with \(P_e\) by multiplicity-free SU(2) decomposition and satisfies \(0\le Q_e\le I\). Outside the mask, measure total spin along \(u+v\), with mean \(n m(u,v)\). Spin \(J\le q_n\) implies every magnetic number is \(\le q_n\); Hoeffding on the \(2n\) independent spinors bounds the corresponding probability by \(\exp[-n(\rho-\alpha)^2]\). Integrating gives \(\operatorname{Tr}(P_e(I-Q_e)P_e)\le(n+1)^2e^{-n(\rho-\alpha)^2}\), hence the full-pair operator bound \(P_e\le Q_e+(n+1)^2e^{-n(\rho-\alpha)^2}I\). Integrate its sum using the full six-carrier identity resolution.

If \(\rho<1/2\), any three masked edges forming a triangle would give pairwise \(u_i\cdot u_j\le 2\rho^2-1<-1/2\), contrary to \(0\le|\sum_{i=1}^3 u_i|^2\). A **triangle-free** subgraph of this particular eleven-edge graph has at most eight edges. If \(XY\) is present, at most one edge per leaf can join the hubs and at most two leaf chords remain, giving seven. If \(XY\) is absent and there are seven or eight hub–leaf edges, both leaf chords are forbidden: each chord's endpoints share at least one hub. Otherwise at most six hub–leaf edges plus the two chords survive. This proof does not require the masked graph to be bipartite.

If \(\rho<1/\sqrt3\), the four directions on the literal clique \(X,Y,a,b\) cannot have all six pairwise dot products less than \(-1/3\), again by the squared sum. At least one of the eleven edges is missing, hence every mask has at most ten. These mask bounds control *all* vectors, not just singlets shaped like the trial states.

## 2. Lower bounds: convert a measurement tail to a pair-spin tail

For fixed \(u,v\) with \(m=m(u,v)<\alpha\), choose \(m<\gamma<\alpha\). On every axis the mean total spin measurement is at most \(nm\); the event \(M\ge\lceil \gamma n\rceil\) has probability at most \(e^{-n(\gamma-m)^2}\). By averaging this spectral projector over rotations, its restriction to the \(J\)-irrep becomes \((J-\lceil\gamma n\rceil+1)_+/(2J+1)\) times identity. On \(J>q_n\) that fraction is at least a positive constant depending on \(\alpha-\gamma\) for all sufficiently large \(n\), since \(J\le n\). Consequently the *true pair-spin rejection* (not one-axis rejection) has exponentially small squared norm on the coherent product. A same-direction edge starts in exact maximal pair spin \(n\), so is annihilated identically when \(\alpha<1\).

For the value eight use the balanced two-direction assignment \(X,Y,a\) on one pole and \(b,c,d\) on the other. Its crossing edges have \(m=0\); the squared projection norm to the singlet equals \(1/(3n+1)\) by maximal-spin coupling [as previously proved](PAPER-II-ELEVEN-CUT-UPPER-SPECTRUM-2026-12-16.md). For ten take three unit directions at mutual angle \(120^\circ\) with zero vector sum and assign them in equal pairs \((X,Y),(a,d),(b,c)\). Every edge except \(XY\) crosses colors, with \(m=1/2\). Both raw assignments are fixed by \((X\,Y),(b\,c)\).

For the trine, let \(\Pi\) be normalized Haar projection and \(w\) the raw coherent product. In quaternion coordinates \(g=(s,x)\), \(\langle w,\Pi w\rangle=\int\prod_i(s+i x\cdot u_i)^n\,dg\), with one factor per slot. The modulus can equal one only at \(x=0\) because the directions are noncollinear. Near \(s=+\sqrt{1-|x|^2}\) the log of the product before multiplying by \(n\) is
\[
 i x\cdot\sum_i u_i-\tfrac12 x^T[\sum_i(I-u_i u_i^T)]x+O(|x|^3).
\]
Closure gives zero linear term; the real quadratic matrix has diagonal \(3,3,6\) in a trine-adapted basis. The negative pole contributes identically because \(6n\) is even. Outside the two caps the integrand is exponentially small by compactness. Inside each cap there is an integrable Gaussian bound after \(x=n^{-1/2}y\), so dominated convergence gives a strictly positive coefficient times \(n^{-3/2}(1+o(1))\) for the squared projected norm; no unproved positivity of the oscillatory integrand is needed. This specializes the known coherent-intertwiner saddle structure.

Each pair projector commutes with \(\Pi\). Thus projection and normalization increase a pair rejection bound by at most \(O(n^{3/4})\) in the trine and \(O(\sqrt n)\) in the collinear state. Sum the eleven rejections to obtain an exponentially small residual about the claimed integer. Rayleigh's inequality on the normalized projected vector gives the lower bound, within \(++\). All polynomial factors may be absorbed by lowering the strictly positive exponential rate at fixed ratio.

## 3. Attribution and limits

[Livine–Speziale, §3.2, equations (25)–(26)](https://arxiv.org/pdf/0705.0674#page=10) derive the coherent-intertwiner saddle and normalization for closed noncollinear directions; those ingredients are established. The extension here concerns the literal graph of eleven noncommuting spectral cuts, the whole-operator mask upper bound, and matching closed coherent witnesses on the actual singlet. This is a nontrivial extension with priority unresolved, not an originality certification. The fixture independently enumerates all masks, verifies the two closed assignments and checks the rotation-average coefficient. The mathematical arguments, not the fixture, establish uniform-in-\(n\) asymptotics for each fixed interior ratio.

These are maxima of a sum of representation projectors, not eigenvalues of the Wilson transfer, and not the lower edge of the frame or a mass gap. No statement about decoupling, neutral low-energy weight or physical source normalization follows. At the boundary \(\alpha=1/2\) the trine and triangle upper bound both lose their fixed margin; the strict-regime result does not settle that case.
