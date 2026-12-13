# Paper II: exact eight-sector counts in an unequal ten-cut Wilson carrier family

December 13, 2026 UTC · Track B2 · additive branch companion, base a7b726797f65b11d0eef5051291f1f7cc8b4b941. This concerns the original SU(2) singlet spaces and their actual cut projectors, not physical energies. The frozen manuscript, attribution status and readiness B remain intact.

**Advance.** A related ten-test graph with the same center and leaf swaps as the adjacent eleven-test paper admits an exact symmetry calculation with unequal carriers, including genuine mixed pair parities. In addition to the finite eight-character formula, the quarter cutoff has an explicit leading survivor fraction on a family with fixed proportional mismatch. At five percent carrier offsets it is \(72503/95080\) (76.2547%), compared with \(287/384\) (74.7396%) in the equal-label **same ten-test** graph. The fraction is not monotone at equality: sufficiently small proportional offsets decrease it first. This is not an extension of the exact adjacent eleven-cut theorem to unequal labels, or a computation of the full all-25-cut rank.

## 1. The actual pair-symmetric family and its exact relation range

Order the six carriers \(X,Y,b,c,a,d\), of degrees
\[
 \mathbf n=(n-\delta,n-\delta,n,n,n+\delta,n+\delta),\qquad
 0\le\delta\le q,\quad q\ge1,\quad
 n\ge\max(6q+4\delta+2,5q+4).
\]
Here \(\delta\) is an integer label offset, distinct from the letter \(d\) for one carrier. Use the common inclusive soft highest-weight cutoff \(K=2q\). The graph \(G\) is the eight center–leaf spokes, \(XY\), and the **single** leaf chord \(bc\); \(ad\) is not a tested edge. Its involutions \(\sigma=(XY),\tau=(bc),\upsilon=(ad)\) commute and preserve both all labels and the actual projectors. The common survivor is the orthogonal complement \(W\) of the range sum in \(H=\operatorname{Inv}(\otimes_i V_{n_i})\).

Let \(m_{ij}=\lceil(n_i+n_j-2q)/2\rceil\). At these parameters every tested whole power is between 1 and the lesser endpoint degree. Multiplicity-free two-carrier fusion identifies the actual range \(U_{ij}\) with the original invariant multigrade divisible by \([ij]^{m_{ij}}\); no independent cutoff on a putative field coordinate is involved. Put \(c_\delta=\lceil\delta/2\rceil\). The powers and the center derivative lengths are
\[
\begin{array}{c|c|c}
\text{edge}&m_e&s_{Zi}=n_Z+1-m_{Zi}\text{ for spokes}\\\hline
XY & n-\delta-q & -\\
bc & n-q & -\\
Zb,Zc & n-q-\lfloor\delta/2\rfloor & s_0=q+1-c_\delta\\
Za,Zd & n-q & s_1=q+1-\delta
\end{array}
\]
with \(Z=X,Y\). The floor and ceiling here matter: for odd \(\delta\), the \(Zb,Zc\) pair's largest admitted highest weight is \(2q-1\), not \(2q\). In contrast \(XY,bc,Za,Zd\) have even pair parity.

We can use the [asymmetric star theorem](TWO-CENTER-ASYMMETRIC-DESCENT-INTERNAL-REVIEW-2026-12-12.md) and the [unequal single-chord theorem](UNEQUAL-TWO-CENTER-LEAF-CHORD-2026-12-12.md), but must check their actual margins. The center degree is \(u=n-\delta\) and the leftover star dimension parameter is \(u+1-2s_0-2s_1=n-4q+\delta+2c_\delta-3\), strictly above the largest opposing residual leaf degree \(q+\delta\). At the two moving chord endpoints the residual degree is \(q\); the harder first directional step uses \(N_Z=u-s_0\) and \(N_Z\ge q+2s_0\), since \(N_Z-(q+2s_0)=n-4q-\delta-3+3c_\delta\ge0\). The second step only raises \(N_Z\). The unchanged leaves \(a,d\) are equal at \(n+\delta\). The polarized quantities are \(k_*=2q,\ T_*=u+q,\ h_*=q-2\delta\). Thus \(2s_1-2<T_*-k_*\), \(2(n-q)>T_*\), and \(h_*\le s_1\), which is the exact pole condition, not an assumption of regularity at a leaf collision. For the central split put \(\{b,c\}\mid\{a,d\}\); its requirement is \(m_{XY}\ge4s_0\), which follows from \(n\ge5q+4\) and \(4c_\delta\ge\delta\).

