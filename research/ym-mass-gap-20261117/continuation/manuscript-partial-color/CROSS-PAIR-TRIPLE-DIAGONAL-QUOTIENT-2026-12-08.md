# A cross cut survives the joint 23/45 high-band quotient

December 8, 2026 UTC · Track B additive · characteristic zero. This is the first single cross cut for the complete shifted family of the [eleven-cut quotient](ELEVEN-CUT-TWO-DIAGONAL-QUOTIENT-2026-12-08.md). It pays one genuine joint intersection:
\[
F\cap\big(\ker\Pi_{23}^{\mathrm{hi}}+\mathcal P_{45}+\mathcal P_{02}\big)=\{0\}.
\]
Here \(F\) is the entire shifted two-tail image (all allowed shifts and residual layers), and \(\mathcal P_{ij}\) is the actual soft pair range, not a formal span of visible graphs. As a corollary this separates the complete F from seven actual ranges simultaneously: 02, 45, 23, and the four triples inside I. Indeed 23 and those triples lie in the high projection's kernel (the triples fuse with the remaining n-carrier only up to n+K, below the retained band). It does not add 02 to all eleven earlier cuts. In particular \(F\subset\mathcal P_{02}+\mathcal P_{12}\), so eliminating both cross cuts without any paid overlap is impossible.

## Local chart at a triple collision and a disjoint double collision

Use the earlier notation \(q\in10\mathbb Z_{>0}\), \(m=20q\), \(h=q/10\), \(n=32m\), \(p=28m\), \(R_0=2m+q+2h\), \(L_0=19m+q-h\). Pair 23's high projection has kernel \([23]^{R_0+1}\), and each soft pair range requires its bracket to the power \(p\), by the actual Clebsch–Gordan filtration. These are divisibility conditions on the full invariant polynomial.

In the projective chart \(t_1=\infty,\ t_2=0,\ t_5=1\), take \(t_0=z,\ t_3=\xi,\ V=[45][13]/([34][15])\). Then \(t_4=(1+\xi V)/(1+V)\), the bracket \([45]\) is \(V\) times a local unit, and \([02],[23]\) have orders \(z,\xi\). The three coordinates are independent and valid together at zero. Fixing these three distinct projective points represents the generic orbit; the ratios X,Y,V are related by the rational inverse z=1/(1−Y), ξ=z(1−X), together with the displayed expression for t₄. This chart detects a full invariant, not just a special restriction. The exact full ratios are
\[
X=(z-\xi)/z,\qquad Y=(z-1)/z,\qquad
A=\frac{(1-\xi)V}{(1+V)(1+\xi V)},\qquad B=\frac{\xi V}{1+\xi V}.
\]
For a slot \((\delta,t,j,i,v)\), the two tail exponents being \(i,v\), strip off \(V^{L_0}\) and multiply by a local unit independent of the slot. The actual graph becomes
\[
C_{\delta,t,j}(\xi,V)\ z^{p+q-i-v}(z-\xi)^i(z-1)^v,
\quad
C_{\delta,t,j}=V^{m-\delta+t+j}(1+V)^{h-t}
(1+\xi V)^{2h-t-j}(1-\xi)^t\xi^j.
\]
This follows by dividing the whole graph by its fixed graph at \(\delta=t=j=i=v=0\), retaining the latter's \(z^{p+q}\); its \(45\) exponent is \(L_0+m\), and every other factor is a unit at the chart origin. Clearing the fixed denominators \( (1+V)^h(1+\xi V)^{2h} \) adds only units. In particular \(\deg_\xi C\le2h\), \(\deg_V C\le2m+3h\).

## The quotient forces the upper tail to vanish

If the full vector is in the displayed sum, its local representative belongs to the monomial ideal \((\xi^{R_0+1},V^p,z^p)\). Thus the stripped polynomial lies in \(I=(\xi^{R_0+1},V^{p-L_0},z^p)\), by the colon identity for a coordinate monomial ideal. This does **not** assume that each summand is individually divisible by \(V^{L_0}\).

The lower tail \(i+v\le q\) already vanishes modulo \(z^p\). In the upper tail, \(i\ge16m,\ v\ge7m-q\), from \(a_\delta=17m+q-\delta,\ c_\delta=8m+\delta\) and the reflected triangle. Factor out \((z-1)^{7m-q}\), a local unit, and \((z-\xi)^{16m}\). Write \(i'=i-16m,\ v'=v-(7m-q),\ B_0=5m+2q\). Every remaining term is
\[
C_{\delta,t,j}\ z^{B_0-i'-v'}(z-\xi)^{i'}(z-1)^{v'} .
\]
The exponent of \(z\) is nonnegative because \(i+v\le a_\delta+c_\delta=25m+q\). The polynomial \(Q\) formed by these terms has \(\deg_z Q\le B_0,\ \deg_\xi Q\le R_0,\ \deg_V Q\le2m+3h<p-L_0\). In the coefficient ring \(\mathbb C[\xi,V]/(\xi^{R_0+1},V^{p-L_0})\), multiplication by the monic \((z-\xi)^{16m}\) is injective; the product has \(z\)-degree at most \(21m+2q<p\), so truncation at \(z^p\) removes nothing. Polynomial congruences give the same result as formal series, since the quotient by the three powers is finite-dimensional. Thus \(Q=0\) already as a polynomial in the three original variables. The entire upper tail is zero, as a rational identity, not just its leading local coefficient.

## The original jet constraint also kills the lower tail

Return to the algebraically independent full \(X,Y,W=V^{-1}\) variables, and let \(U=1-X,\ Z=1-Y\). Over the field \(\mathbb C(W)\), \(A=(Z-U)W/((1+W)(U+ZW))\), \(B=U/(U+ZW)\). For every slot \((\delta,t,j)\), its two-tail coefficient polynomial vanishes to order at least \(q+h+1\) at \(U=Z=0\). Multiply the whole expression by \((U+ZW)^{2h}\). Each multiplier of such a coefficient is now homogeneous of degree \(2h\) in \(U,Z\), because \(t+j\le2h\). The sum vanishes to order at least \(q+h+1+2h\). The upper contribution has already vanished identically. The lower contribution is a polynomial of total degree at most \(q+2h\), because each lower support triangle has \(i+v\le q\) and \(X^iY^v=(1-U)^i(1-Z)^v\). Therefore the lower contribution is identically zero as well. This works for the whole image even when its slot presentation is nonunique.

## Scope, falsification and reproducibility

The [fixture](verify-cross-pair-triple-diagonal-quotient.mjs) checks 100 exact scaling margins, 6,000 corner bounds, 2,015 chart identities, and 2,160 truncated monic products; 1,920 negative fixtures show that reaching the wrong \(z\)-degree can destroy injectivity. The characteristic-zero proof pays three joint summands on actual invariants, not independence of all 25 cuts. Two exact negative controls delimit the claim. Every input graph comes from 02 or 12, so the same proof cannot remove both. If the original two-tail vanishing condition is removed, a single unshifted lower slot with coefficient 1 is itself a nonzero multiple of [02]^(p+q); the conclusion then fails even before adding a second range. The next worthwhile question is whether this cross-cut quotient can be combined with a nontrivial subset of the internally supported cuts, or used to compute an actual necessary mixed intersection. None of this counts physical transfer energies. Classical bracket and jet algebra remains attributed; internal separate referee review and originality remain open, manuscript readiness B is unchanged, and the frozen manuscript is not edited.
