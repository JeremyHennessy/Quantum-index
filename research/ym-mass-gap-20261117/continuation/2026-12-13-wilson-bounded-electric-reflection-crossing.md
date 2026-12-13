# Fixed positive Wilson couplings still permit an arbitrarily soft neutral thermal line

December 13, 2026 UTC · Track A, C/D1 · exact base 2cb77b72ec68518512aa69fe557c9a25a7ad963a. Internal compact SU(2) Wilson ordered time-continuum result on two square faces sharing one edge.

**Decisive result.** One can keep both spatial magnetic strengths fixed and equal to one sufficiently small number \(a>0\), and keep every electrical edge weight in the fixed box \([1/2,14]\). There is then a family with actual signed, noncontact, neutral thermal lines \(\omega(t)>0\) tending to zero and their original fixed-period Gibbs weights tending to a strictly positive number. No face is weakened as \(t\to0\), there is no heavy-link limit, and the physical vacuum-relative gap stays uniformly positive. Thus bounded electric ratios plus strictly positive magnetic interactions do not, by themselves, pay any uniform inverse positive-frequency moment of this thermal source. The mechanism is a genuine reflection-protected crossing with a nonzero three-step magnetic amplitude. This is not an isotropic continuum or ground-state mass-gap obstruction.

## 1. Actual graph, operator and entire kinetic shell

