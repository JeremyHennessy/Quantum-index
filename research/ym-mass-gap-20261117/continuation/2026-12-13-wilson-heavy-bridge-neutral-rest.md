# A genuine Wilson bridge induces a joint neutral term in the exact signed rest response

December 13, 2026 UTC · Track A C/D1 · exact base 24099019e1a437a7d397b6c35455eb8e7e9fe948. Ordered time-continuum, three literal compact SU(2) faces, positive original magnetic couplings, heavy bridge electric weights. This is not an all-hot threshold or physical gap.

**Result.** Reconnect the two actual corner-sharing magnetic squares by the missing neighboring square that shares a link with each. The two new links carry a large total electric coefficient \(\Lambda\). In the exact low-bridge Schur complement, the terms through order \(\Lambda^{-2}\) are scalar or functions of unchanged independent petal energies. The first term that actually mixes both neutral petals is a relative electric gradient at order \(g^2\Lambda^{-3}\) for fixed positive connector magnetic coefficient \(g\). Its coefficient in the common-energy anchored **complete signed rest source** is nonzero. The bridge expansion is controlled on fixed old Sobolev/energy windows, not a formal expansion in \(g\) or an assumption of an all-hot detuning.

## 1. Actual graph, action and Gauss space

Put one old square northwest of the common corner and one southeast. Denote the root edges pointing north and east by \(u_1,u_2\). The northeast square uses both and the two **new** outer edges: after quotienting their bivalent corner by Haar translation, their oriented product is the link variable \(h:N\to E\). The connector face has literal mark \(w=\tfrac12\operatorname{Tr}(u_1 h u_2^{-1})\in[-1,1]\). All old temporal kinetic terms are unchanged. Each new link Laplacian on the bivalent invariant functions acts as the same holonomy Laplacian, so their two electric coefficients sum to \(\Lambda\) on \(h\); nothing at the shared or outer gauge vertices is removed. Work on the full invariant Hilbert space of the ordered [Kogut–Susskind compact Hamiltonian](https://doi.org/10.1103/PhysRevD.11.395). The Laplacian has eigenvalues \(n(n+2)\), normalized so the fundamental has Casimir 3. Preserve both old positive magnetic plaquette terms in \(V_{\rm old}\). Write
\[
 H=K_{\rm old}+\Lambda C_h+V_{\rm old}+g(1-w),\qquad
 \mathsf A=K_{\rm old}+V_{\rm old}+g.
\]
The scalar \(+g\) has not been dropped. \(P\) is Haar averaging in \(h\), \(Q=1-P\). These commute with the entire Gauss projector (Haar invariance under left and right multiplication at the endpoints). \(P\) holds the old two-petal physical space, including its nonradial diagonal-root singlets, not separate petal singlets. \(C_h\) commutes with \(\mathsf A\); both have their original common-domain meaning upstairs and after projection.

For real \(E\) in a fixed compact interval and bounded \(g\), \(R_E=[Q(H-E)Q]^{-1}\) on \(Q\) satisfies \(\|R_E\|\le (3\Lambda-E_+-|g|)^{-1}\) for large \(\Lambda\), since \(C_h\ge3\) there and \(\mathsf A\ge0\). The exact [Feshbach–Schur map](https://arxiv.org/pdf/2105.02058#page=3) and embedding are
\[
 F_E=\mathsf A-E-g^2 P w Q R_E Q wP,\qquad \Xi_E=P+g R_E Q wP.
\]
Here \(PwP=0\), since the bridge variable is fundamental. We retain the energy-dependent resolvent and its original physical Hilbert space; it is not an ultralocal fitted potential.

## 2. Controlled bridge expansion and the first mixed operator

Use \(B=\mathsf A-E+\kappa\), with \(\kappa=3(\Delta_1+\Delta_2)\), where \(\Delta_1,\Delta_2\) are the literal old electric coefficients on the two shared root edges. Let \(X_j^i\) be unit left-multiplication generators on those edges, and put
\[
 {\cal R}=-\sum_{i=1}^3(\Delta_1 X_1^i-\Delta_2 X_2^i)^2,\qquad
 {\cal R}_{12}=2\Delta_1\Delta_2\sum_i X_1^i X_2^i .
\]
Define these as quadratic forms on smooth Gauss-invariant states. Since simultaneous left translation at the root cancels in the trace, \(X_2^i w=-X_1^i w\). With quaternion Haar, \(w\) is one unit-coordinate linear functional of \(h\). Its three left derivatives on \(u_1\) form its three orthogonal unit tangent coordinate functionals. Thus pointwise in every old link, \(\int_h w^2=1/4\), \(\int_h wX_1^iw=0\), and \(\int_h (X_1^iw)(X_1^jw)=\delta_{ij}/4\). The product rule gives \((\mathsf A-E)wP=wPB+G\), where \(G=-2\sum_i(X_1^i w)(\Delta_1 X_1^i-\Delta_2 X_2^i)P\). The two parts are orthogonal in \(h\) and \(G^*G={\cal R}\). All are fundamental in \(h\). Separately \(Qw^2P\) is exactly the \(n=2\) character with factor \(1/4\), Casimir 8 and squared norm \(1/16\); this even term has zero inner product against the fundamental odd terms.

Let \(L=C_h|_Q\), \(D=Q(\mathsf A-E-gw)Q\). The exact right-iterated identity on fixed smooth input is
\[
 R_E=\Lambda^{-1}L^{-1}-\Lambda^{-2}L^{-1}D L^{-1}
 +\Lambda^{-3} L^{-1}D L^{-1}D L^{-1}
 -\Lambda^{-3}R_E(DL^{-1})^3 .
\]
The only unbounded coefficients are old elliptic derivatives acting on fixed smooth functions. On vectors \(QwP\psi\) each of the three factors \(D L^{-1}\) maps the appropriate fixed old Sobolev space into one of two fewer derivatives; \(L^{-1}\) is bounded and commutes with those derivatives, and \(w\) is smooth on the full compact product. Thus the error, compressed between two old vectors, is bounded by \(C\Lambda^{-4}\) on any fixed bounded old Sobolev set of order six (one side may be merely bounded). This requires no convergence of a power expansion of an unbounded operator on all states. The tests on finite old energy windows inherit the bound by elliptic regularity upstairs.

In the \(w\)-sandwich the first term pays \(1/(4\cdot3)\), the second \(B/(4\cdot3^2)\); the \(g\)-dependent odd term vanishes. The two fundamental contributions at third order are \(B^2/(4\cdot3^3)\) and \({\cal R}/3^3\). The \(g^2\) contribution from the even color is \(g^2/(3^2\cdot8\cdot16)\). Therefore
\[
 P w Q R_E Q wP
 =\frac{1}{12\Lambda}I-\frac{B}{36\Lambda^2}
   +\frac1{\Lambda^3}\left(\frac{B^2}{108}
              +\frac{{\cal R}}{27}+\frac{g^2}{1152}I\right)
   +O(\Lambda^{-4}).                                                       \tag{1}
\]
The clock terms \(I,B,B^2\) preserve independent petal conjugations: powers can involve both energies while still being diagonal in their joint energy basis. The one-edge squares in \({\cal R}\) are separately invariant. Only \({\cal R}_{12}\) couples the two angular sectors at this order. In particular an order \(g^2/\Lambda\) or \(g^2/\Lambda^2\) angular mixing inferred from a generic sparse perturbation estimate would be false on this actual graph. The even \(g^4/\Lambda^3\) term in \(F_E\) is also scalar; fixing \(g>0\) has not discarded it.

## 3. Original signed source and a nonzero physical neutral matrix element

Scale **all** electric coefficients by \(e^\tau\) and **all** magnetic terms by \(e^{-\tau}\), including the full \(g(1-w)\). At fixed actual anchor \(E\), the derivative \(S=\partial_\tau H_\tau|_0\) is the literal complete signed rest cell. Since \(Q(H_\tau-E)\Xi_{E,\tau}=0\) and changes of \(\Xi\) land in \(Q\), differentiating the exact identity \(\Xi_{E,\tau}^{*}(H_\tau-E)\Xi_{E,\tau}=F_{E,\tau}\) gives
\[
             \Xi_E^* S\Xi_E=\partial_\tau F_{E,\tau}\big|_0 .                 \tag{2}
\]
The remainder in (1) is \(C^1\) with the same order on fixed smooth vectors: \(\partial_\tau R_E=-R_E Q(\partial_\tau H_\tau)Q R_E\) and \(\|Q(\partial_\tau H_\tau)Q R_E\|\le C\), because this derivative differs from \(Q(H_\tau-E)Q\) by a bounded operator. The finitely differentiated \(D L^{-1}\) products obey the same old Sobolev control. The cross coefficient in \(F_{E,\tau}\) is \(-e^{-3\tau}g^2{\cal R}_{12}/(27\Lambda^3)\), since \(\Lambda,\Delta_j,g\) scale as specified. Thus (2) contains \(+g^2{\cal R}_{12}/(9\Lambda^3)\) as its first angular-mixing term.

This is nonzero on the actual full Gauss space, not on an artificially charged state. Let \(\psi=\chi_1(U_{\rm NW})\chi_1(U_{\rm SE})\) be the normalized product character (old rooted holonomies), and \(\varphi=3^{-1/2}\sum_i(X_1^i\chi_1(U_{\rm NW}))(X_2^i\chi_1(U_{\rm SE}))\). Haar orthogonality of the three quaternion vector coordinates makes \(\varphi\) normalized; it is a diagonal-root singlet in the two angular-\(1\) carriers and orthogonal to all radially invariant products. The root edges are first in the oriented old holonomies, so the derivatives are the corresponding actual rooted left derivatives. The anchored signed matrix element is
\[
 \langle\varphi,\Xi_E^* S\Xi_E\psi\rangle
       =\frac{2\sqrt3\,g^2\Delta_1\Delta_2}{9\Lambda^3}
                        +O(\Lambda^{-4}) .
\]
A fixed nonzero scalar normalization leaves this angular-mixing term nonzero. This is a matrix element on legitimate smooth physical test states, not a claim that these two vectors are eigenstates.

For unequal true physical energies in a fixed compact range, \(\|\Xi_{E'}-\Xi_E\|\le C|E'-E|\Lambda^{-2}\) by the resolvent identity. On smooth old inputs \(S\Xi_E\) is uniformly bounded by a fixed old first graph norm, since \(Q S Q R_E\) is bounded. Thus the extra error in using the common-anchor *matrix formula* is at most \(C|E'-E|\Lambda^{-2}\) on a fixed old Sobolev set. The projection of an actual full eigenstate with energy in the fixed compact range obeys uniform finite old Sobolev bounds: upstairs \(K_{\rm old}\) commutes with \(C_h\), their sum is nonnegative, and \(\|K_{\rm old}^j\Psi\|\le\|K_{\rm old}^{j-1}(K_{\rm old}+\Lambda C_h)\Psi\|\). Insert the actual eigenvalue equation and use bounded smooth multiplication on old Sobolev norms, then induct in \(j\). Projection \(P\) preserves these bounds. This permits comparison with the actual original-frequency matrix element at bounded endpoint energies, but does not establish how that total (including angular-preserving sector) is distributed over frequencies.

## 4. Why this helps, and what it cannot do

The earlier [corner-sharing additive-source threshold](2026-12-13-wilson-bouquet-additive-source-threshold.md) was at the original discrete transfer and required unchanged spectator configurations. This different, ordered Hamiltonian control shows precisely which term first breaks separate petal angular selection after a literal shared-link reconnection, in a different anisotropic regime. It does not import the former threshold into this graph. A true positively coupled shared-edge near crossing remains a [separate obstruction](2026-12-13-wilson-protected-crossing-soft-rest.md). Neither our heavy-bridge coefficient nor bounded-anchor errors suppress positive transitions uniformly as \(\omega\downarrow0\), control high common Gibbs energies or justify taking a uniform isotropic/log-coupling limit. The full inverse-\(5/2\) trace moment stays open; Maxwell and log-soft comparators or hidden neutral channels cannot be ruled out by this local mechanism. No priority claim for the Schur map, group harmonic identities or the ordinary Hamiltonian formulation.

[Internal verifier](verify-wilson-heavy-bridge-neutral-rest-2026-12-13.mjs) used quaternion cubature for 130 Haar and 702 tangent identities, 576 joint singlet norm checks, 108 finite noncommuting Schur remainders and corresponding signed dilation checks, and 27 parity controls. The finite matrices test the expansion and derivative independently; the actual compact proof above does not truncate the Gauss or high electric spectrum. Internal only.
