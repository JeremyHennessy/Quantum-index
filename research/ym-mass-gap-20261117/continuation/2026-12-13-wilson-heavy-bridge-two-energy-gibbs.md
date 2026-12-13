# Exact two-energy signed Wilson bridge and the original Gibbs debit of its joint remainder

December 13, 2026 UTC · Track A C/D1 · exact base 2c6e3ba179dd50fe96210eaca6a2c5aa52272574. Same genuine three Wilson faces and original full Gauss Hamiltonian as the [heavy bridge result](2026-12-13-wilson-heavy-bridge-neutral-rest.md), in the ordered time-continuum limit with heavy electric coefficient \(\Lambda\) on the two added links. All magnetic couplings, including the connector \(g>0\), stay fixed and bounded. No control of the isotropic continuum is claimed.

**Result.** For two distinct *actual* energy levels of the reconnected Hamiltonian, the original signed source has joint relative-gradient coefficient \(4g^2/(27\Lambda^3)\), relative to an explicit angular-preserving operator in their zero-bridge components. This is the true two-energy formula, not the earlier common-anchor derivative \(g^2/(9\Lambda^3)\). At fixed original Gibbs period bounded below, the joint remainder has squared thermal weight \(O(g^4\Lambda^{-6})\) plus an exponentially small hot debit, uniformly over the positive-frequency window. After subtracting the explicit leading joint term the squared error is \(O(g^4\Lambda^{-8})\) plus the same hot debit. No \(1/\omega\) loss, artificial lower-frequency cutoff or discarded common thermal energies is used. This is not a small-\(\omega\) power and the angular-preserving term still belongs to the physical source.

## 1. Work on both true physical energies, not one anchor