The spatial graph is two elementary squares with one common link. Direct the common edge and both three-edge outer paths between the same two endpoints; bivalent Gauss reduction yields two rooted loops \(U,V\). The remaining Gauss action is simultaneous conjugation. Set \(x=\mathrm{tr}(U)/2,\ y=\mathrm{tr}(V)/2,\ z=\mathrm{tr}(UV^{-1})/2\). The kinetic Casimirs \(C_{xz},C_{yz}\) act on the separate loops and \(C_{xy}\) acts by simultaneous right multiplication, leaving \(z\) fixed. A label \(n\) has Casimir \(c_n=n(n+2)\). This is the usual compact Wilson Hamiltonian limit with an inhomogeneous electric clock; see [Kogut–Susskind](https://doi.org/10.1103/PhysRevD.11.395) and [Creutz's Wilson transfer limit](https://doi.org/10.1103/PhysRevD.15.1128). No claim about a positive temporal mesh is needed here.

Use arc totals \(3+t,3-t\) and common-edge coefficient \(d\), with each outer link carrying one third of its total. The actual Hamiltonian and original signed operator are
\[
 H(d,a,t)=K(d,t)+M,\quad K=d C_{xy}+3(C_{xz}+C_{yz})+tL,\quad L=C_{xz}-C_{yz},\quad
 M=a(2-x-y),\quad S=K-M.
\]
The sign-reversed convention for \(S\) gives the same midpoint weights. Below, remove only the scalar in \(M\) and write \(V_0=-(x+y)\), \(\widetilde H=H-2aI\). The reflection \(U\leftrightarrow V\) preserves \(H(d,a,0)\) and \(M\), reverses \(L\), and preserves the physical space.

The exact spin-network labels are \((k,j,l)\), with nonnegative integers and the SU(2) triangle and parity restrictions. Each allowed assignment has one intertwiner at each trivalent node. The entire kinetic spectrum, including every Gauss state, is thus \(d c_k+3(c_j+c_l)+t(c_j-c_l)\). At \(d=13,t=0\) the eigenvalue 48 occurs only at \((0,2,2),(1,1,0),(1,0,1)\). For \(k\ge2\) the common link alone costs at least 104; the \(k=0,1\) assertions follow from \(j=l\) and \(c_j+c_l=3\), respectively. Take the orthonormal real basis
\[
 F=4z^2-1,\qquad A=2x,\quad D=2y,\qquad
 U_+=(A+D)/\sqrt2,\quad U_-=(A-D)/\sqrt2 .
\]
The first of these is \(\chi_2(UV^{-1})\), so represents the exact shared-link-trivial state, not an auxiliary charged sector. The \(F,U_+\) acts in even parity and \(U_-\) in odd parity. Multiplication by \(V_0\) has zero compression to this shell.

## 2. Independently auditable Wilson coefficients

Let \(P\) be this shell, \(Q=1-P\), \(R=Q(48-K(13,0))^{-1}Q\). The two exact coefficient matrices are \(PV_0 R V_0P\) and \(PV_0 R V_0R V_0P\). In the order \(F,A,D\) they are
\[
 \begin{pmatrix}
 s&0&0\\0&p&\kappa\\0&\kappa&p
 \end{pmatrix},
 \quad
 \begin{pmatrix}0&m&m\\m&0&0\\m&0&0\end{pmatrix},
 \qquad
 s=-{1\over80},\ p={29\over17760},\ \kappa={169\over35520},\ m={91\over1704960}.
\]
In particular \(o=p-\kappa=-1/320\), so \(s-o=-3/320\). The \(F\)-to-pair matrix requires at least three fundamental insertions (exclusive labels \(2,2\) to \(1,0\)); the pair-to-pair split already appears at second order.

Here is an independent short resolvent derivation. Invariant polynomials carry the exact Casimirs
\[
 C_{ij}=-\big[(1-u_i^2)\partial_i^2+(1-u_j^2)\partial_j^2
 +2(u_k-u_i u_j)\partial_i\partial_j-3u_i\partial_i-3u_j\partial_j\big],
\]
where \((u_1,u_2,u_3)=(x,y,z)\) and \(k\) is the remaining index. This is the \(S^3\) Laplacian on two real linear coordinates of a single Haar quaternion with unit-coordinate axes of overlap \(u_k\). For \(C_{xy}\) this is simultaneously varying both loops by one quaternion, holding their relative trace fixed. Consequently
\[
 RV_0F={(x+y)(-3+4z+8z^2)\over120},\qquad
 RV_0A=-{1\over96}+{4x^2-1\over160}-{z\over60}+{4xy-z\over148}.
\]
For the first formula only kinetic energies 72 and 108 occur; their projections follow by applying \(K\) once to \(V_0 F\). For the second, the four pieces of \(V_0A\) are \(-1/2,-(4x^2-1)/2,-z/2,-(4xy-z)/2\) at kinetic energies 0, 128, 18 and 122. In particular the last piece is the shared-edge nontrivial part of the actual product. The expression for \(RV_0D\) follows by swapping \(x,y\). Taking \(\langle V_0 F,RV_0F\rangle\), \(\langle V_0 A,RV_0A\rangle,\ \langle V_0 A,RV_0D\rangle\), and \(\langle RV_0 F,V_0RV_0A\rangle\) gives the stated \(s,p,\kappa,m\). All integrations are exact: conditional on \(x,y\), \(z=xy+\sqrt{(1-x^2)(1-y^2)}\,u\), with \(u\) uniform on \([-1,1]\), and the even moments of \(x,y\) are \(\operatorname{Catalan}(r)/4^r\). The [checker](verify-wilson-bounded-electric-reflection-crossing-2026-12-13.mjs) also integrates via independent four-coordinate sphere pairing, and solves the full polynomial resolvent with an independent rank correction and exact rational residuals.

## 3. Exact crossing and then a positive physical splitting

On the compact configuration space the positive elliptic Casimir form has compact resolvent after restriction to Gauss invariants. The two electric variations have a common domain and are bounded relative to the base kinetic operator, since they are simultaneously diagonal in the kinetic labels. The magnetic potential is bounded. A contour around 48 isolates exactly rank three for all sufficiently small \(|d-13|,a,|t|\); relative boundedness and the bounded perturbation preserve analyticity of the resolvent. In particular the expansions used next are those of an exact shell reduction, not a spin cutoff.

At \(t=0\), write \(d=13+a^2\delta,\ \widetilde E=48+a^2 e\). Eliminate \(Q\) using its exact resolvent. In the resulting Feshbach matrix (effective operator minus \(\widetilde E\)), divide by \(a^2\). The reduced equation extends analytically to \(a=0\): \(P C_{xy}Q=0\), \(P V_0 P=0\), and the \(Q\) resolvent starts at \(R\). The scaled even block has diagonal limits \(s-e,p+\kappa+3\delta-e\), with off-diagonal \(a\sqrt2 m+O(a^2)\). The odd scalar has limit \(o+3\delta-e\). At \(\delta=-1/320,\ e=s\) the even \(F\)-branch and odd scalar vanish and the other even eigenvalue equals \(2\kappa>0\). The two scalar roots have Jacobian rows \((-1,0),(-1,3)\) in \((e,\delta)\). The implicit function theorem gives an exact crossing \(d_*(a)=13-a^2/320+O(a^3)\). No directional limit or crossing is inferred from a numerical eigengap.

For each fixed sufficiently small \(a>0\), the rank-two cluster at \(d=d_*(a),t=0\) has normalized real even and odd eigenvectors \(\psi_e,\psi_o\). Their \(P\) components to first order are \(F-a\sqrt2 m\,U_+/(2\kappa)+O(a^2)\) and \(U_-+O(a^2)\); their \(Q\) components are \(O(a)\) in the kinetic graph norm. Since \(L U_-=3 U_+\), \(LF=0\), and \(L\) preserves \(P\) and \(Q\), its exact crossing compression has zero diagonal by parity and off-diagonal
\[
 w(a)=-{3\sqrt2 m\over2\kappa}\,a+O(a^2)=-{7\sqrt2\over416}a+O(a^2).
\]
With \(d,a\) now **fixed**, vary only the difference \(t\) between the two arc weights. Analytic isolated perturbation of the \(t=0\) cluster gives the physical positive frequency \(\omega(t)=2|w(a)|\,|t|+O_a(t^2)\). The two exact eigenvectors tend to the equal-weight mixtures \((\psi_e\pm\psi_o)/\sqrt2\) for \(t\downarrow0\). Every actual edge coefficient remains in \([1/2,14]\), and both actual magnetic strengths are identical and fixed. This is not the earlier shared-edge resonance with a vanishing face, or the unbounded-heavy-edge construction.

## 4. Exact signed source and original period

At the crossing, \(M\) is diagonal in parity. Its even-minus-odd expectation equals
\[
 \Delta M=2(s-o)a^2+O(a^3)=-3a^2/160+O(a^3).
\]
One can either expand the \(Q\) components \(a RV_0F,\ a RV_0U_-\) and use \(P V_0P=0\), or use Hellmann–Feynman in each parity at **fixed** \(d\) before setting \(d=d_*(a)\). Differentiation along the crossing would miss the result. For unequal exact eigenvalues with \(t\ne0\), the matrix element of \(S=H-2M\) is exactly \(-2M_{\alpha\gamma}\). Its limiting absolute amplitude is \(|\Delta M|\), not a contribution inferred from one sign or the size of an external thermal error.

For fixed physical period \(B>0\), an oriented term of the genuine balanced spectral measure has weight
\[
 {e^{-B(E_-(t)+E_+(t))/2}\over \operatorname{Tr}_{\mathrm{Gauss}} e^{-BH(d_*,a,t)}}\,|S_{-+}(t)|^2
  \longrightarrow {e^{-B E_*(a)}\over \operatorname{Tr}_{\mathrm{Gauss}} e^{-BH(d_*,a,0)}}\,|\Delta M|^2>0 ,
\]
where now \(E_*(a)\) includes \(2a\). Nothing is renormalized by the selected band. For \(|t|\) small all link coefficients have a common positive lower bound, and the entire kinetic spectrum has a summable Gaussian heat tail at fixed \(B\). Min-max with the bounded magnetic potential and the common electric lower bound gives an independent trace domination and continuity of the full \(Z\). Subtracting the static plateau removes \(\omega=0\), not the displayed positive line; the limit \(t\to0\) does not commute with deleting the static spectral point. Hence for every \(q>0\) the positive-frequency inverse \(q\)-moment over \((0,1]\) diverges at least as \(|t|^{-q}\) along this fixed-magnetic, bounded-electric family.

**Genuinely gapped adverse control.** For small \(a,t\), the first strictly positive free kinetic energy is exactly 18 (the \(k=0,j=l=1\) state), with the constant the unique zero state. The common-edge-positive sector remains far above 18 and \(j=l\) cancels \(t\). Since \(M\ge0\) and its constant expectation is \(2a\), min-max gives a full physical vacuum-relative gap at least \(18-2a\), even during the thermal soft-line limit. At fixed detuning the shown pair is thermally suppressed as \(B\to\infty\); it does not yield a vacuum excitation approaching zero. Maxwell, logarithmically improved spectra, hidden-state and rare/relative-error comparators therefore cannot be bypassed by a thermal positivity or an unsigned local spectral argument. This example is actual neutral magnetic dynamics, survives retaining all states, and assumes neither perimeter normalization nor weak source errors, but does not control coherent curvature or the correlated ambient exterior.

**Scientific boundary and next test.** A compact family of moderate (not nearly isotropic) ratios is enough to disprove a source-uniform thermal small-frequency power based solely on positivity and comparability. It does not disprove such a bound on the prescribed isotropic Wilson refinement path, establish a native finite-temporal-mesh normalization, or estimate the complete annular trace measure \(\sigma\). The inverse-\(5/2\) moment, dense physical threshold and continuum construction remain open. Rather than look for further detunings, the next decisive task is to use the absence or subtraction of thermally excited crossings with a **source-local** two-leg estimate compatible with the prescribed period, volume and mesh order; do not assume that the heat trace beyond the vacuum is uniformly small in volume. No external review or priority claim.
