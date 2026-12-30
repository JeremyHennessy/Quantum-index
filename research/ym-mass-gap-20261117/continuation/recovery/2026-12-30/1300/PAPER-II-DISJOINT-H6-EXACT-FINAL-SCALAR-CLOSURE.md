# Paper II: disjoint thirteen-cut h6 final scalar eliminated; h6/h7 global compatibility closes
2026-12-30 13:00 UTC. Independent Track B proof and root analytic review/replay. Completes another full residue in actual disjoint thirteen-cut global compatible pairs, under exact local and global reductions previously established. Does not assert adjacent13 nor full all-residue theorem.

## 1. Swapped forbidden-band triangular inversion and general D² bound
Retain exact definitions and raw formula from [11:45](../1145/PAPER-II-DISJOINT-FORBIDDEN-ROW-ANCHOR-AND-DIVISOR.md), [12:45](../1245/PAPER-II-DISJOINT-THIRD-BAND-ITERATIVE-H7-GLOBAL-CLOSURE.md). n=8q+h,r=q+1,E=n−3r,L=n−5r,j≤q, Λ=2q+1−t+j,m'=n−j. Admitted t≥max(0,6−h), low t<ceil((q+7−h)/2), so Λ≤L and Λ≥2j. High t already ruled out. After third-band feedback source top F=Λ−k treated in ascending order. If D0=2q+h−7−j≥j, entire raw source zero. Otherwise D=j−D0=2j−2q−h+7>0 bounded by7, all F<f=j−D+1 killed. Here prior improved A upper Amax=L−2j+f−1=j+r+1−2D (when A_high caps, low t has A_high≥r+j so this value fits). d=n−j−6r=f. 

Reflecting compatibility implies B>E−d zero for all output rows, so swap X,Y in 11:45 exact mixed formula (determinant sign absorbed); swapped A'=B∈[j+3r+1,E], d distinct nodes. For every v from r through Λ−f+r choose actual row C=v−r and B'=b_v−r (b_v=m'+Λ−B−v). Valid C≤Λ≤L; b_v≥m'−E−r=2r−j≥r+1, b_v≤n−2r since Λ+2r−j−B≤r at lower B. All feasible v≥r because C≥0,p2≤r, and v≤Λ−f+r by known discarded F<f. Include empty k columns without issue. Row matrix binom(r,r+v_i−v_j) upper triangular with diag1. Thus all swapped inner H_v vanish for every high B. Descend F, v=k+r; previous higher k terms known, current unknown polynomial of dimension H(F)=j+1−|F−j| after factoring nonzero common falling factors, evaluated at d distinct x'=B+r (both x',n−x'>j). Thus at most max(0,H−d)=max(0,D−|F−j|) free dimensions at that step, regardless consistency relations. Sum≤D². **Admitted remaining disjoint raw obstruction O(q)** across O(q) t, bounded top j, all residues, vs prior O(q²); small excluded t<6−h not improved and overall O(q²) still includes these slices. 

## 2. Exact single-scalar elimination in h6,j=q
Now h=6,j=q, q≥11, D=1,f=d=q,r=q+1,L=3q+1,E=5q+3,n=8q+6. All F<q gone, low A rows A through 2q and swapped B∈[4q+4,5q+3]. Let F=q+l, k=K−l, K=Λ−q, l=0..q. Actual signed source polynomial
 P_l(x)=Σ_i (-1)^i γ_{i,k}(x)↓i(n−x)↓(q−i)=(x)↓l Q_l(x)
 where i∈[l,q], deg Q_l≤q−l. The basis after factoring independent by falling-polynomial interpolation from 11:45. At v=k+r, x=A+r, previously verified triangular H_v formula gives
 Σ_{p≤l} binom(r,l−p)(x−l+p)↓p Q_p(x−l+p)=0
 for A≥q+l+1 through 2q, i.e. x∈[L0+l,M], L0=2q+2,M=3q+1. For l=0 roots entire [L0,M] (q nodes); inductively for p<l, x−l+p∈[L0+p,M], so previous terms zero. Common (x)↓l nonzero. Therefore EXACT
 Q_l(x)=c_l prod_{v=L0+l}^M (x−v)
 including l=q empty product. This is an analytic shape theorem for the entire actual raw residual, not a generic free rank assumption.

In swapped X,Y source at F=q+p, reindex i'=q+p−i. Its polynomial is P'_p(x')=(-1)^(q+p)(x')↓p Q_p(n−x'+p), by exchanging the two original falling products after extracting the p factor. At v=k+r the swapped H_v equation for x'=B+r∈[5q+5,6q+4] becomes, after y=n−x'+l,
 Σ_{p≤l} (-1)^p binom(r,l−p)(n−y+1)↑p Q_p(y)=0,
 y∈[L0+l,M+l]. For y=M+s, s=1..l, substitute product shape and clear (s−1)!:
 Σ_{p≤l}(-1)^p binom(r,l−p)(5q+6−s)↑p c_p (q+s−p−1)!=0.
Use ONLY l=1,s=1 and l=2,s=1,2 (admitted K≥q, q≥11 enough): first gives c1=(q/5)c0. Second gives c2=(q+2)q(q−1)/(10(5q+6)) c0. Third after dividing q! and substituting:
 **−4r(6q+5)/(5(5q+6)) c0=0.**
Nonzero every q≥11, hence c0=0. Since earlier F<q killed, and all F>q have H(F)≤q=d, swapped high-B triangular descending interpolation forces all remaining γ=0. Alternatively all c_l recursively zero. Exact factorial and sign conventions above; no extrapolation from samples, no assertion reflection coefficient ±1 from finite data.

## 3. Actual global consequence and checks
For h6 all admitted t≥0 (no small-t exceptions). Prior feedback closes every j≤q−1; high t all closed. Therefore whole reduced actual disjoint compatible raw source vanishes for h6 all q≥11. Transport from u=e0,Z=e1 to dense independent u,Z by SL2 and homogeneity as before. With established h6 exact [actual weighted local lift](../0330/PAPER-II-DISJOINT-H6-H7-ACTUAL-WEIGHTED-TRIPLE-IDEAL-LIFT.md) and [global H¹ compatible pair reduction](../0345/PAPER-II-DISJOINT-H6-H7-GLOBAL-COHOMOLOGY-HIGH-ANCHOR-CONFINEMENT.md), actual disjoint global H¹ compatible-pair obstruction closed for h6 as well as h7. Preserve exact local hypotheses; adjacent case, h0..5 global small t and bounded residual polynomials, final full rank theorem and originality remain open. General admitted D² bound suggests attack finitely wide residual polynomials using the same endpoint identities, not larger finite rank sweeps.

Root independent 8,012,466 exact assertions, 1,032,216 endpoint range cases and 246 exact h6 scalar nonzero identities q11..256 (cross-multiplied); worker separately 490 exact BigInt q11..500 coefficient checks. Analytic derivation, fixtures check algebra not substitute proof. Internal only; frozen manuscripts unchanged, readiness B.
