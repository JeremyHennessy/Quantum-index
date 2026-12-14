# Paper II: a growing alternating obstruction on ten actual pair cuts

December 14, 2026 UTC · additive Track B2 · exact base 6b434d7f801e809d0e2841b27021d3fcf52aca59. Frozen manuscript and readiness B unchanged.

**Results.** The ten-pair obstruction is not peculiar to six carriers of highest weight 8. For five active slots forming \(K_5\) and one spectator, an explicit characteristic-zero count forces cubic-in-\(q\) families of nonmatching relations with equal labels near \(n=3q\). In particular at \(n=3q+3\) and \(n=3q+5\) there is a sign-alternating relation for every \(q\ge1\). This uses a **wider** cutoff than one quarter. At the literal-quarter cutoff we instead verified **no ten-cut relations at \(9\le n\le16\)** and proved that the sign Euler criterion is positive only at \(n=8\) for \(n\ge4\) (not a general absence theorem for \(n>16\)). The two limits must not be conflated.

## 1. Actual pair ranges and the matching complex

Use the same six-carrier invariant space \(\mathcal I_n=\operatorname{Inv}(V_n^{\otimes6})\) and the actual pair projector with inclusive highest-weight threshold \(2q\) (threshold \(2q+1\) has the same range). On the ten edges of \(K_5\) its range \(U_{ij}\) is the fixed multidegree piece divisible by \([ij]^{n-q}\). This follows directly by multiplicity-free Clebsch–Gordan. We work over characteristic zero. There are no adjacent intersections when \(n>2q\); disjoint intersections are literal products of the two primitive powers. Write \(C_2\to C_1\to C_0\) for disjoint pair intersections, individual ranges and \(\mathcal I_n\), with the matching-boundary signs. No three disjoint edges exist on five vertices.

In fact \(C_2\to C_1\) is injective when \(n\ge3q+2\). To see this after restriction to any one selected edge, divide out its bracket power. Its disjoint partner ranges are the three powers on the remaining triangle. To isolate the term \([jk]^{n-q}L\) with donor \(i\) the other triangle vertex, apply \(E_{j,i}^{q+1}E_{k,i}^{q+1}\). This kills the other two triangle terms and commutes with \([jk]^{n-q}\). The two arrows act injectively on \(L\): the recipient degrees are \(q\) and the donor degrees before their successive actions are \(n,\ n-(q+1)\). The usual binary kernel calculation proves injectivity whenever donor minus recipient is at least the differentiation order: the kernel requires primitive bracket power \(d-\ell+1\) for donor degree \(d\) and arrow order \(\ell\). Thus each link is a direct sum and a boundary with every component zero has all entries zero. This argument is in the original multidegree, not a field-localized lifting assertion. It controls \(K_5\) and its subfamilies, not the added edges to the sixth slot.

## 2. Exact sign multiplicities and a rigorous lower bound

Take the sign representation of the simultaneous \(S_5\) action on the active slots. Let \(a_i=\dim C_i^{\rm sign}\) and define
\[
 {\cal K}=\{0\le k\le q:\ k+n\ \text{odd}\},\qquad W=\bigoplus_{k\in{\cal K}}V_{2k}.
\]
The flip of the two residual degree-\(q\) factors on highest weight \(2k\) is \((-1)^{q-k}\); the removed primitive bracket power contributes \((-1)^{n-q}\). Requiring the combined sign minus gives precisely \({\cal K}\). The three sign dimensions are:
\[
 a_0=\dim\operatorname{Inv}(\wedge^5V_n\otimes V_n),\quad
 a_1=\dim\operatorname{Inv}(W\otimes\wedge^3 V_n\otimes V_n),\quad
 a_2=\dim\operatorname{Inv}(\wedge^2 W\otimes V_n\otimes V_n).
\]
These follow by fixing the slot labels of one edge or one two-edge matching and taking their stabilizer equivariants, not by multiplying a single-edge sign dimension by ten. In \(C_2\) swapping the two edges is even as a slot permutation but odd on the ordered matching chain, which enforces the exterior square. The two unused carriers are fixed by the matching stabilizer. Since \(4q\le2n\), every even highest weight in \(\wedge^2 W\) appears once in \(V_n\otimes V_n\). Consequently \(a_2\) is the zero weight count there.

