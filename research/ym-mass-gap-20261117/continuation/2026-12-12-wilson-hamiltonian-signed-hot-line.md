# The complete signed Hamiltonian mark has a positive hot line at fourth order in frequency

December 12, 2026 UTC · Track A D1 direct physical control · base f13c0072f1e3f20f918ece7c3d0cb3759894edf4 · research only.

**Result.** In the actual time-refined SU(2) Wilson Hamiltonian on a *fixed* open three-square strip, the complete equally weighted electric-minus-magnetic mark sees a strictly positive Bohr line between two mirror-even physical singlets. The vacuum gap stays uniformly positive as the magnetic scale is lowered. For \(u=\kappa\gamma\downarrow0\) the frequency is \(\omega=u^2/(56\kappa)+O(u^4/\kappa)\), and the complete signed matrix element, with phases fixed below, is \([1111/(4233600\sqrt{18})]u^4/\kappa+O(u^6/\kappa)\). Thus the positive balanced line weight is a nonzero multiple of \(\omega^4\) at **each original fixed thermal period**. The conserved-energy subtraction is exact but does not delete the remaining magnetic line. This does not violate an \(\omega^4\) bound and is neither continuum infrared synthesis nor a scalar trace-gap conclusion.

## 1. Actual physical Hilbert space; fixed spatial scale