Consequently the eight-spoke rank removes just the twelve disjoint opposite-spoke double counts; \(bc\) has four disjoint spoke intersections and the two genuine three-edge overlapping matchings, and \(XY\) intersects the sum only in its literal intersection with \(bc\). This proves the total
\[
 \dim \sum_{e\in G}U_e=\sum_e\dim U_e
             -\sum_{\{e,f\}\ {\rm disjoint}}\dim(U_e\cap U_f)
             +\sum_{M\ {\rm perfect}}\dim\bigcap_{e\in M}U_e .        \tag{1}
\]
These are 10 edges, 17 disjoint pairs and 2 complete matchings; (1) uses the actual rank theorem, not arbitrary inclusion–exclusion among noncommuting projectors.

## 2. Exact relations before symmetry: independence in the original multigrade

The oriented matching boundary maps are as in the [adjacent four-sector proof](PAPER-II-ADJACENT-FOUR-SECTORS-2026-12-13.md#2-exactness-and-the-two-distinct-orientations). A disjoint pair determines a unique perfect matching of all six slots, even if its last edge is untested. Inside one perfect matching, its pair restrictions commute; simultaneous active/inactive joint spaces make the boundary complex an ordinary simplex. The only issue before declaring an exact character is whether the matching relations are independent across perfect matchings.

At a tested slot \(e\), any component of a relation in a complete matching through \(e\) is a sum of elements that are simultaneously soft in \(e\) and another edge of that matching. The three coupled spins obey the singlet triangle, so the third highest weight is at most \(4q\); all these components are divisible by the two remaining brackets to their respective powers \(\lceil(n_i+n_j-4q)/2\rceil\), or to a stronger power if also soft. For any remaining leaf \(v\), each of the at most three matchings through \(e\) pairs it with a different partner. Freeze the other spinors generically. The resulting spaces in the original degree \(n_v\) are multiples of three distinct binary linear powers, whose dual jet lengths are at most \(2q+\delta+1\). The inequality \(n_v+1\ge3(2q+\delta+1)\) follows from the declared lower bound on \(n\). Ordinary Hermite interpolation gives simultaneous independent dual evaluations and hence directness of these three multiple spaces. This is the unequal version of the [verified full matching directness](FULL-MATCHING-RELATION-REFEREE-2026-12-03.md), **in the edge slots**. Vanishing on the generic open set implies a true original polynomial relation vanishes identically. It does not assert directness of the range projections in \(H\).

The matching-generated relation module therefore has precisely the pair-intersection dimension minus the full-intersection dimension. Comparing to (1) proves exhaustion of actual relations. We have an equivariant Euler characteristic for \(W\), with no unaccounted homology term in this admitted ten-cut range.

## 3. The complete eight-character formula

For a matching \(M\subseteq G\), including the empty matching, let \(\mathbf a(M)\) be the six residual labels obtained by subtracting \(m_e\) from both endpoints of each \(e\in M\). The intersection at this matching is the product of its brackets to these powers times the original invariant space at residual degrees; this follows by coprimeness and invariance of the divided product. For a group element \(g\in\langle\sigma,\tau,\upsilon\rangle\), only matchings fixed as sets enter its trace. Define \(\epsilon(g,M)\) as the product of (i) the sign of the permutation of the ordered edges of \(M\) and (ii) \((-1)^{m_e}\) for every reversed bracket. In particular do not drop (ii) for odd unequal edge powers or (i) when two disjoint edges are exchanged. A fixed matching has constant residual label along each cycle \(C\) of \(g\).

For \(p_j(z)=z^{-j}+z^{2-j}+\cdots+z^j\) put
\[
 L(g,\mathbf a)=[z^0](1-z^2)\prod_{\text{cycles }C}p_{a_C}(z^{|C|}).
\]
An elementary tensor trace on the weight basis identifies the indices within each cycle; the weight-zero coefficient minus weight-two coefficient extracts the singlet trace, since each higher even spin contributes to both. Odd highest-weight summands contribute to neither. The total trace is therefore
\[
 \operatorname{tr}(g\mid W)=
 \sum_{\substack{M\subseteq G\ {\rm matching}\\gM=M}}
          (-1)^{|M|}\epsilon(g,M)L(g,\mathbf a(M)).                  \tag{2}
\]
The multiplicity of every specified sign character \(\chi\) is \( \frac18\sum_g\chi(g)\operatorname{tr}(g\mid W)\). This is an exact finite formula including the odd-\(\delta\) cases, not a limit or comparison only of dimensions. The same group acts on the full all-cut kernel, when all its cutoffs are common; inclusion gives sector upper bounds there but not equality.

At proportional large degrees every nonidentity term is \(O(n^2)\). When there are at least two singleton cycles, use weight reflection symmetry to write the trace as half the second finite difference \([z^0](1-z^2)(1-z^{-2})\) applied to the product. Put the differences on two different singleton factors; each becomes two endpoint monomials, leaving at most three free weight factors. Fixing all but the last exponent bounds their coefficient by \(O(n^2)\). If there are three swaps and no singleton, the three cycle factors already give this raw bound. This proves that the exact leading ratio of the whole ten-cut survivor to its ambient space is the same leading ratio **inside each of the eight character sectors**, including unequal proportional labels.

## 4. The nonmonotone quarter-ray fraction is explicit

Set \(n=40t,\ q=5t,\ \delta=\lambda t\), with rational \(0\le\lambda\le2\), using a subsequence of integer \(t\) for which \(\delta\) is even. All stated degree conditions hold for sufficiently large \(t\). Thus \(K=n/4\), \(\mathbf n/t=(40-\lambda,40-\lambda,40,40,40+\lambda,40+\lambda)\). At \(\lambda=2\) these are genuine five percent deviations, not \(o(n)\). Parity rounding is paid in the finite theorem; the subsequence just gives simple affine rays.

For exact residual slopes \(\mathbf a/t=\mathbf A\) use bounded compositions with \(T=\frac12\sum A_i\). The singlet count is the coefficient of degree \(Tt\) in \((1-w)\prod_i(1+w+\cdots+w^{A_it})\); by symmetry the usual weight-two coefficient equals the preceding coefficient. Hence it is
\[
 \sum_{J\subseteq[6]}(-1)^{|J|}
       \binom{(T-\sum_{i\in J}A_i)t+4-|J|}{4},
\]
with the coefficient convention of zero below the denominator degree. Write \(s_J=T-\sum_{i\in J}A_i\). The quartic term vanishes: the sum over \(s_J>0\) of the signed fourth powers is one half the unrestricted sum by taking complements, and six finite differences kill a fourth-degree polynomial. The coefficient of \(t^3\), times 24, is
\[
 \sum_{s_J>0}(-1)^{|J|}(10-4|J|)s_J^3.                              \tag{3}
\]
Terms on the boundary contribute at most a constant. At \(\lambda=0\) all residual slope degrees are 5 or 40, so every \(s_J(0)\) is a multiple of 5. The sum of the absolute slopes of the six residual labels is at most 4: meeting a matched edge replaces its two original slopes \(v_i,v_j\) by \(\pm(v_i-v_j)/2\), without increasing their joint absolute sum. Therefore \(|s_J'|\le2\), and no nonzero intercept changes sign on \([0,2]\). Formula (3) is an actual cubic polynomial throughout this interval (one-sided at the zero-intercept endpoints), not a fit to finite ranks.

Summing (3) over the matching modules of (2) at the identity gives the following coefficients, with the \(24/t^3\) normalization:
\[
\begin{array}{c|rrrr}
 &1&\lambda&\lambda^2&\lambda^3\\\hline
 H&768000&0&-1920&40\\
 \text{single ranges}&225000&900&-6240&262\\
 \text{double intersections}&34000&0&-3000&380\\
 \text{triple intersections}&3000&0&-480&80\\
 W&574000&-900&1800&78
\end{array}
\]
Hence inside **each** character,
\[
 \lim_{t\to\infty}\frac{\dim W_\chi}{\dim H_\chi}
  = \frac{574000-900\lambda+1800\lambda^2+78\lambda^3}
         {768000-1920\lambda^2+40\lambda^3}.
\]
The same leading formula holds along all admitted even-cutoff sequences with \(q/n\to1/8\) and \(\delta/n\to\lambda/40\), not just those divisible affine rays. For the actual integer residual labels, expand each binomial with nonnegative intercept through degree three, discarding a uniform \(O(n^2)\) remainder (intercepts bounded near the threshold contribute \(O(1)\)). The exact fourth-power cancellation by complements holds before scaling. The remaining cubic positive-part expression is continuous in the scaled residual labels, and the actual ceiling changes any label by at most one. This justifies the limit without imposing even \(\delta\). It equals \(287/384\) for equal labels, \(18364439/24572180\) at \(\lambda=1/4\) (slightly lower), and \(72503/95080\) at \(\lambda=2\) (higher). In particular small unequal offsets are not a uniformly favorable direction. This compares the **same** ten cut paths and cutoff scaling; it does not compare ten cuts to eleven.

## 5. Literature, checks, and limits

- [HMSV, 0909.3230 Proposition 2.1 and Theorem 2.2](https://arxiv.org/pdf/0909.3230#page=6) establishes bracket straightening and the integral noncrossing basis of the weighted invariant ring; [HMSV's weighted polytope analysis](https://math.stanford.edu/~vakil/files/HMSVIfinal0228.pdf#page=14) is relevant prior to counting ambient weighted multiplicities. Neither supplies the actual matched powered-cut relation exhaustion and the signed survivor character at the specified moving cutoff. The tensor trace, weight count and all single-intersection multiplicities themselves are established representation methods.
- [Migliore–Miró-Roig–Nagel, Theorem 3.3](https://msp.org/ant/2012/6-3/ant-v6-n3-p04-s.pdf#page=10) credits the binary inverse-system input; the step here is verifying exact true unequal margin and relation exhaustion and combining them equivariantly. The [earlier unequal one-chord theorem](UNEQUAL-TWO-CENTER-LEAF-CHORD-2026-12-12.md) does much of the geometric work. This is an explicit family and a new scoped deduction for the manuscript, not a claim that ordinary weighted invariant theory or our geometric input has worldwide priority.
- [Portable independent checks](verify-paper-ii-unequal-ten-cut-2026-12-13.mjs): coefficient convolution and separate Clebsch–Gordan triangle enumeration agree on 480 original residual grades, and 1,890 explicit unequal margin cases pass. Exact rational rays, reversal signs and cubic coefficients are reproduced. In the mixed-parity fixture \((11,11,12,12,13,13),K=2\), project 332 literal powered bracket columns (178 orbit representatives) to the eight exact characters. The modular cut ranks are \((45,25,35,41,31,39,47,29)\) in bit-character order \(0,1,\ldots,7\) with bits \(\sigma,\tau,\upsilon\); they exhaust the independent characteristic-zero total. Survivor dimensions in that order are \((123,95,91,100,95,108,100,76)\). Modular rank alone is only a lower certificate; the proof is what makes the ranks exact.
- Both actual adjacent eleven-cut unequal exhaustion and full-25 rank remain open. No low physical energy, normalized stress-source overlap, common gap or external publication readiness follows. Frozen manuscript and readiness B unchanged.
