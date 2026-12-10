# Spectator parity fills the hard-cube exception up to one corner

December 10, 2026 UTC · Track B · equal labels, characteristic zero · exact base f0a9e5c5569069db20beb502521b1e8b1e251697. Additive companion; frozen manuscript unchanged.

**Result.** In the common physical hard cube of the [twenty-cut certificate](TWO-ALL-SPLIT-HARD-CUBE-FILLING-2026-12-10.md), add the other two actual all-split soft cuts. For odd \(n\) and even \(K=2q\), they allow a simultaneous projected certificate filling all formerly missing rows when \(q\) is odd, and all but at most one direction when \(q\) is even. They add \(q+{\bf1}_{q\ {\rm odd}}\) directions to the **previous certificate** in this parity; the increment is not claimed against the unknown full old unprojected span. For nonexceptional \(n,K\) the original two cuts already fill the cube. The asymptotic survivor ceilings do not change.

## 1. Isolate the last spectator layer using real cut spaces

Use the exact same scope and definitions as the prior report: \(n\ge29\), \(K\ge0\), and either \(K\le\lfloor9n/29\rfloor\) or \(n-3K\ge4\); pair spins are \(n-r_0,n-r_1,n-r_2\) with all three deficits in \([0,q]\). Write \(R_i\) for exchange of the two legs of matched pair \(i\). In the multiplicity-free pair decomposition \(R_i\) has eigenvalue \((-1)^{r_i}\) (the bracket factor carries that sign and the top Cartan component is symmetric). The four actual unoriented all-split cuts are \(A\mid B\), \(R_0(A\mid B)\), \(R_2(A\mid B)\), and \(R_0R_2(A\mid B)\). They are distinct; \(R_0R_2\) gives the same unoriented partition as flipping the remaining pair.

