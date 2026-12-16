# Paper II companion: split coherent singlets near the antipodal pair of triples

December 16 UTC. Exact fixed six-carrier SU(2) statement. This is a normalized Gauss-space result, not an estimate on a Wilson Hamiltonian or on the eleven-cut frame.

Write V_n = Sym^n(C^2), n ≥ 1. On the left triple take two spinors e_up and one normalized e_up + x e_down. On the right take the images under the same SU(2) half-turn R of two e_up and one normalized e_up + y e_down, where R sends e_up to e_down and e_down to −e_up. Let Z_n be the Haar projection of their six coherent powers. The first two carriers of each triple lie in spin n. Each side has exactly one copy of spin S_r=3n/2−r, 0≤r≤n. Write |r⟩ for the normalized matching singlet, with singlet phase \((-1)^{S_r-m}\) for |S_r,m⟩|S_r,−m⟩.

Set \(D=(1+|x|^2)^{n/2}(1+|y|^2)^{n/2}\). The exact coefficient is
\[
 \langle r|Z_n\rangle=\frac{1}{D\sqrt{3n-2r+1}}
 \sum_{k=r}^{n}\binom nk(xy)^k c_{r,k}^2,\qquad
 c_{r,k}^2=
 c_{r,r}^2\frac{(n-r)!\,k!\,(3n-r-k)!}
 {(n-k)!\,r!\,(k-r)!\,(3n-2r)!}.
\]
The factor \(c_{r,r}^2\) is the reciprocal of \(\sum_{j=0}^r u_j\), with \(u_0=1\) and \(u_{j+1}/u_j=(r-j)(n-r+j+1)/[(j+1)(2n-j)]\). In particular one tilted carrier alone still gives exactly the maximally coupled singlet. Two opposing tilts are the minimal change in this subfamily that actually populates more spin channels. In fact the polynomials in xy above have successive leading degrees 0 through n with nonzero coefficients. Their evaluation matrix at any m≤n+1 distinct products has rank m (basis change from monomials and Vandermonde), so the corresponding normalized Gram matrix is strictly positive.

## Haar-normalized crossover

Take \(x=X/\sqrt n,\ y=Y/\sqrt n\) with fixed complex X,Y and write \(z=XY\), \(a=2z/3\). In coordinates r padded by zero beyond n, the vectors \(D\sqrt{3n+1}\,Z_n\) converge in \(\ell^2\) to
\[
 e^{z/3}\,(a^r/r!)_{r\ge0}.
\]
Consequently
\[
 (3n+1)\|Z_n\|^2\to
 e^{-|X|^2-|Y|^2+2\operatorname{Re}(z)/3}\,I_0(2|a|),
 \qquad
 \Pr(\text{deficit}=r)\to
 \frac{|a|^{2r}}{(r!)^2 I_0(2|a|)}.
\]
Here \(I_0(2|a|)=\sum_{r\ge0}|a|^{2r}/(r!)^2\). After removing the irrelevant common phase and normalizing, the overlap of two such limits has numerator \(\sum_{r\ge0}(\bar a b)^r/(r!)^2\) and denominator \(\sqrt{I_0(2|a|)I_0(2|b|)}\). For any fixed finite list of distinct products its Gram matrix remains uniformly positive definite for all sufficiently large n: the first m limiting components already form an invertible Vandermonde matrix up to nonzero row/column factors. No uniform lower estimate for lists growing with n, or coalescing products, follows.

## Proof

The spin S_r highest vector has r total down steps. If j of them are on the spin-n pair, the coefficient ratios are determined by annihilation by J_plus; the adjacent coefficients have opposite signs with squared ratio u_(j+1)/u_j above. The weight with the pair still at the top is therefore \(1/\sum_j u_j\). To get from total down index r to k, apply J_minus exactly k−r times. For the component with no pair flip, the lowering must all fall on the last carrier, starting from the no-pair-flip component of the highest vector. The ratio of the standard lowering norms gives the displayed factorial expression. At fixed k, \(c_{r,k}^2\) is the probability of total spin S_r in the weight state with all k flips on the last carrier, and sums to 1 over 0≤r≤k.

The coherent expansions contribute \(\sqrt{\binom nk}\,x^k\) and \(\sqrt{\binom nl}\,y^l\) in the unrotated Dicke bases. The singlet enforces k=l. The half-turn contributes a second factor \((-1)^{S_r-m}\); it cancels, not doubles, the signed exponent in the singlet coefficient. This produces the exact complex polynomial rather than replacing its summands by their absolute values.

At each fixed r,j, \(u_j\to\binom rj 2^{-j}\), hence \(c_{r,r}^2\to(2/3)^r\). At fixed k,r the factorial ratio then gives \(\binom kr(2/3)^r (1/3)^{k-r}\). Insert \(\binom nk(z/n)^k\to z^k/k!\) and sum the exponential series. For each k the entire coordinate vector across r has \(\ell^1\) norm at most \(\sqrt3\,|z|^k/k!\), since the positive c-squares sum to 1 and the dimension ratio is at most 3. Thus the tail is uniform on compact z sets, and convergence holds even in \(\ell^1\), after finite k convergence. The norm, law and complex Gram formula follow. The estimates include z=0 exactly; opposite complex phases change the polynomial and cannot be discarded before normalization.

## Verification and scope

The companion script independently builds the total Casimir on the two-spin polynomial weight basis, projects by exact Lagrange spectral polynomials and compares the e0 diagonal with the raising/lowering formula, n≤32. 13,648 exact checks verify each entry and the sum, and 45 finite-to-limit numerical checks test both signs of real z.

[Livine–Speziale](https://arxiv.org/abs/0705.0674) supply the coherent intertwiner construction and [Freidel–Livine](https://arxiv.org/pdf/1005.2090) the broader U(N) coherent-state framework. The [standard Clebsch–Gordan sum](https://dlmf.nist.gov/34.2.E4) is another route to the fixed-spin coefficient. This is a scoped application and explicit singular scaling calculation using that established machinery. No priority is asserted. This resolves the rank-one objection to this subfamily, not control of the crossed-pair cuts for its nonmaximal channels or a large normalized Gram. The decisive next test is the actual crossed-pair projector matrix, including off-diagonal r,s interference, not an average of diagonal probabilities. No result on the physical trace moment, dense mass gap or frozen manuscript readiness.