Use the previous graph and symbols. Let \(U=V_{\rm old}+gI\) be the old-field multiplication operator (not the path variable), \(V=U-gw\) the complete bounded magnetic part, \(\mathsf A=K_{\rm old}+U\), and \(H=K_{\rm old}+\Lambda C_h+V\) the actual Gauss-projected Hamiltonian. Keep \(P\) the Haar average in the bridge variable, \(Q=1-P\), \(L=C_h|_Q\), and set
\[
 R_E=[Q(H-E)Q]^{-1},\qquad M=QwP,\qquad N=Qw^2P,\qquad
 B_E=\mathsf A-E+\kappa,\quad\kappa=3(\Delta_1+\Delta_2).
\]
The positive physical magnetic terms imply \(\mathsf A\ge0\), and \(L\ge3\). For \(0\le E\le\Lambda\) and large \(\Lambda\), \(\|R_E\|\le C/\Lambda\), uniformly for that whole range. With \(\xi_E=P\psi_E\) for a true eigenstate, the exact [Schur embedding](https://arxiv.org/pdf/2105.02058#page=3) is \(\psi_E=(P+gR_E M)\xi_E\). It makes no factorization assumption about \(\psi_E\) or its spectral weights. In what follows \(F>E\) are any two actual energies at most \(\Lambda\).

On unequal eigenvalues the complete signed rest density \(S=K_{\rm old}+\Lambda C_h-V=H-2V\) has \(S_{F,E}=-2V_{F,E}\). This removes the unbounded diagonal piece at the **actual** energies. Its exact effective magnetic insertion between the old components is
\[
 {\cal V}_{F,E}=U-g^2\big(M^*R_FM+M^*R_EM\big)
                    +g^2 M^*R_F\,Q(U-gw)Q\,R_E M .                      \tag{1}
\]
No approximate replacement has been made in (1). The two different resolvents are necessary.

## 2. Compute the two-energy coefficient, with a polynomial endpoint bound

The preceding square computation gives \(L M=3M,\ L N=8N,\ M^*M=I/4,\ N^*N=I/16\). Put \(D_E=Q(\mathsf A-E-gw)Q\) and \(J=Q(U-gw)Q\). Its generator calculation gives
\[
 D_E M=M B_E+G-gN,\quad J M=M U-gN,\quad
 M^*G=0,\quad G^*G={\cal R},
\]
where \(G\) is fundamental and orthogonal in \(h\) to the \(M\)-direction pointwise in the old links; \(N\) is even color and orthogonal to both. The relative operator is
\[
 {\cal R}=-\sum_i(\Delta_1 X_1^i-\Delta_2 X_2^i)^2,\qquad
 {\cal R}_{12}=2\Delta_1\Delta_2\sum_i X_1^i X_2^i,\qquad
 {\cal R}_{\parallel}={\cal R}-{\cal R}_{12}.
\]
The old two-petal angular symmetries commute with \(U,\mathsf A,{\cal R}_{\parallel}\). They are symmetries of the \(P\)-sector operators, not of the reconnected \(H\).

In each single-resolvent term in (1) use the exact right iteration at its own energy:
\[
 M^*R_E M=
 \frac{I}{12\Lambda}-\frac{B_E}{36\Lambda^2}
 +\frac1{\Lambda^3}\left(\frac{B_E^2}{108}+\frac{{\cal R}}{27}
                                      +\frac{g^2}{1152}I\right)
 +\text{remainder}.                                                     \tag{2}
\]
The previous proof of (2) did not require fixed \(E\) in the algebra. Its analytic bound is uniform for \(E\le\Lambda\) after retaining the factors of \(1+E\) in the old Sobolev price: \(R_E\) is \(O(\Lambda^{-1})\), and each \(D_E L^{-1}\) costs at most two old derivatives and a factor \(C(1+E)\). Terms independent of \(h\) commute with \(L\), and the remaining multiplication is smooth at all old links. For each actual \(\psi_E\) the old graph norms \(\|(1+K_{\rm old})^j\psi_E\|\le C_j(1+E)^j\) hold at fixed \(j\) with no \(\Lambda\) dependence: \(K_{\rm old}\) and \(C_h\) commute, so dominate \(K_{\rm old}^j\) by \((K_{\rm old}+\Lambda C_h)K_{\rm old}^{j-1}\); use the exact eigenfunction equation and the fixed Sobolev multiplier bounds for \(V\), then induct. \(P\) preserves these estimates. Thus the error in (2) on \(\xi_E\) has norm at most \(C\Lambda^{-4}(1+E)^6\). The use of finite actual endpoint energies in the Feshbach map is explicit; no operator-norm expansion on the full rotor Hilbert space is claimed.

For the double term expand \(R_E M\) through order \(\Lambda^{-2}\), with error of order \(\Lambda^{-3}\) times a fixed polynomial on these old vectors, and use \(\|R_F M\|\le C/\Lambda\) and bounded \(J\). Then
\[
 M^*R_F J R_E M=
 \frac{U}{36\Lambda^2}
 -\frac1{\Lambda^3}
       \left(\frac{B_FU+UB_E}{108}+\frac{2g^2}{1152}I\right)
 +\text{remainder}.                                                     \tag{3}
\]
For example the left correction is \((D_F M)^*L^{-1}JM/9\); its fundamental component is \(B_F U/108\), its even component \(g^2/1152\), and its \(G\) term is zero since \(JM\) has no independent fundamental tangent. The right correction keeps the reverse order of the generally noncommuting \(U,B_E\). The remainder in the matrix form of (3) is bounded by \(C\Lambda^{-4}(1+E+F)^6\) since the leading piece is \(O(\Lambda^{-1})\) on each eigenprojection and the product of second-order pieces costs only four old derivatives. These bounds are unchanged when \(|F-E|\) is arbitrarily small.

Define the explicitly angular-preserving insertion
\[
 {\cal V}^{\parallel}_{F,E} =
 U-\frac{g^2}{6\Lambda}I
  +\frac{g^2(B_F+B_E+U)}{36\Lambda^2}
  -\frac{g^2}{\Lambda^3}
    \left[
      \frac{B_F^2+B_E^2+B_FU+UB_E}{108}
      +\frac{2{\cal R}_{\parallel}}{27}+\frac{g^2}{288}I
    \right].
\]
Combining (1)–(3) gives the actual unequal-energy matrix identity
\[
 S_{F,E}
 =-2\langle\xi_F,{\cal V}^{\parallel}_{F,E}\xi_E\rangle
  +\frac{4g^2}{27\Lambda^3}\langle \xi_F,{\cal R}_{12}\xi_E\rangle
  +{\cal E}_{F,E},\qquad
 |{\cal E}_{F,E}|\le Cg^2\Lambda^{-4}(1+E+F)^6 .                          \tag{4}
\]
Angles can already have mixed in the **exact states** \(\xi_E\), so the first term is not zero merely because the operator is angular-preserving. Equation (4) makes that distinction.

The coefficient \(4/27\) does not contradict the earlier common-anchor \(1/9\): there the same-anchor pulled-back \(H\) is \(F_E+E\Xi_E^*\Xi_E\), and the Schur map \(F_E\) itself has cross term \(-g^2{\cal R}_{12}/(27\Lambda^3)\). On distinct true eigenstates the original full \(H\) has *no* matrix element, which is why (1) and (4) are the correct convention for this spectral measure. Neither coefficient was obtained by matching an arbitrary local stress sign.

## 3. Pay the actual Gibbs endpoints, including the hot remainder

Let \(B\ge B_0>0\) be the unchanged inverse temperature of the actual three-face Hamiltonian. Write \(\varepsilon_i=E_i-E_0\), \(Z'= \sum_i e^{-B\varepsilon_i}\), and use exactly the balanced nonstatic weights \(Z'^{-1} e^{-B(\varepsilon_i+\varepsilon_j)/2}\) for ordered \(E_j>E_i\). On the cold pair set \(E_i,E_j\le\Lambda\), define \(A_{ji}=S_{ji}+2\langle\xi_j,{\cal V}^{\parallel}_{E_j,E_i}\xi_i\rangle\), and let \(J_{ji}=4g^2\langle\xi_j,{\cal R}_{12}\xi_i\rangle/(27\Lambda^3)\). On all other pairs define \(A_{ji}=S_{ji}\), \(J_{ji}=0\) instead; the actual hot source is retained as an error to be paid, not replaced by the low bridge formula.

For any fixed \(m\), \(\sum_i e^{-B\varepsilon_i/2}(1+E_i)^m\le C_{B_0,m}\) **uniformly in \(\Lambda\ge1\)** on this finite graph. The constant Gauss-invariant trial state gives \(E_0\le\|V\|\) independent of \(\Lambda\), and \(H\ge K_{\rm old}+C_h\) by positivity of the actual magnetic potentials. By variational comparison the vacuum-shifted heat trace at \(B_0/4\) is bounded by a fixed compact product rotor trace, with a harmless vacuum factor. The reference trace is finite by Peter–Weyl; projection to the true Gauss space can only help this comparison. Spend the polynomial at \(B_0/4\), use monotonicity in \(B\), and never change \(Z'\ge1\) of the actual measure. This reference estimate is **only an upper cost at fixed graph**, not a volume-uniform heat ratio.

The full balanced squared window error on cold pairs from (4) is then at most \(C_{B_0}g^4\Lambda^{-8}\); to see it, factor the fixed polynomial into two endpoint powers and sum their original weighted moments. The size of \(J\) itself costs at most \(C_{B_0}g^4\Lambda^{-6}\), since \({\cal R}_{12}\) is second-order and \(\|\xi_i\|\le1\). For hot pairs, some \(\varepsilon_i>\Lambda-E_0\ge\Lambda/2\) for all sufficiently large \(\Lambda\). Use \(S_{ji}=-2V_{ji}\) for distinct energies, and in each hot input column or row sum \(\sum_j |V_{ji}|^2\le\|V\|^2\). Pay \(e^{-B\Lambda/8}\) from its own half-period, use the other quarter of the hot half-period with the uniform reference bound, and leave the other leg in place until taking its simple upper one. A union bound over the two endpoints gives \(C_{B_0}e^{-B\Lambda/8}\) at the same original \(Z'\); near-degenerate hot transitions are not assumed absent.

For every measurable positive band \(I\),
\[
 \|A-J\|_{B,I,*}^2\le C_{B_0}\big(g^4\Lambda^{-8}+e^{-B\Lambda/8}\big),
 \qquad
 \|A\|_{B,I,*}^2\le C_{B_0}\big(g^4\Lambda^{-6}+e^{-B\Lambda/8}\big).
\]
The norm is precisely the original balanced sum restricted to \(\omega=E_j-E_i\in I\). For oriented weights on \(I\subset(0,\Omega]\) the usual factor \(e^{B\Omega/2}\) applies. There is no upper or lower restriction on \(\omega\) in the balanced proof.

## 4. Boundaries and checks

This moves the exact joint bridge correction from fixed bounded anchors to the all-hot weighted band, with the actual two-energy coefficient and no \(1/\omega\). It does **not** bound the unsubtracted \({\cal V}^{\parallel}\) term, imply any small-window decay for the remainder (the bound is independent of \(I\)), control a thermodynamic volume factor or reach ordinary isotropic coefficients. In particular a near-degenerate finite hot resonance may evade any inverse-\(5/2\) inference even if its weight is exponentially small at a fixed period. The [actual shared-edge soft resonance](2026-12-13-wilson-protected-crossing-soft-rest.md), ordinary Maxwell and log-soft examples remain mandatory controls. No positive common threshold or scientific priority is claimed.

[Internal fixture](verify-wilson-heavy-bridge-two-energy-gibbs-2026-12-13.mjs) independently builds differently anchored noncommuting resolvents and checks 72 Schur expansions and transposes, 9 same-anchor residue checks, 9 sign-flip checks distinguishing the two coefficients, and 48 Gibbs hot-tail and temperature-reference cases. Exact compact operator identities, not those finite fixtures, prove the result. The [ordinary Feshbach theorem](https://arxiv.org/abs/2105.02058) and original [Kogut–Susskind Hamiltonian](https://doi.org/10.1103/PhysRevD.11.395) are prior; the coefficient calculation and the matched whole-temperature debit above are scoped to this graph. Internal, not externally reviewed.