Use the [Kogut–Susskind](https://doi.org/10.1103/PhysRevD.11.395) time-refined Wilson Hamiltonian in the [already established convention](2026-12-12-wilson-electric-guard-light-front.md). Spatial edges are the top and bottom rows of three horizontal edges and the four vertical edges of one adjacent-square strip, open and fixed in physical size. Every original square is included. On Gauss-invariant product Haar let
\[
 K=-\tfrac12\sum_{e=1}^{10}\Delta_e,\quad
 V=\tfrac12(A_1+A_2+A_3),\quad
 \kappa H=K+u(3-V),\quad
 \kappa S_{\rm em}=K-u(3-V).
\]
The \(A_i\) are the fundamental characters of the three plaquettes. Write \(h=K-uV\) after removing the common constant \(3u\). The eigenvalue difference and normalized Gibbs ratios below are unchanged by this removal. The calculation takes the time-continuum limit first at fixed spatial geometry, \(\kappa>0,\gamma>0\), and then studies \(\gamma\downarrow0\) at fixed \(\kappa\) and fixed positive period \(B\). This is not the isotropic spatial continuum clock. The earlier [isotropic discrete three-square calculation](2026-12-12-isotropic-wilson-three-square-scalar-hot-band.md) had a growing vacuum gap, found a leading additive line, and paid a cancellation for its opposite-sign mark. The present line has a uniformly positive finite vacuum gap and computes the **nonzero signed** coefficient in a distinct actual Hamiltonian limit.

Gauge fix the two horizontal rows and the left vertical. If the remaining verticals, from left to right after the identity, are \(v_1,v_2,v_3\), set \(X_i=v_{i-1}^{-1}v_i\). These are independent probability Haar under bare Haar, and the physical functions are invariant under simultaneous conjugation. This describes the Haar inner product, not independence under the Wilson Gibbs state. The constant is the unique \(K=0\) ground state. On a physical spin network every occupied vertex has at least two nontrivial incident edges; a nonempty support contains a cycle of length at least four. Each nonzero Casimir is at least three, so the first energy is six and its eigenspace P is exactly the three one-square fundamental loops \(A_i=2\Re X_i\). Equality requires four basic edges on one square, with the unique bivalent contractions. There are no other states at six. Since \(\|V\|\le3\), bounded perturbation gives physical vacuum gap \(\ge (6-6u)/\kappa\). This is an actual full-Hilbert-space gap on the declared finite strip, not a retained-band guess.

## 2. Exact all-state Taylor coefficient

Let \(R=Q(6-K)^{-1}Q\), \(Q=1-P\), and work initially in the dimensionless \(h\) units. The complementary resolvent exists by discrete compact elliptic spectrum and the described complete energy-six eigenspace. The central transformation \(X_i\mapsto-X_i\) for all i preserves K (the Casimir derivatives below commute with it), sends \(V\) to \(-V\), and is \(-1\) on P. The analytic spectral projection of the isolated three-dimensional cluster defines an invariant graph \(P+C(u)\), \(C:P\to Q\), through u=0. The canonical isometry \(J(u)=(P+C)(I+C^*C)^{-1/2}\) is analytic for real u. Its effective operator is even and has expansion
\[
 J^*hJ=6P+u^2 M_2+u^4 M_4+O(u^6),
 \quad M_2=PVRVP,\quad N=PVR^2VP,
\]
\[
 M_4=PVRVRVRVP-\tfrac12(NM_2+M_2N).                              \tag{1}
\]
To verify (1), the eigen-graph equation for \(h=K+uW,\ W=-V\) is
\((6-K_Q)C=uQWP+uQWC-C(B_{\mathrm{eff}}-6)\), where \(B_{\mathrm{eff}}=6+uPWC\). Insert \(C_1=RWP,\ C_2=RWC_1,\ C_3=RWC_2-RC_1 M_2\). This produces a fourth coefficient \(PWRWRWRWP-NM_2\) in the nonorthogonal graph. Correct by \((I+C^*C)^{1/2}\) to get the symmetric anticommutator term in (1). Analyticity follows from a fixed resolvent contour for bounded multiplication V; no empirical truncation or discarded high energies is used.

For completeness the exact quaternion reduction here makes (1) finite. Let \(L_{j,a},R_{j,a}\) be the unit generator of left and right quaternion multiplication on \(X_j\) for imaginary unit direction a. Use \(\mathrm{ad}_{j,a}=L_{j,a}-R_{j,a}\). On ratios the ten original-link Casimirs, each the negative sum of squared infinitesimal generators, are:
- Top horizontal edge at position i: the single \(L_{i,a}\) Casimir, since changing the top gauge tail left-multiplies all affected verticals and only the first ratio changes; its axis is conjugated by an unchanged preceding vertical.
- Bottom horizontal edge at position i: \(-R_{i,a}+\sum_{j>i}\mathrm{ad}_{j,a}\); its bottom tail right-multiplies the verticals and conjugates later ratios.
- Left tree vertical: the same entire bottom-tail action as at \(i=1\).
- Retained vertical i: \(R_{i,a}-L_{i+1,a}\) for \(i<3\) and \(R_{3,a}\) at the end; use the equivalent right Laplacian on that actual raw edge.

Add the ten Casimirs and divide by two. Every resulting operator preserves the total polynomial-degree space and the combined center parity in the three quaternion coordinates. In particular \(VA_i\) is in the degree≤2 even space, and for \(W_i=RVA_i\), \(Y_i=Q V W_i\) is in the degree≤3 odd space. No higher representation can enter either resolvent application in (1), since these invariant spaces and their orthogonal complements reduce K. On conjugation-invariant polynomials these spaces are spanned respectively by
\[
 1,\ x_i^2,\ x_ix_j,\ d_{ij}\ (i<j),\qquad
 x_i,\ x_ix_jx_k\ (i\le j\le k),\ x_kd_{ij},\ \tau ,
\]
where \(x_i=\Re X_i\), \(d_{ij}=\Im X_i\cdot\Im X_j\), and \(\tau=\Im X_1\cdot(\Im X_2\times\Im X_3)\); self dots reduce by the unit constraint. These are the elementary constant, scalar, invariant pair and invariant triple tensors of rotations of three-dimensional vectors. The listed 10 and 23 coordinates are also linearly independent as seen by their positive Haar Gram matrices. All entries use the exact spherical monomial identity on each S³: an odd exponent vanishes, while exponents \(2n_j\) have moment \(\prod_j(2n_j-1)!!/\prod_{k=0}^{\sum n_j-1}(4+2k)\).

In these bases solve \((6-K)W_i=VA_i\) and \((6-K+P)Z_i=Y_i\). Direct rational integration gives \(M_{2,ij}=\langle VA_i,W_j\rangle\), \(N_{ij}=\langle W_i,W_j\rangle\), and the first fourth term \(\langle Y_i,Z_j\rangle\). The residual squared Haar norms vanish exactly in both solves, not merely after fitting some of the coefficients. The resulting matrices in the orthonormal basis \(A_i\) are
\[
 M_2=\frac1{840}
 \begin{pmatrix}-61&-5&0\\-5&-66&-5\\0&-5&-61\end{pmatrix},\quad
 M_4=\begin{pmatrix}
 323713/1185408000&3541/29635200&1/1317120\\
 3541/29635200&252569/592704000&3541/29635200\\
 1/1317120&3541/29635200&323713/1185408000
 \end{pmatrix}.                                                  \tag{2}
\]
An independent second-order derivation uses the genuine vacuum, outer rectangle, shared adjoint-edge partner, single-plaquette adjoint and disjoint-pair denominators \(6,-3,-7,-10,-6\). In particular \(V A_i\) has \(\tfrac12\) in the vacuum and single adjoint sectors, and for one neighboring square it has \(\tfrac14\) in the rectangle and \(\sqrt3/4\) in the high partner. For a disjoint square it has \(\tfrac12\) in the disjoint pair. This gives (2)'s M2 including its exact zero end-to-end coefficient. The [exact fixture](verify-wilson-hamiltonian-signed-hot-line.mjs) reconstructs the entire fourth computation, checks 1,922 Haar moments and independently differentiates the ten **original** link variables at four noncommuting configurations, refixing the tree at each step, matching all 132 polynomial Casimir values. The finite differences check the geometry; the coefficient computations themselves are rational.

## 3. The complete signed mark, not a component substitute

Let \(r_0=(1,-1,1)/\sqrt3,\ r_3=(1,2,1)/\sqrt6\); they are the two mirror-even eigenvectors of M2. Their eigenvalues differ by \(1/56\) with \(r_3\) lower. The odd vector \((1,0,-1)/\sqrt2\) has the distinct remaining value. Dividing the effective matrix after subtracting \(6P\) by \(u^2\) gives real analytic unique eigenvectors \(r_j(u)=r_j+O(u^2)\) with those phases. Their actual physical eigenvectors are \(\psi_j=J(u)r_j(u)\). The exact fourth cross coefficient in (2) is
\[
 (1,2,1)M_4(1,-1,1)^{\mathsf T}=-1111/16934400 .
\]
One must differentiate the **actual** Hamiltonian, not only its reduced matrix. The connection \(\Gamma=J^*J'\) is odd under u reversal; the linear coefficient vanishes because \((P+C)^*(P+C)'=C^*C'=uN+O(u^2)\) is canceled by differentiating the metric inverse square root. Thus \(\Gamma=O(u^3)\). Differentiating \(J^*hJ\) adds \([J^*hJ,\Gamma]\) to \(J^*(-V)J\). Across this pair the term costs only \(O(u^5)\), as the difference is \(O(u^2)\). In their exact rotated eigenbasis the cross element of \(u^2M_2+u^4 M_4+O(u^6)\) is zero. Comparing with the derivative \(2u M_2+4u^3M_4+O(u^5)\) leaves \(2u^3\langle r_3,M_4 r_0\rangle+O(u^5)\) for the actual entry of \(-V\). Finally the conserved subtraction leaves, **exactly** at nonzero frequency,
\[
 \langle\psi_3,S_{\rm em}\psi_0\rangle
 =\tfrac{2u}{\kappa}\langle\psi_3,V\psi_0\rangle
 =\frac{1111}{4233600\sqrt{18}}\frac{u^4}{\kappa}
       +O(u^6/\kappa).
\]
This retains the sign cancellation of the leading magnetic derivative without mistaking it for exact erasure. In particular the leading local \(u^2\) energy split alone does not determine the matrix element; the true rotation enters two orders later.

## 4. Entire original thermal denominator and scope

The positive oriented weight is
\[
 \frac{e^{-B(E_0+E_3)/2}}{\operatorname{Tr}_{\rm phys}e^{-B H}}\,
        |\langle\psi_3,S_{\rm em}\psi_0\rangle|^2 .
\]
At each fixed \(0<B<\infty\) the full Gauss partition function converges to \(Z_{B,0}=\operatorname{Tr}_{\rm phys}e^{-B K/\kappa}\) by the bounded perturbation min-max estimates and domination by the full compact heat trace. Thus the line itself is
\[
 \left(\frac{e^{-6B/\kappa}}{Z_{B,0}}\right)
 \frac{1}{\kappa^2}\left(\frac{1111}{4233600\sqrt{18}}\right)^2
        u^8(1+O_{B,\kappa}(u)).
\]
The positive line goes to zero, not to a zero-frequency delta of fixed mass. Dividing by \(\omega^4\) gives a strictly positive limit at fixed period. Any claimed \(o(\Omega^4)\) upper for the *positive* thermal band based solely on exact homogeneous opposite-sign weighting, compactness, mirroring and the uniform vacuum gap is false in this family (choose \(\Omega\) a fixed factor above the actual line). A uniform \(O(\Omega^4)\) upper is not contradicted, and neither is the first required inverse-5/2 moment. Sending \(B\to\infty\) first suppresses these fixed hot states; exchanging that limit with a mesh/volume argument is not allowed without a source-specific tail estimate. Adding independent fixed-period gapped spectators cancels their partition factors rather than invalidating the line, so a small full heat-trace ratio is not necessary for this control.

This gives an actual surviving positive physical line of the complete signed mark in the ordered time limit, not an auxiliary eigenmode, diagonal thermal variance, shrinking microscopic patch optimization, or an isotropic four-dimensional counterexample. It does not match the complete calibrated continuum scalar with this homogeneous finite-strip mark, prove a uniform upper, remove hot resonant pairs at fixed physical separation, or pay the absolute retained \(\int_{(0,1]}s^{-5/2}\sigma(ds)\). Next seek a source-specific **upper** that retains the paired common energy and reaches fixed spatial scales; do not just push this local perturbation to still higher orders. Maxwell, log-soft, hidden-state, coherent neutral, rare-relative and magnetic-sign controls remain. No publication, priority or mass-gap claim.
