# All physical degrees vanish in the unrestricted affine root-power relaxation

December 9 UTC · Track B · theorem-level priority and a strict comparison. The six-carrier pair cuts dehomogenize to powers of ordinary braid root forms. It is tempting to infer their joint rank from the corresponding projective star configuration. The comparison is decisively false: **the ordinary relaxed quotient is already zero in every positive equal-carrier physical degree, before imposing a single triple cut**. The true capped projectors leave a positive cubic-size survivor space at quarter cutoff. The ordinary quotient result is a direct consequence of existing inverse-system and star-configuration theorems; only the comparison to the actual carrier constraints is advanced here, without a novelty claim.

## 1. Exact prior theorem and hypotheses

Work over \(\mathbb C\). For \(s\ge3\) let \(W=\{x\in\mathbb C^s:\sum_i x_i=0\}\) and let \(R=\operatorname{Sym}W\). Put
\[
 J_a=\langle(e_i-e_j)^a:1\le i<j\le s\rangle\subset R,\qquad a\ge1 .
\]
View the generators as linear powers, with \(R^\vee=\operatorname{Sym}W^*\) their differential dual. [Emsalem–Iarrobino, *Inverse system of a symbolic power I*, Theorem I](https://doi.org/10.1006/jabr.1995.1168), in the form stated in [Migliore–Miró-Roig–Nagel, Theorem 3.3, printed p. 495](https://msp.org/ant/2012/6-3/ant-v6-n3-p04-s.pdf#page=10), identifies the dual of \((R/J_a)_d\) with degree-\(d\) forms vanishing at \([e_i-e_j]\) to order \(m=\max(0,d-a+1)\). For a single generator, choose it as the first differential coordinate: being killed by its \(a\)-th derivative means no first-coordinate power larger than \(a-1\), hence at least \(d-a+1\) powers of transverse coordinates. Intersect these conditions for all the generators.

On \(\mathbb P(W)\), the \(s\) coordinate hyperplanes \(\ell_i=0\) meet properly. Exactly \(s-2\) of them leave points with only two possibly nonzero coordinates; their sum is zero, so the points are precisely \([e_i-e_j]\). Any \(s-1\) leave the empty projective intersection. This is the codimension \(c=s-2\) star in \(\mathbb P^{s-2}\), not the set of nodes of a Segre cubic. [Geramita–Harbourne–Migliore, Theorem 3.1 and Corollary 4.6, pp. 6 and 14 of arXiv:1203.5685v1](https://arxiv.org/pdf/1203.5685#page=14), give the monomial-image specialization and
\[
 \alpha(I^{(m)})=m+2\lceil m/(s-2)\rceil\quad(m\ge1),
\]
with \(\alpha(I^{(0)})=0\). Their Theorem 3.1 transfers the symbolic ideal from the monomial configuration of coordinate subspaces in \(\mathbb P^{s-1}\) to the target hyperplane. This is not a claim about unqualified intersections commuting with restriction.

## 2. Exact relaxed top degree and top dimension

For \(d\ge a\), a nonzero quotient requires and suffices that \(d\ge\alpha(I^{(d-a+1)})\), because multiplying a nonzero minimal form by any nonzero form supplies all higher degrees over this domain. Inserting the formula gives \(2\lceil(d-a+1)/(s-2)\rceil\le a-1\). For \(d<a\) the quotient is free in that degree. Therefore the last nonzero degree is
\[
 d_{\max}=a-1+(s-2)\lfloor(a-1)/2\rfloor =
 \begin{cases}s k,&a=2k+1,\\s k+1,&a=2k+2.\end{cases}
\]
The top dimensions are respectively \(1\) and \(s-1\). Here is an exact check beyond reading off the threshold. For the odd case the requisite order is \((s-2)k\). In the ambient coordinate monomial model a degree-\(sk\) monomial satisfying it must have the sum of its largest two exponents at most \(2k\). If the largest is \(k+\delta\), \(\delta\ge1\), then all others are at most \(k-\delta\) and the degree is too small. The only monomial is the product of all coordinate forms to the \(k\)-th power. Its restriction to the target hyperplane is nonzero. For the even case the order is again \((s-2)k\) but the largest two exponents may sum to \(2k+1\). If the largest is \(k+\delta\) with \(\delta\ge2\), the total is at most \(sk+3-s<sk+1\). The largest must therefore be \(k+1\) and all others \(k\). The \(s\) monomials give the common product to the \(k\)-th power times the \(s\) coordinate linear forms. Their restrictions span exactly \(s-1\), since their only linear dependence is the defining sum and the common product is nonzero. The \(k=0\) cases give constants and all linear forms directly. This conclusion is a corollary of the classical ideal results, not a claim of original power-ideal theory.

## 3. Nonimplication for the exact carrier problem

Use the frozen [six-carrier theorem](MANUSCRIPT.md) and ordinary graphical bracket invariants (compare [Howard–Millson–Snowden–Vakil, §1.2 and Eq. (1.2)](https://arxiv.org/pdf/0909.3230#page=3)). For fixed multidegree \((n,\ldots,n)\) the substitution \(x_i=1,\ y_i=z_i\) is **injective**: each dehomogenized monomial restores a unique \(x_i\) power under the original cap. On genuine invariants it yields translation-invariant forms in the differences \(z_i-z_j\) of total degree \(sn/2\) (the two spinor variables have equal total degree by the diagonal torus). The individual pair-soft range is a bracket power times the residual invariant space with reduced degrees at those two carriers. In particular it maps into \(J_a\) with \(a=n-\lfloor K/2\rfloor\). The exact coefficient spaces in that sum are capped **before** taking the rank.

If one replaces those coefficients by arbitrary polynomials in the affine differences, then for every positive integer \(n\) and \(0\le K<n\),
\[
 d_{\max}\le s(a-1)/2 \le s(n-1)/2 < sn/2.
\]
The unrestricted quotient kills **all** of the dehomogenized invariant space in its physical grade; intersecting it with the \(SL_2\) or symmetric subspace afterward cannot recover any class. The comparison already fails for pair-only deletion. At \(s=6,\ K/n\to1/4\), the frozen bound leaves at least \(871/1536\) asymptotically even **after** adding all ten complementary triple restrictions, hence the relaxed calculation loses at least that entire fraction of the genuine invariant space. This does not infer any survival fraction for other valences.

The failure is robust under nearby unequal labels in the admissible parity regime. If \(a_{ij}\) are the exact positive pair cut powers and \(A=\max a_{ij}\), then \(J_A\subseteq\langle(e_i-e_j)^{a_{ij}}\rangle\). The same degree collapse holds whenever \(\sum_i n_i>s(A-1)\): in particular for \(n_i=n+o(n)\), \(s=6\), and the quarter cutoff, where \(a_{ij}=\lceil (n_i+n_j-K)/2\rceil=7n/8+o(n)\) and the audited unequal-label survivor bound is still positive. This is distinct from the previous [Segre-node local-versus-graded obstruction](SEGRE-NODE-LOCAL-VS-GRADED-CUTS-2026-12-09.md): here the shortcut fails globally in an explicit single affine difference grading **without** any triple input.

## 4. Decision

- Known/direct: bracket dehomogenization, apolarity, symbolic stars and the top degree/dimension of this particular ordinary power ideal by immediate specialization.
- Exact exclusion: those known results cannot substitute for the fixed-multidegree mixed-cut quotient; the tempting route yields zero even at the pair-only stage. This is a theorem-level comparison, not a claim that the manuscript's quarter-cutoff bound or larger rank theorems are original.
- Remaining: retain caps in the actual graded quotient, check the near relatives of the many-cut bound rather than comparing only ordinary symbolic initial degree, and obtain separate internal referee and priority review. Frozen text and readiness B stay unchanged. No claim about physical Yang–Mills energies follows.

[Reproducible script](verify-affine-root-power-collapse.mjs): independent modular degree ranks at both sides of the top for six carriers (12 ranks, 14,770 matrix columns after reducing the coordinate-power subideal); 630 explicit fat-point monomial checks, 366 exact threshold checks and 40,400 physical degree-refusal checks. The characteristic-zero proof is independent of finite-field rank observations.