Here are explicit finite integer formulas. Let \(P_j(t)=0\) for \(t<0\); for \(t\ge0\) take \(P_0(t)\) as the partition count using \(2,3,4,5\) and \(P_1(t)\) using \(2,3\). For \(n\ge3q+2\), with \(M_t=\#\{k\in{\cal K}:k\ge t\}\),
\[
\begin{split}
 a_0&=P_0(2n-10)-\sum_{i=0}^4P_0(n-7-i),\\
 a_1&=\sum_{k\in{\cal K}}\sum_{t=-k}^{k}
       \left(P_1(n-t-3)-P_1(-t-2)-P_1(-t-3)-P_1(-t-4)\right),\\
 a_2&=\binom{M_0}{2}+\sum_{t=1}^q M_t^2 .
\end{split}
\]
For the first two expressions, distinct weights in each exterior power enumerate the Gaussian binomial coefficient. For example the weight \(n+2t\) multiplicity in \(\wedge^3V_n\) is the coefficient of \(x^{n-t-3}\) in \((1-x){n+1\brack3}_x\), by reflecting the selected indices and subtracting the distinct-index offset. In the displayed donor range, no product of two numerator exponents contributes. The same calculation for \(\wedge^5\) gives exponent \(2n-10\). The zero-weight pairs in \(\wedge^2 W\) are two different zero-weight vectors or vectors of opposite nonzero weights, proving the last formula. By the exact sign Euler identity
\[
 \dim H_1^{\rm sign}-\dim H_0^{\rm sign} = a_1-a_2-a_0 =: \delta(n,q),
\]
so a positive \(\delta\) actually forces nonmatching relations. Negative \(\delta\) alone does not prove their absence.

## 3. Growing rays and a leading-width regime

At \(n=3q+j\) with \(j=2,3,4,5\), \(\delta\) is a cubic quasi-polynomial in \(q\) for \(q\ge4\), with period dividing 60. Proof: \(P_0(t)\) and \(P_1(t)\) on nonnegative arguments have periods dividing 60 and 6, respectively, by partial fractions at roots of unity; their degrees are at most 3 and 1. In the middle sum regroup by \(t\) with weight \(M_{|t|}\), split at zero and the three negative argument boundaries, then by residue class mod 6. The weight and summand are affine on each residue interval; its endpoints advance affinely on \(q\bmod60\). Sums of their products are cubic on that progression. For \(a_2\) the same follows by summing squares of affine parity-lattice weights. The distinct zero and empty boundary terms are included, not extended by a polynomial to negative arguments.

The exact [fixture](verify-paper-ii-growing-k5-sign-2026-12-14.mjs) evaluates forward differences on every residue's first grid \(q_0\in[4,63]\), step 60. The minima of orders \(0,1,2,3\), respectively, on the four rays are:
\[
\begin{array}{c|rrrr|rrr}
 j &\min\delta&\min\Delta\delta&\min\Delta^2\delta&\min\Delta^3\delta&
 q=1&q=2&q=3\\ \hline
 2 &3&3693&18000&16200&0&1&2\\
 3 &6&4102&18690&16200&1&2&4\\
 4 &1&3444&17580&16200&0&0&1\\
 5 &5&3864&18270&16200&1&2&3
\end{array}
\]
All fourth differences are zero as independently checked. The analytic quasi-polynomial degree bound, plus Newton's forward-difference identity on each progression, makes this an **infinite** positivity proof, not an inference by fitting a finite table. In particular rays \(j=3,5\) give a genuine positive sign obstruction for every \(q\ge1\), and \(j=2,4\) in the indicated positive ranges.

More generally, with \(n/q\) bounded and \(n\ge3q+2\),
\[
 \delta(n,q)=\frac{20nq^2-30q^3-n^3}{240}+O(n^2).
\]
One proof of the leading terms: for \(a_0\) the partition polynomial gives \(n^3/240\). For \(a_1\) the weight difference of the nonidentity cycle traces in the exterior-cube antisymmetrizer is uniformly \(O(1)\): for a transposition the singleton interval cancels except its two boundaries, and for a 3-cycle the count difference has size at most one. The ordinary triple tensor multiplicity at \(n+2t\) is \(n-t+1\) for \(t\ge0\) and \(n+2t+1\) for \(t<0\). Summing across \(t=-k,\dots,k\) and the parity-spaced \(k\)'s gives \(nq^2/12-q^3/24+O(n^2)\) for the exterior cube. For the two-matching term \(M_t=(q-t)/2+O(1)\) gives \(q^3/12+O(q^2)\). In particular for \(3q+2\le n\le13q/4\) the coefficient is at least \(43q^3/15360\), so the number forced is cubic uniformly for large \(q\). At \(n=3q+O(1)\) its leading term is \(q^3/80\). A cruder dimension count already forces many total relations in parts of this wide range. The new calculation pins their **sign isotype** and exact finite margins; broad overdimension by itself is not a novelty claim.

## 4. Literal-quarter safeguards

For \(q=\lfloor n/8\rfloor\), the exact formulas give a positive sign Euler surplus at \(n=8\) only. The fixture covers \(4\le n<400\); for \(n\ge400\) the following elementary estimates close all higher grades. Write \(P_0(t)\) by the two allowed parity choices of the 3- and 5-parts, leaving the lattice-point count for \(3b+2c+5d\le R\) (the 2-part is then determined). Unit cubes place this count between \(R^3/180\) and \((R+10)^3/180\) for \(R\ge0\). Hence for \(t\ge8\),
\[
 \frac{(t-8)^3}{720}\le P_0(t)\le\frac{(t+20)^3}{720}.
\]
It follows that \(a_0\ge((2n-18)^3-5(n+13)^3)/720\). The exterior cube tensor and boundary estimates above give \(a_1\le(n+6)(q+1)(q+2)/12\). For \(n\ge400\), compare the former using \(2n-18\ge1.95n,\ n+13\le1.04n\), with the latter using \(n+6\le1.02n,\ q+1,q+2\le0.13n\): \(a_0>a_1\). This excludes only a **forced** \(S_5\)-sign defect from that Euler test, not an actual rank defect.

Separately the true noncrossing bracket spaces at literal \(n=9,\ldots,16\) achieve the exact rank upper \(10R-15J_2\) (ranks \(280,320,360,400,440,480,520,1125\)). The prime-65521 rank is a lower bound in characteristic zero and equals the independently proved characteristic-zero upper by link injectivity. It therefore certifies **no** relations modulo matching in these eight grades, not merely failure of the sign diagnostic. This covers the entire remaining \(q=1\) literal strip and the \(q=2\) onset. The [earlier n=8 witness](PAPER-II-TEN-EDGE-NEUTRAL-RELATION-2026-12-14.md) and its full-family support statement are unchanged. No inference of absence at all larger literal-quarter grades follows.

## 5. Precedent and scope

[Howard–Millson–Snowden–Vakil, Proposition 2.6](https://math.stanford.edu/~vakil/files/hmsv030708.pdf#page=6) supplies the integral noncrossing basis, and [Theorem 1.2](https://arxiv.org/pdf/0909.3230#page=3) describes relations of the underlying invariant algebra. The \(S_5\)-sign chain complex here is a specific fixed-degree *simultaneous bracket-power* problem, not the unrestricted algebra presentation. [Geramita–Harbourne–Migliore](https://academicweb.nd.edu/~jmiglior/GHM3-stars.pdf#page=1) study symbolic powers of star configurations; an unrestricted fat-point computation on type-A directions does not automatically preserve each spinor's degree cap and the alternating chain. [Maszczyk, Theorem 1](https://arxiv.org/pdf/0811.3997#page=3) gives vanishing under distributivity, not the present lower bound on its failure. These are scope comparisons, not a claim of worldwide originality. The growing result is for ten selected cuts: it does **not** prove the classes survive adding the five spectator edges (the wider-cut regime does not have the previous full-family injection theorem). No energy, stress, continuum or gap implication. Next: test descent or a true rank criterion at larger literal quarter, or isolate the wider-cut sign theorem as a self-contained manuscript candidate.
