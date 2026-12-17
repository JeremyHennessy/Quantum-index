# Exact three-cut homology in every spin channel, and the first failed fixed-power twist

December 17 UTC · Track B · additive to [Paper II B.2](PAPER-II-ELEVEN-CUT-ASSEMBLED-B2-2026-12-16.md) and the [stable-triangle audit](PAPER-II-B2-STABLE-TRIANGLE-TWIST-2026-12-17.md). The three-edge subfamily has an exact, classical reduction even with unequal bracket powers and arbitrary carrier degrees. The physical quarter-grade triangle is exact **without** assuming B.2; its first positive-degree fixed-power twist already has homology at multiplier two. Neither assertion determines the eleven-cut rank.

## 1. Reduce the three-carrier channel to the four-point Plücker ring

In characteristic zero take three slots numbered 1,2,3 with degrees \(D_1,D_2,D_3\). The multiplicity of highest weight \(k\) for their Koszul complex is computed by tensoring every term with the self-dual \(V_k\) and taking invariants. Exactness of this multiplicity functor follows by compact SU(2) averaging. The fourth slot has degree \(D_4=k\). In this channel put
\[
 (a,b,c)=([12],[13],[23]),\qquad (x,y,z)=([34],[24],[14]).
\]
The full multigraded invariant ring is \(R=S/(P)\), \(S=\mathbb C[a,b,c,x,y,z]\), \(P=ax-by+cz\), homogeneous of multidegree \(\mathbf1=(1,1,1,1)\). This is the four-label case of classical straightening; see [Howard–Millson–Snowden–Vakil, §2.1–2.2, especially the noncrossing basis](https://math.stanford.edu/~vakil/files/hmsv2-121109.pdf#page=5). In four labels there is just one crossing type (13 with 24); replacing its product reduces it to the other two pair products. Independence of the resulting noncrossing monomials proves that the single relation suffices, in the full Cox multigrading, not merely the diagonal.

Use the three literal generators \(a^{m_1},b^{m_2},c^{m_3}\), with each \(m_i\ge1\). Their Koszul complex in \(S\) only has degree-zero homology, \(Q=S/(a^{m_1},b^{m_2},c^{m_3})\), because they are powers of three separate variables. Multiplication by \(P\) on the ambient termwise free complex yields the short exact sequence from complexes over \(S\) to complexes over \(R\). Its long exact sequence gives
\[
 H_i(K_R)=0\ (i\ge2),\qquad
 H_1(K_R)_D=\ker(P:Q_{D-\mathbf1}\to Q_D),\quad
 H_0(K_R)_D=\operatorname{coker}(P:Q_{D-\mathbf1}\to Q_D).
\]
These are the literal Koszul boundary maps. The intersection of powers on any subset of the three distinct brackets is their product: divisibility holds in the original polynomial ring, whose distinct bracket polynomials are irreducible and nonassociate, and a quotient of an invariant by their product is invariant. Thus in the physical grade this is exactly the genuine intersection complex, not a geometric replacement for its maps.

## 2. Exact rank formula in all grades, including unequal powers

Put \(S_D=(D_1+D_2+D_3+D_4)/2\). If the sum is odd, there are no invariant monomials. Otherwise define
\[
 d=(D_1+D_2-S_D,\ D_1+D_3-S_D,\ D_2+D_3-S_D),\quad
 h=(S_D-|d_1|-|d_2|-|d_3|)/2,\quad C_j=m_j-1-\max(d_j,0).
\]
The three differences of opposite-edge exponents are exactly \(d\). Factor their unique excess monomial, using the first variable of each opposite pair for positive difference and its partner for negative difference. Every remaining paired exponent gives one of \(u=ax,v=by,w=cz\), all of degree \(\mathbf1\). Thus \(Q_D\) is the degree-\(h\) component of the Artin complete intersection with caps \(C_1,C_2,C_3\), times the same excess monomial for both source and target. The source has paired degree \(h-1\). Negative cap, inadmissible grade or half-integral \(h\) means a zero block; homogeneous components outside the Hilbert range are also zero. This identification does not require a stability condition or a chosen tree degeneration.

Let \(L_C(t)=[s^t]\prod_j(1+s+\cdots+s^{C_j})\), zero for \(t<0\) or out of range. Multiplication by \(u-v+w\) has maximal consecutive rank: after rescaling the middle variable its linear form is the all-ones linear form, which is Lefschetz for this monomial complete intersection in characteristic zero (see [Cook, Theorem 1.1 and §2, citing Stanley and Watanabe](https://arxiv.org/pdf/1111.4979)). The particular form follows from the existence theorem as well: the Lefschetz open set intersects the torus of nonzero coefficients, and diagonal rescaling acts transitively on that torus. Therefore
\[
 \dim H_1(K_R)_D=[L_C(h-1)-L_C(h)]_+,\qquad
 \dim H_0(K_R)_D=[L_C(h)-L_C(h-1)]_+.
\]
For the six slots of Paper II sum either channel formula against the exact Clebsch–Gordan multiplicity of \(V_k\) in the untouched spectator triple. This direct sum is exact in each degree; no homogenized generic deformation of the bracket powers has been taken.

## 3. The literal quarter triangle and its first fixed-power twist

Use the actual \(\{Xb,Yb,XY\}\) subfamily, \(q=\lfloor n/8\rfloor\ge1\), \(m=n-q\), all three powers \(m\). At multiplier \(r\) put \(N=rn\), so \(D=(N,N,N,k)\). In a parity-compatible channel \(0\le k\le 3N\), \(d_j=(N-k)/2\), all caps equal \(C=m-1-\max((N-k)/2,0)\), and
\[
       h=k\quad(k\le N),\qquad h=(3N-k)/2\quad(k\ge N).
\]

* **At \(r=1\)**, the inequality \(3C-2h\ge n-3q-3\ge2\) holds, both for \(k\le N\) (expand and use \(k\le n\)) and for \(k\ge N\) (use \(h\le n\)). The Hilbert function is nondecreasing through this range by Lefschetz symmetry and unimodality, so every channel's \(H_1\) vanishes. This is an independent proof of triangle exactness, for **any spectators**.
* **At \(r=2\)**, take \(k=N=2n\). Then \(h=2n\), \(C=n-q-1\) and reflected degree \(j=3C-h=n-3q-3\ge2\), with \(j+1\le C\). Symmetry gives \(L_C(h-1)-L_C(h)=L_C(j+1)-L_C(j)=j+2=n-3q-1\) using the unrestricted low-degree three-variable count. The spectator degrees are \(N+4\delta,N,N+4\varepsilon\), and the step-two overlap of intermediate weights gives multiplicity \(N-2|\delta-\varepsilon|+1\) for \(k=N\). Thus just this one channel proves that total \(H_1\) at \(r=2\) is at least \((2n-2|\delta-\varepsilon|+1)(n-3q-1)>0\). The exact sum in the example \((n,\delta,\varepsilon)=(8,0,1)\) gives dimension 563. The formulas also cover the wall \(\delta=\varepsilon\), where the earlier stable-quotient argument deliberately made no claim.

The failure at multiplier two is for **fixed powers** \(m_j=m\); it does not disprove the theorem with quarter cutoffs recomputed for the multiplied degrees.

## Attribution and scope

The triangle constituent (including the first-twist calculation as an explicit corollary) is a direct consequence of classical four-point straightening and monomial Lefschetz after the above grading conversion. It should not be presented as the standalone novelty of Paper II. This is stronger in finite grades than the earlier stable-locus slope, but does not identify the entire eleven-cut complex with one Plücker relation or a monomial complete intersection: cutting a cross-edge to a spectator mixes the three-carrier channels, and the single short exact sequence used here no longer computes its ranks. [Nambi–Selvaraja, Theorems 1.2 and 4.8](https://arxiv.org/abs/2612.04627) addresses symbolic/ordinary ideal powers via d-sequences, not this literal multigraded homology. The full comparison, scientific priority and readiness B remain unchanged. No external referee, publication or physics claim.

The internal fixture compares the formula to direct six-bracket monomial enumeration and literal Plücker matrices modulo two primes, then checks onset and spectator CG multiplicities. Modular replay supports the characteristic-zero proof, rather than asserting arbitrary characteristic.
