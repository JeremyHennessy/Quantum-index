# Paper II — actual coupled complementary quotient: full normalized matrix and finite exact rank
2026-12-30 05:45 UTC. Internal Track B derivation with independent root reconstruction, sign and transfer-factor correction, exact prime verification. This addresses the complementary sector, not another near-root strip count. Scope: fixed h=6, q=2,3,4,5 on the locally automatic projected input subset; no extrapolation and no full all-grade thirteen-cut or global cohomological conclusion.

Use 05:15 actual mixed-anchor binary reduction and 05:30 notation n=8q+h, m=n−q, r=q+1, E=n−3r, N=n+r, N'=n+3r. For central input weight 2j, admissible leaf J, source f(U,V) homogeneous degree J, literal quotient by U^M,V^M,(U−V)^M with M=m−(N−J)/2. Local automatic band J≤6q+5−(m mod2), J<N. Target leaf J'<N' cap M'=m−(N'−J')/2. This is the full lower-leaf projected detector on the admitted source subspace; it includes the sector complementary to near-root powers, not only that subspace. Use parity bands j even/odd; transfer t even, L=6r−2t=2s, central deficit a=j+s−k even in [0,2min(j,s)], leaf deficit b=(J+L−J')/2 in [0,min(J,L)].

## Exact coefficients and essential normalization audit
For the common highest-symbol chart a=(1,0), b=(1,1), d=(1,x), B(z)=[a,z]^r[b,z]^r[d,z]^r, coefficient C_i(x) of z0^i z1^(3r−i) is (−1)^i Σ_j binom(r,i−j)binom(r,j)x^j. Raw A_t=Σ_i (−1)^i (3r−i)!(3r−t+i)! C_i C_(t−i), with t even. Normalize by Q^d where Q=x(x−1), d=t−2r: for negative d multiply Q^(-d); homogenize by padding to degree L. Denote result Ptilde_L. **The actual extracted Δ^t B(X)B(Z) contains an additional scalar t!/(s!)²**, because choosing i derivative slots gives binom(t,i)i!(t−i)! and the two remaining exponents are s. This factor was not needed for the older isolated-anchor rank (one transfer per selected channel), but must be inserted in the full mixed sum. Root independently derived and verified it directly at multiple x before corrected replay. The alternating leaf change of coordinates for [U,V]=−Q also produces (−1)^b; it is a separable row/column sign since t even, but retained exactly in code.

Central scalar (use falling / rising factorials, zero when invalid):
 S=Σ_i (−1)^i binom(s,i)binom(s,a−i)(k+i)!(k+a−i)!.
 C=[(n−j)_fall(t+E−k) (n+j+1)_fall(t+E−k) (−1)^s (2s−a)! S] /
 [(k!)² binom(2s,a) (E−k)! (2k+2)_rise(E−k) (2j)_fall a a! t! (L+2)_rise t].
Multiply C by t!/(s!)², as just established. This expression results from extracting Δ^{t+E−k} on [XZ]^(n−j) X0^jZ0^j, applying polarized a-descendant and evaluating X=Z=e0; extraction denominators restore harmonic components. Root independently compared the raw numerator to direct expansion of both determinant powers, derivative counts and full monomial evaluation in 411 integer cases, not merely repeating the symmetric S formula.

Spectator scalar: source [WY]^α W0^β Y0^γ on highest f=z0^J, with α=(2j+E−J)/2, β=(2j+J−E)/2, γ=(E+J−2j)/2. Test symbol z0^(L−b)z1^b. For source determinant index i=0..α and W-transvectant derivative index l=0..a, outgoing W1 exponent w=i+b−a and Y1 exponent y=α−i. Set α'=(2k+E−J')/2. Coefficient sum over valid w,y,l:
 (-1)^(i+l+w) binom(α,i)binom(a,l)
 (2j−i)_fall(a−l) (i)_fall l (L−b)_fall l (b)_fall(a−l)
 binom(α',w) (2k−w)_fall y w! (E−y)_fall w y!.
Divide by α'!(J'+2)_rise α' (J)_fall b b!. This gives exact ordinary binary b-th transvectant coefficient after selecting total J' in coupling to the spectator Y.

Thus for each source (j,J) and target (k,J') sum C_corrected × spectator × (−1)^b times ordinary (f,Ptilde_L)_b. Literal quotient convention: in coefficient vectors U^(D−i)V^i, generate U^M,V^M,(U−V)^M times every monomial degree D−M. Row echelon pivots eliminate those positions, nonpivot elementary coefficient vectors form representatives. All applicable even t, a, and b and full allowed lower-leaf J' included; quotient reduction on every output followed by exact Gaussian elimination mod prime. Do not infer determinant rank from a graph of nonzero individual coefficients.

## Finite rank results (actual normalized map within stated band)
At h=6, independent internal preliminary mod1013 implementation detected full rank for every selected matrix. Root reconstructed the coefficient algorithm from formulas independently, inserted the missing transfer-dependent t!/(s!)² factor before promotion, and restored the determinant sign. Corrected exact modular replay at prime1009 gives:
 q2: isolated j0 186 rows/14 cols/rank14; even [0,2] 214/75/75; odd [1] 202/39/39.
 q3: isolated 449/19/19; even [0,2] 515/105/105; odd [1,3] 539/153/153.
 q4: isolated 883/24/24; even [0,2,4] 1091/301/301; odd [1,3] 1049/219/219.
 q5: isolated 1531/29/29; even [0,2,4] 1865/371/371; odd [1,3,5] 1928/494/494.
A nonzero full-column minor mod a prime not dividing the denominators certifies rational full-column rank for these matrices. Exact direct central coefficient checks and 360 independent raw-symbol Δ^t extraction identities validate the transfer-dependent normalization; explicit spectator derivation above. Still not a brute-force full original six-spinor raw relation computation, and only these fixed grades and locally automatic source input band were tested. The code itself is a candidate for a structural exact rank mechanism, not a proof for arbitrary q. No all-grade claim, no full relation complex/H1 claim, no manuscript novelty determination; preserve already closed near-root theorem and frozen manuscripts. Next attempt to obtain a structural rank argument from the normalized coupled operator or precise growing-grade obstruction rather than enumerate more grades indefinitely.

Root also replayed the corrected, fully normalized matrices at prime1013, independently reproducing all twelve ranks with identical row and column dimensions. Both logs accompany the scripts. This corroborates finite rank, not uniform rational determinant lower bounds as q grows.
