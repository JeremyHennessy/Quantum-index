# Two-loop relative Wilson transmission and a source-weighted network bound

December 11, 2026 UTC · Track A C/D1 · base a3c2a1aba572bc1c540a9aa6731cc96698a82740.

**Result.** Two distinct boundary loops joined by an actual finite compact SU(2) Wilson annulus transmit their marked covariance at the first annular character rate, times **both true end variances**, with a relative quantitative error. A network of such annuli, including genuine multiway seams, has a uniform connected correlation bound when the **sum of incident transmission rates** is small. Parallel annuli exhibit an actual surviving neutral correlation if only each individual rate is small. These statements concern the specified spatial Wilson complexes, not an unproved representation of the four-dimensional dynamics.

## 1. Keep distinct original loop elements

Take a connected oriented annular plaquette cellulation with two simple disjoint boundary cycles, independent probability Haar link integration in its interior, and positive Wilson face couplings κ_f≥1. The boundary holonomies are fixed as products of actual boundary links. Write x=χ_1(U_left), y=χ_1(U_right), so x,y∈[−2,2]. Normalizing each face by its exact trivial character coefficient, the conditional interior partition is
\[
 D(x,y)=\sum_{n\ge0}W(n)\chi_n(x)\chi_n(y),\qquad
 W(n)=\prod_f I_{n+1}(\kappa_f)/I_1(\kappa_f).
\]
The representation is the same throughout one annulus because every interior edge has exactly two faces. Schur integration leaves separate boundary traces and a dimension power F−E_int+V_int=0 by the annular Euler identity. The characters are real and inverse-invariant. This is the finite Wilson version of the classical cylinder character expansion, not a new sewing or heat-kernel formula; compare [Rusakov](https://inspirehep.net/literature/302474), [Gross–Matytsin, §2](https://arxiv.org/abs/hep-th/9410054), and [Lévy's gluing formulation](https://arxiv.org/abs/0804.2230). No fixed heat-kernel weight is substituted for Wilson.

Let L=Σ_f κ_f^−1, ε=e^(−cL), c=arsinh(3/2), and w=W(1). The [actual Bessel bounds](2026-12-11-wilson-surface-signed-neutral-response.md) give w≤ε and W(n)≤w ε^(n−1) for n≥1. The [polynomial derivative estimates](2026-12-11-wilson-shared-loop-relative.md) apply on **both** boundaries, including x or y=±2. Consequently, uniformly for L≥L_* (an absolute constant chosen large enough),
\[
 D=1+wxy+O_{C^{1,1}}(w\epsilon),\qquad
 \partial_x\partial_y\log D=w+O(w\epsilon),\qquad D\ge1/2.
\]
Here C^{1,1} bounds the function, each first partial derivative and the mixed derivative; no independent second partial is used. Uniform convergence follows from exponential tail in n times the two polynomial character derivative bounds. Positivity also follows directly from the original interior Haar integral.

## 2. Exact relative off-diagonal comparison on two loops

Attach independent endpoint-only spectator laws μ,η, any probability measures on the original boundary traces. A disk at each end may be absorbed into the corresponding measure as its **exact** positive conditional partition factor. At each end choose a bounded real boundary mark F(x),G(y), or the true conditional mean of a signed disk mark. Integrating out distinct source disk interiors is legitimate here: their conditional covariance vanishes given the two end loops. The coupled trace law is dν=D dμ dη/Z. For fixed x,x',y,y' write
\[
 \Delta_D=D(x,y)D(x',y')-D(x,y')D(x',y).
\]
By the independent-copy covariance identity and swapping y,y' once,
\[
 4Z^2\operatorname{Cov}_\nu(F,G)
 =\int(F(x)-F(x'))(G(y)-G(y'))\Delta_D\,d\mu^2d\eta^2.
\]
The log cross ratio is the rectangle integral of ∂_x∂_y log D, with signed lengths. Thus including opposite and arbitrarily short rectangles,
\[
 \Delta_D=(x-x')(y-y')\,[w+O(w\epsilon)].
\]
Indeed D(x,y')D(x',y)=1+O(w); exponentiating the log cross ratio adds O(w²) to its divided difference because |x−x'|,|y−y'|≤4. The relation holds trivially when a side is zero. Also Z=1+O(w). In particular for Lipschitz boundary marks and v_x=Var_μ x, v_y=Var_η y,
\[
 \left|\operatorname{Cov}_\nu(F,G)-w\,\operatorname{Cov}_\mu(F,x)\operatorname{Cov}_\eta(G,y)\right|
   \le Cw\epsilon\,\operatorname{Lip}(F)\operatorname{Lip}(G)\,v_xv_y.
\]
Indeed each factor ∫(F(x)−F(x'))(x−x') equals 2 Cov_μ(F,x) and is bounded by 2 Lip(F) v_x. This controls the error relative to the product of **actual** end variances, not by total variation at a scale that could overwhelm either variance. It also handles atoms and zero-variance ends exactly.

For two separately qualified disk means, K_i'=2w_i m_i(1)+O(w_i S_i ε_i) from the one-loop result, measured in their own coordinate, with the same normalization and genuine signed source coefficients. Substitution gives the leading 4 w w_i w_j m_i(1)m_j(1) v_x v_y with error C w w_i w_j S_i S_j(ε+ε_i+ε_j)v_xv_y. A compensated disk gains its inverse-coupling factor in S_i. For the literal loop traces themselves the covariance is w v_xv_y[1+O(ε)] with no relabeling of the source. For Haar ends it is exactly w by character orthogonality. For independent single-face spectator pins B_1,B_2 tending to infinity the end variance asymptotes 6/B_1² and 6/B_2² separately; the bound remains relative even as their product tends to zero.

## 3. Finite branching networks: a source-weighted walk bound

Let a finite graph have disjoint original loops at its nodes and one annular complex at each edge, with disjoint interiors and no other joint terms. Parallel edges are allowed; exclude self-edges or absorb them as single-loop factors. At each node include a completely arbitrary independent endpoint-only probability μ_v, possibly with genuine unmarked disk actions; the **actual joint law** after exact integration is proportional to ∏_v μ_v(dx_v)∏_e D_e(x_{e^-},x_{e^+}). This does not say its final boundary marginals are independent. At node a and b the marks may be actual signed disk means; include their partition factors in μ_a,μ_b. Conditional covariance between their interiors is zero given all loops. Other pages at sockets can have true representation branching. Require each L_e≥L_* and set
\[
 C_{vu}=8\sum_{e:v\leftrightarrow u} w_e,\qquad
 q=\max_v\sum_{u\ne v} C_{vu}<1 .
\]
The actual one-node conditional changes by total variation at most C_vu when only x_u changes. For one edge, interpolate between boundary values y and y′. The derivative of the conditional expectation of any 0≤h≤1 is its covariance with (y′−y)∂_y log D_e. Its magnitude is at most one quarter the oscillation of that score by Cauchy–Schwarz and the bounded-variable variance bound. The score oscillation across x∈[−2,2] is at most |y′−y|·4·2w_e≤32w_e. Sum this same result for all parallel edges. This derivation allows arbitrarily concentrated unary laws and does not condition away interacting neighbors.

For completeness the finite-site comparison needs no ambient mixing hypothesis. Condition two copies of the Gibbs law at two different values of x_b, start each copy in its respective conditional invariant law, and couple one-site heat-bath updates at a uniformly chosen shared non-b node (a maximal common-density coupling). With M such sites, the probability vector d of their disagreements satisfies the upper recursion
\[
 d_{\rm new}\le (1-1/M)d+\tfrac1M C_{\setminus b}d+\tfrac1M C_{\cdot b}.
\]
Indeed when updating v, change differing neighbors one at a time and use the exact conditional influence just proved. The marginal laws are unchanged by their respective updates. The contraction of the recursion bounds the conditional oscillation of E(F|x_b) by osc(F) times the a-th entry of (I−C_without b)^−1 C_containing b, which in turn is bounded by Σ_(k≥1)(C^k)_(ab). Finally use the one-variable variance bound for the covariance of E(F|x_b) with G. This is the classical single-site Dobrushin comparison mechanism, see [Rebeschini–van Handel, Corollary 2.6](https://arxiv.org/pdf/1308.4117#page=8); the application uses explicit original Wilson weights, not a new abstract comparison theorem. Therefore
\[
 |\operatorname{Cov}(F_a,G_b)|
 \le \tfrac14\operatorname{osc}(F_a)\operatorname{osc}(G_b)
             \sum_{k\ge1}(C^k)_{ab}
 \le \tfrac14\operatorname{osc}(F_a)\operatorname{osc}(G_b)
             \frac{q^{d_{\rm graph}(a,b)}}{1-q}\quad(a\ne b).
\]
For different connected components the covariance is zero. For genuine signed disk marks the source oscillations are ≤C w_aS_a and C w_bS_b from the actual page quotient bounds, giving their own transmission and compensation factors. The two-loop relative variance improvement is not claimed for an arbitrary whole network. This proves decay in the specified **network graph distance**, not a presumed physical metric on arbitrary Wilson decompositions.

## 4. Accumulation control and limit of the result

There is a genuine compact counterexample to using a maximum instead of the sum along possible parallel routes. Connect two disjoint boundary loops by M identical disjoint annular interiors, with L→∞, w→0 and M w→γ>0; for example choose an increasing number of faces at fixed κ≥1 and M=floor(γ/w). Since log D=wxy+O(wε) uniformly, D^M→e^(γxy) uniformly with its normalizing integrals. With Haar endpoint measures the two exact loop traces have zero means by simultaneous sign reversal, and their limiting covariance is strictly positive: E[xy sinh(γxy)]>0 in the symmetric product Haar law, divided by the positive partition. Each individual channel became negligible. This is a many-page complex with growing seam degree, not a bounded-degree cubic-lattice counterexample. In contrast two annuli sewn in series through a Haar middle loop multiply their character rates exactly by orthogonality. Both controls retain the same physical spatial loop variable.

An actual isotropic four-dimensional Wilson slab has overlapping interacting chambers and retained multi-loop action terms not known to factor into independent unaries plus paid annular kernels. No general offset to those terms follows from the product-measure comparison. The compact Abelian surface also has the first-harmonic sewing mechanism, so these controlled results are not a diagnostic of non-Abelian mass generation. To use the approach beyond this example, prove an actual bound on summed neutral influences for an admissible ambient multi-loop decomposition, with the complete physically normalized stress and original period. The stress inverse-5/2 moment, null exclusion, dense common threshold and full existence remain open.

[Reproducible verification](verify-wilson-annular-network.mjs) checks the rectangle determinant, exact Haar series/parallel controls and a branched network covariance against the walk bound. Numerical controls used 144 signed rectangle comparisons and 20 exact-in-model Haar sewing checks. In the 6,482,676-parallel-annulus fixture each channel has weight about 5.40×10⁻⁸, yet the full covariance is about 0.35692537 (limit 0.35692540). The proof, not that numerical fixture, establishes the limit. These are internal checks, not a separate referee or a priority claim.
