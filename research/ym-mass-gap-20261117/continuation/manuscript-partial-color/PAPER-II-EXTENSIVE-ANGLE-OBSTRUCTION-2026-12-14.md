# Paper II: quadratically many nearly coincident directions at the literal quarter cutoff

December 14, 2026 UTC · Track B2 · exact reviewed base f4603109f48db652a95f5d1efe1229b491144032. Internal quantitative boundary for the hereditary eleven-cut theorem. The frozen manuscript and all published-facing settings are unchanged.

**Result.** In the actual two-raised-label family of Paper II, two tested ranges \(Xb\) and \(Xc\) have zero intersection but at least \(c n^2\) principal cosines are \(1-O(e^{-n/160})\). The estimate is uniform through the entire allowed \((\delta,\varepsilon)\) square. Consequently no uniformly conditioned linear change to orthogonal matching coordinates is possible. This is a stronger limitation than showing one nearly common vector or any prescribed fixed number of cosines close to one. It is not a different rank theorem or a statement about the smallest positive eigenvalue of the full eleven-projector sum.

## 1. Use the exact eleven-cut setting

The invariant space is \(\mathcal I=\operatorname{Inv}(V_n^X\otimes V_n^Y\otimes V_{n+2\delta}^a\otimes V_n^b\otimes V_n^c\otimes V_{n+2\varepsilon}^d)\) with the same invariant Hilbert product as in [the manuscript](PAPER-II-ELEVEN-CUT-MANUSCRIPT-2026-12-14.md). Here \(q=\lfloor n/8\rfloor\ge1\), \(0\le\delta,\varepsilon\le q\), and \(P_b,P_c\) are the original orthogonal projections onto intermediate highest weight at most \(2q\) on \(Xb,Xc\). The literal inclusive cuts \(2q\) and \(2q+1\) agree (equal-carrier pairs only have even highest weights). Their ranges have zero intersection by the paper's local bracket argument: the distinct prime brackets \([Xb]\) and \([Xc]\) would both divide a common polynomial to order \(n-q\), but their product would then have \(X\)-degree \(2(n-q)>n\). This uses actual spinor degrees and needs neither the full Euler rank nor a general split assumption.

## 2. A long band of conditioned triple-spin vectors

