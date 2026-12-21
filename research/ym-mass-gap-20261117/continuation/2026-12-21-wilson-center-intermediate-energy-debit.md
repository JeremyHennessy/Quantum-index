# Original Wilson rest source: all-common-energy control of extreme intermediate center transitions

December 21 UTC · Track A C/D1 · actual continuous-time finite spatial compact SU(2) Wilson Hamiltonian, original Gibbs period. This gives a source-specific estimate on two pieces of the positive rest shell without assuming a gap, uniform absolute energy cutoff, or small total thermal partition function. The surviving intermediate band and coherent sum are explicitly unpaid.

## 1. Exact local representation of the full positive-window source

Use the full physical Gauss sector of \(H=aK+\kappa W\) on the spatial three-torus, \(L\ge4\), \(F_p=\frac12\chi_{1/2}(U_p)\), \(W=\sum_p(1-F_p)\) and \(S=(\kappa W-aK)/\sqrt V\). For each link \(e\) let \(Z_e\) translate that link by the central \(-I\). This is a self-adjoint unitary on the physical Hilbert space, commutes with \(K\), and flips precisely the adjacent plaquettes. It preserves the elliptic domain of \(H\), and
\[
 D_e=[H,Z_e]=(H-Z_e H Z_e)Z_e,\qquad
 \|D_e\|\le 2\kappa\, \#\{p:e\subset p\}=8\kappa .
\]
Furthermore \(G_e=[[H,Z_e],Z_e]=2(H-Z_e H Z_e)=-4\kappa\sum_{p\ni e}F_p\). Every plaquette has four distinct edges. Consequently
\[
 S=\frac{2\kappa N_p-H}{\sqrt V}
       +\frac{1}{8\sqrt V}\sum_e G_e.
\]
In a positive Bohr-frequency window the first term vanishes exactly, including within arbitrary common absolute energies. This is an identity, not the global one-commutator ansatz ruled out by the [affine-energy debit](2026-12-21-wilson-affine-energy-commutator-debit.md). There is no conclusion that the remaining double commutator is itself suppressed by powers of the **external** energy difference.

## 2. A uniform extreme intermediate-band bound

At fixed nonzero shell width \(\eta\), partition energy into half-open cells \(P_\ell={\bf1}_{[\ell\eta,(\ell+1)\eta)}(H)\) and let \(E_\ell=\ell\eta\). For \(i\) in \(P=P_\ell\), \(j\) in \(Q=P_{\ell+s}\) with \(s=0,1,2,3\), keep only \(E_j-E_i\in[\eta,2\eta]\). The slightly redundant cells include all possible endpoints. Insert an intermediate spectral projector \(M\) between the two center operators. Its exact contribution over that block is
\[
 G_e[M]_{PQ}=P D_e M Z_e Q-P Z_e M D_e Q .
\]
In eigenvectors the weighting of the intermediate \(k\) is \(E_i+E_j-2E_k\) times the two \(Z_e\) matrix elements. Indeed \(D_e=HZ_e-Z_eH\); no summation over deleted external states is needed.