The only old shortfall is odd \(n\), even \(K=2q\) (hence effective highest weight \(k=2q-1\)). Fix \(q\ge1\). For \(p=0,\ldots,q-1\), set \(r=q-1-p\), \(c=q-1\), and use the prior **actual** soft source
\[
 P_{p,r}=d_0^p d_1^r d_2^c\, X_{01}^a X_{02}^b X_{12}^{b'}G_1 ,
\quad
 (a,b,b')=\tfrac12(n-p-r+c-1,\ n-p-c+r-1,\ n-r-c+p-1).
\]
All exponents are nonnegative integers, \(b,b'>0\), \(a=(n-1)/2\), and the A degree needing a low representation is exactly \(p+r+c+1=k\). The invariant \(G_1\) is the four-term one-cross repair of the prior report, not an artificial low-label projection. Its product powers therefore belong to the actual soft cut. Now
\[
 \widetilde P_{p,r}=(1-(-1)^cR_2)P_{p,r}
\]
is in the sum of the first and third all-split ranges. The other two ranges supply \(R_0\widetilde P_{p,r}\), since the swaps commute. The original polynomial is divisible by \(d_2^c\); exchange parity **kills the entire physical \(r_2=c\) component**, not just one coefficient. After the hard projection, the only possible third deficit is now \(q\). Lower spectator layers and previously booked lead directions are not counted again. The case \(q=0\) has no such generator and leaves the single corner uncharged.

## 2. Exact first spectator derivative and one common coordinate ring

Work in the exact Cartan chart \(A_i=(1,s_i+v_i)\), \(B_i=(1,s_i-v_i)\) for \(i=0,1\), \(s_1-s_0=1\), and open the third pair at infinity as \(A_2=(t,1), B_2=(-t,1)\). Write \(x=d_0=-2v_0\), \(y=d_1=-2v_1\), \(d_2=2t\). Here \(X=X_{01}=1-(x-y)^2/4\), and \(X_{02}=1+xd_2/2+O(d_2^2)\), \(X_{12}=1+yd_2/2+O(d_2^2)\). The four-term \(G_1\) has constant coefficient 4 and zero linear spectator coefficient: the four \(t\)-derivatives are the negative and positive differences of \(1,(v_1-v_0)^2,(v_1+v_0)^2\) in pairs, so sum to zero. Expanding the genuine bracket products or applying the exchange filter therefore gives, up to a common nonzero scalar in the exact layer \(q\),
\[
        (b x+b' y)x^p y^r X^a .                                      \tag{1}
\]
Neither the exponent shift in the other two \(X\)'s nor the parity repair was replaced by a formal second cut. The filter extracts the coefficient only from an actual vector in the declared pair of soft spaces.

Make the simultaneous formal change \(U=x/\sqrt X, V=y/\sqrt X\) in the entire truncated two-variable ring. Since \(X(0,0)=1\), this is an invertible near-identity substitution respecting the ideal \((x^{q+1},y^{q+1})\), with inverse \(x=U/\sqrt{1+(U-V)^2/4}\), \(y=V/\sqrt{1+(U-V)^2/4}\). Multiplying by a common unit per total parity preserves rank and neither mixes nor counts an out-of-cube deficit. The evaluation map is taken **after the exact \(r_2=q\) Cartan identification**; any discarded first/second higher deficit is divisible by \(x^{q+1}\) or \(y^{q+1}\) and killed in this ring. Thus raw jet independence is a sufficient certificate for independence of the hard-projected physical vectors. No inverse identification for arbitrary jet polynomials is presumed.

Put \(\xi=UV\) and decompose the ring by signed difference \(d\). In the affected parity (\(d\equiv q\bmod2\)), divide out the common unit \(X^{(n+q-1)/2}\). For the earlier two cut witnesses the exact polynomials in each chain, after its root monomial, are
\[
   \xi^j,\quad \xi^j(1-\xi)^{a_0-j},\qquad
   0\le j\le s,\quad
   T=q-|d|,\quad s=(T-2)/2,\quad a_0=(n+q-1-|d|)/2.
\]
These are the original pencils, now in independent signed-difference spaces in a **single** common truncated ring. At \(s=-1\) the old set is empty. Otherwise the earlier Taylor argument gives \(T\) independent rows through degree \(T-1\), so this chain has one-dimensional quotient. The unaffected parity is already full.

The new monomial in either shifted chain is exactly at degree \(s+1=T/2\), because its total degree is \(q\). Its class is nonzero. If a combination of it and the old families vanished through degree \(T\), differentiate \(s+2\) times. The truncated residual from the second family is \((1-\xi)^{a_0-2s-2}\) times a polynomial of degree at most \(s\), vanishing to order at least \(s+1\). The exponent is nonnegative since \(a_0>2q\). This forces that derivative to vanish identically. The second-family polynomial then has degree at most \(s+1\) but was divisible by \((1-\xi)^{a_0-s}\), forcing it to vanish; the first family plus the new monomial must also vanish. When \(s=-1\), the new degree-zero monomial is visibly nonzero. This proves the needed nonvanishing in the real projected quotient, not just a count of promising starts.

## 3. The path of missing chains and the odd-q split

After the common normalization, (1) is simply \(b U^{p+1}V^r+b' U^pV^{r+1}\). The terms land on two adjacent missing chains \(2p-q+2\) and \(2p-q\). Each coefficient in the corresponding one-dimensional quotient is nonzero by the preceding proof. As \(p\) increases, these \(q\) columns are the edges of the path on \(-q,-q+2,\ldots,q\). A linear dependence is impossible by inspecting a path endpoint and removing the first edge, then continuing. This gives \(q\) simultaneous new directions on the exact top layer.

In these coordinates the action of \(R_0\) on a chain with first root exponent \(d_+\) is triangular:
\[
 F(\xi)\longmapsto (-1)^{d_+}(1-\xi)^{a_0} F(-\xi/(1-\xi)).
\]
It preserves the prior double family, exchanges the signs of the correct physical factors, and acts by \((-1)^{d_++T}\) on the one-dimensional quotient. Indeed \(\xi^T\) projects nontrivially since the old families have injective first \(T\) jets; its transformation has that exact sign. When \(q\) is odd, the final sign is positive on negative chains and negative on positive chains. The derivative column joining \(-1\) to \(+1\) consequently splits into its two nonzero entries by using its actual reflected companion and the original. These split vectors and the edges span all \(q+1\) path vertices, by peeling from the middle. When \(q\) is even both signs are positive, so this last split supplies nothing. This proof leaves at most one direction open there; it is not proof that the exact four-cut projected rank is deficient.

Add this exact-layer certificate to the existing lower spectator layers and then to the same eighteen selected independent witnesses which vanish in the common hard projection. The resulting twenty-two-cut lower certificate replaces the old cube contribution. In odd \(n\), even \(K=2q\) it is
\[
       \operatorname{rank}(Q_{\rm cube}(\text{four actual all-split ranges}))
              \ \ge\ (q+1)^3-{\bf1}_{q\ {\rm even}} .
\]
At \((n,K)=(29,6)\) the cube increases from 60 to 64 certified directions; at \((31,8)\) from 120 to 124 of 125. The \(O(q)\) improvement is finite and leaves the previous equal-label survivor limsup ceilings \(1141/1536\) at a quarter and \(127/216\) at one third unchanged. No assertion about unequal spins, unprojected ranks, transfer energies or mass generation follows.

**Checks and limits.** [Independent raw bracket fixture](verify-all-split-spectator-parity-2026-12-10.mjs) expands the original one-cross matching and label swaps in two prime fields, checks 29,848 exact cancellations of the lower spectator layer, and eliminates 1,768 untransformed columns across 26 cases. This corroborates the characteristic-zero argument but is not separate referee acceptance. The [classical bracket invariant theory](https://arxiv.org/abs/math/0505096) is established; the particular equal-label quotient and parity filter, not that classical machinery, are the manuscript result under internal investigation. Priority remains open, manuscript readiness stays B, and frozen bytes are unchanged. For even \(q\), a further pair-0 reflection acts trivially on the entire remaining path quotient, so it cannot close the last direction by this split. To improve asymptotic ceilings, use a new common projection outside the hard cube.