On the actual \(X,b,c\) triple, consider the unit product \(\phi=|+\rangle_X|-\rangle_b|-\rangle_c\) of extreme magnetic weights in \(V_n\), where \(J_z=\pm n/2\). The weights on \(b,c\) are jointly lowest and lie entirely in their maximal total representation \(V_{2n}\). In the coupling of \(V_A,V_B\) for \(A\le B\), the extreme state \(|+\rangle_A|-\rangle_B\) has probability
\[
 w_s(A,B)=\frac{(B-A+2s+1)\,A!\,B!}{(A-s)!\,(B+s+1)!},
 \qquad 0\le s\le A ,
\]
in highest weight \(B-A+2s\). This is the single surviving term of [the Wigner \(3j\) factorial formula](https://dlmf.nist.gov/34.2#E4), with the standard \(2J+1\) conversion back to a squared Clebsch–Gordan coefficient. An independent check below uses the exact tridiagonal total Casimir on the fixed magnetic-weight basis, with its full finite spectral moments rather than the \(3j\) formula.

For a selected pair \(Xb\) or \(Xc\) this gives the exact high-spin tail
\[
 \big\|(1-P_{\rm pair})\phi\big\|^2
 = \sum_{j=q+1}^{n} w_j(n,n)
 =\frac{(n!)^2}{(n-q-1)!\,(n+q+1)!}
 \le e^{-n/80}\qquad(n\ge8).
\]
The series telescopes by writing its summand as \(B_j-B_{j+1}\) with \(B_j=(n!)^2/[(n-j)!(n+j)!]\) and \(B_{n+1}=0\). The last factor is \(\prod_{r=0}^{q}(n-r)/(n+r+1)\); \(\log(1-x)\le-x\) bounds its logarithm by \(-(q+1)^2/(n+q+1)\le-n/80\). No Gaussian approximation is needed.

For the whole triple \(X,b,c\) use \(A=n,B=2n\). Let \(Q_s\) be its total projector to \(V_{j_s}\), \(j_s=n+2s\). For \(0\le s\le\lfloor n/256\rfloor\),
\[
 \|Q_s\phi\|^2=w_s(n,2n)\ge\tfrac12\,3^{-s}.
\]
Indeed \(w_0=(n+1)/(2n+1)\) and the ratio to \(w_0\) contains the factor \((n+2s+1)/(n+1)\ge1\) and the product \(\prod_{i=0}^{s-1}(n-i)/(2n+2+i)\ge3^{-s}\). Each pair projector commutes with triple spin: it commutes with the diagonal SU(2) action on the triple. Therefore the normalized \(\phi_s=Q_s\phi/\|Q_s\phi\|\) pays both errors,
\[
 \|(1-P_b)\phi_s\|^2,\ \|(1-P_c)\phi_s\|^2
 \le 2e^{-n/80}3^s\le 2e^{-n/160}.
\]
Here and just in this triple calculation \(P_b,P_c\) denote the same pair operators before restriction to \(\mathcal I\). Since the trial vector has one fixed \(J_z\) value, the state inside a selected \(V_{j_s}\)-isotypic block is one normalized left multiplicity vector times the unit weight vector in \(V_{j_s}\); the weight space in a single irreducible representation is one-dimensional. Both pair operators act on that multiplicity factor, independent of the weight.

## 3. The spectator multiplicity is essential

On \(Y,a,d\), first couple \(a,d\). Any intermediate highest weight \(2r\) with
\(\lceil n/3\rceil\le r\le\lfloor n/2\rfloor\)
occurs once, since the extremes are \(2|\delta-\varepsilon|\) and \(2n+2\delta+2\varepsilon\) and the parity is even. Coupling to \(V_n^Y\) contains \(V_{n+2s}\), since \(s\le r\), \(r\le n+s\) and all total parities agree. These are orthogonal copies under the \(a,d\) Casimir. Thus each \(j_s\) has at least \(\lfloor n/2\rfloor-\lceil n/3\rceil+1\) independent right multiplicities. For each such copy contract the left and right \(V_{j_s}\) through their unit singlet, preserving the chosen **left multiplicity vector**. The pair errors are unchanged, by Schur's lemma; the different right copies, and different \(j_s\), are orthogonal and remain orthogonal after applying either pair operator. Hence there is a genuine invariant trial space \(\mathcal S\) with dimension at least
\[
 D_n^{\rm trial}=(\lfloor n/256\rfloor+1)
           (\lfloor n/2\rfloor-\lceil n/3\rceil+1)
 \ge n^2/3072
 \quad(n\ge12),
\]
on which the same squared-error inequality holds for **every** vector, not only for an orthonormal list.

Put \(\epsilon_n=2e^{-n/160}\). For all sufficiently large \(n\), \(P_b\) is injective on \(\mathcal S\); for \(y=P_bx\) its image satisfies
\[
 \|(1-P_c)y\|\le2\sqrt{\epsilon_n}\|x\|
       \le 2\sqrt{\epsilon_n/(1-\epsilon_n)}\|y\|.
\]
The singular-value min–max principle gives at least \(D_n^{\rm trial}\) singular values of \(P_c|_{\operatorname{Ran}P_b}\) at least \(\sqrt{1-4\epsilon_n/(1-\epsilon_n)}=1-O(e^{-n/160})\). Since actual intersections are zero, these are strictly less than one at every finite \(n\). The constants, and the threshold for the explicit lower bound, are uniform in the two raises.

In any compatible matching decomposition from the rank theorem the labels supporting \(U_{Xb}\) and \(U_{Xc}\) are disjoint. If an invertible map \(T\) makes those coordinate summands mutually orthogonal, choose principal unit vectors \(u,v\) in the two ranges with phases so that \(\|u-v\|^2=2(1-\langle u,v\rangle)\). Then \(\|T(u-v)\|^2=\|Tu\|^2+\|Tv\|^2\ge2/\|T^{-1}\|^2\). Hence \(\|T\|\|T^{-1}\|\ge (1-\langle u,v\rangle)^{-1/2}\), growing at least exponentially. This refutes a label-uniform orthogonalizing condition number while respecting exact algebraic distributivity. Other projectors can act on the difference of the two near vectors, so this argument **does not** bound the full eleven-cut frame from above or below.

## 4. Attribution and referee disposition

[Livine–Speziale §3](https://arxiv.org/pdf/0705.0674#page=7) give coherent intertwiners and the spinor extremal vectors; the classical \(3j\) factorial formula and singular-value min–max are not new. The [earlier compact pair/Hankel result](PAIR-CUT-HANKEL-ANGLE-2026-12-10.md), with [Chu–Madore–Steinacker, equations (3.17) and (4.8)–(4.9)](https://arxiv.org/pdf/hep-th/0106205#page=11) as a source of the Bessel-scale comparison, establishes any prescribed fixed number of near-unit cosines for equal carriers above the square-root scale, through the central total-spin block. The [previous mixed pair/triple exponential example](MIXED-SOFT-PRINCIPAL-ANGLE-2026-12-03.md) uses a different pair of ranges and one coherent vector. Neither result gives the growing multiplicity here. The specific contribution is the simultaneous tail control over a linear number of actual total-spin sectors and the independent spectator multiplicity in the allowed unequal-label family. This is a scoped extension, not a conclusion of broader originality. The [hereditary split theorem](PAPER-II-ELEVEN-HEREDITARY-DECOMPOSITION-2026-12-14.md) and its separate noncentral and powered rank obligations are neither replaced nor upgraded by it.

[Independent exact fixtures](verify-paper-ii-extensive-angle-2026-12-14.mjs) check 1,398 total-Casimir moments, 914 allowed spectator count/triangle cases, 94 exact pair-tail sums and 98 shared-degree cases. For the moment check the tridiagonal \(4J^2\) diagonal is \(A(A+2)+B(B+2)+2(A-2i)(-B+2i)\); the product of the two entries across step \(i\to i+1\) is \(16(i+1)^2(A-i)(B-i)\), so a diagonally rescaled integer matrix reproduces exactly the diagonal powers at the initial extreme vector. Weight moments through degree \(A\) determine these finite distributions by a Vandermonde identity. No thermal weight, physical energy, calibrated source overlap, continuum threshold, external review or readiness change follows.
