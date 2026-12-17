# Exact remote Wilson source after a high-label cut

December 17 UTC · Track A C/D1 · original finite-volume compact SU(2) spatial Wilson Hamiltonian, in the same units as the [actual joint cut-label tail](2026-12-17-wilson-low-band-cut-label-tail.md). This addresses its **commuting** source term. It is an on-shell comparison, not a bound on the absolute retained scalar signal or on all thermal transitions.

## 1. Elimination in the unchanged physical Hamiltonian

Let \(H=a(-\Delta)+\kappa W,\ a=(2\kappa)^{-1}\). Retain \(P=1_{\max_{e\in S}N_e<q}\), eliminate \(Q=1-P\), and work on the Gauss space. Let \(D=QHQ,\ C=QHP\). Both projections preserve the kinetic domain and commute with the Gauss projection. The off-diagonal \(C\) is bounded (only plaquettes incident to \(S\) contribute); \(D\) is self-adjoint on the restricted kinetic domain by bounded perturbation. If
\[
 d=\tfrac{a}{K}q(q+2)-b_S-\Lambda>0
\]
then the established floor gives \(D-E\ge dQ\) for all exact eigenenergies \(E\in[E_0,E_0+\Lambda]\). Set \(R_i=(D-E_i)^{-1}\), \(K_i=-R_iC\). Every true physical eigenvector \(\psi_i=u_i+q_i\) in the band has \(u_i=P\psi_i,\ q_i=Q\psi_i=K_i u_i\). This is ordinary sharp Feshbach–Schur elimination; compare [Bach–Chen–Fröhlich–Sigal](https://doi.org/10.1016/S0022-1236(03)00057-0) for the broader smooth-map theory. The input that makes the statement Wilson-specific is the actual cut floor and locality of the plaquette shift, not a new general Schur theorem.

Take a real smooth, gauge-invariant multiplication mark \(B\) whose link support \(L\) is disjoint from \(S\), such as an original spatial Wilson plaquette term \(2\kappa(1-\operatorname{Re}U_p)/\sqrt V\). These marks commute with \(P,Q\) and \(B_QC=CB_P\) **even if the connector plaquettes touch \(L\)**. Indeed the kinetic operator has no off-diagonal part and the magnetic part commutes with any multiplication mark. Set \(G_{ij}=I_P+K_i^*K_j\), the pulled-back overlap between the two exact spectral embeddings. The original matrix element is exactly
\[
 \langle\psi_i,B\psi_j\rangle=
 \tfrac12\langle u_i,(G_{ij}B_P+B_PG_{ij})u_j\rangle
 +\tfrac12\langle q_i,\big(R_j[D,B_Q]-[D,B_Q]R_i\big)q_j\rangle .
\]
This generally cannot be replaced by the bare projected mark \(B_P\); \(G_{ij}\) is pair-dependent, not an energy-independent change of Hilbert metric. The identity follows by writing the full mark as \(B_P+K_i^* B_Q K_j\), then commuting each \(B\) past one \(K\). The two needed identities are \(B_QK_j-K_jB_P=R_j[D,B_Q]K_j\) and its adjoint at \(i\), with the opposite sign; the form formula extends by the boundedness of \(B\) and domain preservation. It is exact for complex vectors and degenerate levels, as well as diagonal entries. For complex marks, apply to real and imaginary parts. By locality \([D,B_Q]=Q[a(-\Delta_L),B]Q\) as a form: the entire magnetic term cancels from this explicit remainder, but it remains in \(C,D,R_i,u_i\). No local Gauss projector is a physical spectral projector. 

## 2. Two-tail quantitative estimate for the actual remainder

Put \(t=\min(1,e^{b_S+\Lambda-f(q)}),\ t_-=\min(1,e^{b_S+\Lambda-f(q-1)})\) with the prior cut weight. For unit eigenvectors, \(\|q_i\|\le t\). If \(v=\kappa\#\{p:p\text{ meets }S\}\), then \(\|Cu_i\|\le vt_-\), since an entering plaquette sees at least one retained label \(q-1\) and \(\|\operatorname{Re}U_p\|_\infty\le1\). Let \(h_L=\Lambda+b_L\) and \(K_L\) the actual coloring count for \(L\). Define \(Y=(K_L(h_L t^2+vt t_-))^{1/2}\) and \(Z=t[K_L(h_L/d^2+1/d)]^{1/2}\). The exact form floor on \(L\), applied to \(q_i\), gives \(\|\sqrt a\nabla_L q_i\|\le Y\) since \((D-E_i)q_i=-Cu_i\). Applied to \(w=R_j q_i\) it gives \(\|\sqrt a\nabla_L w\|\le Z\) using \((D-E_j)w=q_i,\ \|w\|\le t/d\). These estimates are valid for all \(i,j\), including pairs in degenerate eigenspaces. Integration by parts cancels all second derivatives of \(B\):
\[
 |\langle x,[D,B_Q]y\rangle|
 \le \sqrt a\|\nabla_L B\|_\infty\big(\|\sqrt a\nabla_L x\|\|y\|+\|x\|\|\sqrt a\nabla_L y\|\big).
\]
Consequently the exact remainder is bounded by \(\sqrt a\|\nabla_L B\|_\infty (tZ+tY/d)\), with **two** cut-tail factors (the \(Y\) term can use \(t_-\) in place of \(t\)). For one normalized original plaquette \(\|\nabla_L B\|_\infty\le4\kappa/\sqrt V\). This bound does not charge the full extensive norm to a single local remote mark, does not require a gap in the retained sector, and preserves the sign of the exact corrected mark. It is a pairwise estimate, not a uniform Hilbert–Schmidt or Schur multiplier estimate over all pairs. Do not sum \(O(V)\) of these absolute bounds to assert volume-uniform physical control.

## 3. Falsifications and scope

* In an independent tensor product, a cut factor with ground vector \((2,1)/\sqrt5\) and an untouched remote two-state transition of unit strength has its **full** unit source coefficient after elimination. The retained bare matrix element is \(4/5\), and the overlap completion restores the missing \(1/5\). The remote transition frequency can be any \(\epsilon>0\), irrespective of the cut separation. Thus even an exact elimination of the cut with arbitrarily small leakage cannot upper-bound the retained low-frequency source. A fixed positive-gap spectator array likewise does not proportionally reduce the response of distant sites. This algebra is also compatible with soft continua, hidden states and Maxwell; it does not prove interacting suppression.
* The remainder need not vanish merely because \([B,Q]=0\) or the two energies agree: for \(D=\operatorname{diag}(2,3), C=I, E_i=E_j=0\) and \(B_P=B_Q\) the off-diagonal swap, the exact minus metric-completed source equals \(-B/72\). This is a block-algebra test, not a Wilson realization. In Wilson, remote electric gradients and resolvents therefore cannot be omitted just from the commuting label geometry.
* Independent executable check: 1,260 exact modular matrix cases, 5,044 assertions, 1,240 nonzero remainder cases. The algebraic proof, including exterior form floors, controls the actual infinite-dimensional finite lattice; the fixture is not a numerical Yang–Mills simulation.
* What changed: the commuting remote insertion now splits into an overlap correction and a locally paid two-tail kinetic remainder for true physical low-band pairs. No absolute bound on the overlap-completed signed low-label insertion, no common high thermal band control, no fixed physical separation gain, and no stress inverse moment. The next decisive mechanism is a connected estimate for the overlap-completed source with the exact neutral exterior still present, not a larger label cutoff. In particular control the coherent sum of such marks before taking absolute values, or show that this reduction still leaves the same obstruction.