For \(R_0>0\), take \(M_{\rm near}={\bf1}_{|H-E_\ell|\le R_0}\). Subtract \(E_\ell\) from each energy in the preceding expression; the coefficients sum to zero under that shift. The two external projected operator parts have norms at most \(\eta\) and \(4\eta\), the two intermediate parts at most \(R_0\) each. The contraction bounds thus give
\[
 \|G_e[M_{\rm near}]_{PQ}\|\le5\eta+2R_0 .
\]
For \(R\ge8\eta\), write \(M_{\rm far}={\bf1}_{|H-E_\ell|>R}\) as its upper and lower spectral pieces. Either one is separated from \(P\) and \(Q\) by at least \(R/2\), with the two half-lines ordered. For example for the upper part \(M_+\),
\[
 P Z_e M_+
 =-\int_0^\infty e^{t(H_P-E_\ell)} P D_e M_+
                                e^{-t(H_{M_+}-E_\ell)}\,dt,
\]
where the integrand is exponentially norm decaying; finite energy truncations give the identity first and can then be removed. This is the ordered-spectrum Sylvester bound (see [Bhatia–Rosenthal, §4](https://repository.ias.ac.in/2521/1/2521.pdf)). The other sign or adjoint works on the lower parts. Each far term is therefore paid by one bare \(\|D_e\|\) and one separated-block \(\|P Z_e M_\pm\|\) or \(\|M_\pm Z_e Q\|\), yielding
\[
 \|G_e[M_{\rm far}]_{PQ}\|\le 8\|D_e\|^2/R .
\]
Neither bound depends on \(E_\ell\); importantly this is a constraint on increments, not absolute high-energy truncation or a weak-coupling approximation.

## 3. Pass to the actual original-period shell, with the cost of coherence explicit

For any such family of blocks define its positive difference norm as the square root of the sum of \((p_i-p_j)|X_{ij}|^2\) on the shell, \(p_i=e^{-BE_i}/Z_B\). This norm only concerns the directed shell; an intermediate classification anchored on the lower external cell need not define a global Hermitian operator. If every block has operator norm at most \(A\), its norm on the shell is at most \(2A\sqrt{1-e^{-2B\eta}}\): for each fixed shift, the \(\ell\) blocks are disjoint, and
\(\sum_{i\in P_\ell}p_i\sum_{j\in Q}|X_{ij}|^2\le A^2\operatorname{Tr}(P_\ell\rho_B)\).
The four shifts give the factor two by squaring; the mask discards terms from a nonnegative sum. This retains all common thermal energies and exact \(B\), with no extra factor from a hotter partition function.

Thus the error in shell norm from retaining only \(R_0<|E_k-E_\ell|\le R\) for the original full source is at most
\[
 C\sqrt V\,\sqrt{\min(1,B\eta)}
       \left[\eta+R_0+\kappa^2/R\right].
\]
The \(\sqrt V\) comes from triangle over all \(3V\) links with the actual \(V^{-1/2}\) source normalization. It is **not** replaced by an independence assumption; it remains a serious obstacle. The error for just the far part of one local insertion, or any fixed sum with known \(\ell^1\) coefficients, is correspondingly volume-free. At fixed \(B\) and volume, far increments \(R\ge \kappa^2\eta^{-2-\epsilon}\) give summable far **squared** inverse-fifth shell errors, but the near term at \(R_0=O(\eta)\) by itself only pays \(O(BV\eta^3)\). Neither term controls the middle band or proves refinement-uniform decay. In particular this is not another method that assumes large common energies are small.

## 4. What the cut cannot do

The \(1/R\) operator-norm tail is sharp in order using only the bounded one-center commutator. In a three-energy model \(0,1,R\), let \(Z=I-2vv^{\mathsf T}/\|v\|^2\), \(v=(1,1,d/R)\), \(d\) fixed. Its commutator is bounded uniformly in \(R\); the one far intermediate in the \(0\to1\) interval contributes magnitude \((2R-1)4(d/R)^2/(2+(d/R)^2)^2\asymp d^2/R\). This comparison refutes claims of higher powers from those norm data alone, not from additional Wilson structure. The [replay](verify-wilson-center-intermediate-energy-debit-2026-12-21.mjs) checks 12,000 exact reflection/commutator identities, far lower/upper inequalities and half-open cell assignments. The actual Wilson algebra and analytic estimates above, not that three-level control, identify the source.

**Decision.** Center signs alone do not pay the original scalar moment; the [actual retained orbit chain](2026-12-20-wilson-near-degenerate-orbit-chain.md) already warns that a slow center channel can cancel in the full signed source. The new interface keeps the true physical energies and all signed amplitudes and bounds explicit extreme increments. To earn a physical estimate, the next test must bound **coherent spatial summation of the retained middle increments** or find a genuinely Wilson-specific cross-energy cancellation there. Do not repeat this extreme-cut estimate at slightly different powers as a surrogate.
