# Full ordinary-cut Wilson Gibbs compression: original-period normalization, not transition control

December 3, 2026 • Track A/C. Use the [qualified complex ordinary-cut estimate](2026-12-03-native-collective-electric-moment-ordinary-cuts.md) on the positive actual spatial Gauss-invariant Wilson transfer A (vacuum-relative normalization of the original operator). On a finite periodic box take its original even period N=2L, Z=Tr A^N>0. No independent links, uniform vacuum overlap, or bound on the heat trace is assumed.

## Thermal tail and compression

For any tested set of link labels, let Q be a gauge-invariant spectral selection of those labels on the ordinary cut; P=1−Q. If the Schur character weight M of the previous result satisfies M≥m>0 on Q, its bounded P_R sandwich gives ||A P_R M P_R A||_(S_(N/2)) ≤ exp(2C) Z^(2/N). Multiply inside the trace by A^(N−2), use Schatten Hölder (N=2 uses the identity's operator norm), and take the monotone limit in R. Thus
```
epsilon := Tr(Q A^N)/Z ≤ exp(2C)/m,
C = (3/2) beta sum_e (cosh(4 s_e)−1).
```
An eigenbasis of A, not simultaneous diagonalization with Q, defines the trace of the positive bounded partial sandwiches.

Set B=PAP, viewed as zero on Q, and Z_B=Tr B^N. The positive C_0=A^(1/2) P A^(1/2)≤A has the same nonzero spectrum as B, because these are XX* and X*X for X=A^(1/2)P. Minimax gives Z_B≤Z and S_N membership. Scalar Jensen in the original A-eigenbasis v_i gives
```
Z_B = Tr C_0^N ≥ sum_i lambda_i^N (1−<v_i,Q v_i>)^N
    ≥ Z−N Tr(Q A^N).
```
For every nonzero B-eigenvector w_j, w_j∈Ran P and <w_j,A w_j>=b_j. Applying scalar Jensen to A^L gives Tr A^L B^L≥Tr B^N. Consequently ||A^L−B^L||_HS²≤Z−Z_B. If Z_B>0 then the normalized Hilbert–Schmidt vectors A^L/sqrt(Z) and B^L/sqrt(Z_B) have overlap ≥sqrt(Z_B/Z). Contracting their pure-state trace distance under partial trace gives
```
||A^N/Z − B^N/Z_B||_1 ≤ 2 sqrt(1−Z_B/Z) ≤ 2 sqrt(N epsilon).
```
This is same-original-period normalization, not a comparison between vacuum-normalized densities at a shorter period. In particular any bounded operator on that one spatial slice is tested with error at most its operator norm times this trace distance.

## Cut off the entire slice

Fix s>0 and a common highest label exclusion n_e≥J. The monotone SU(2) character φ_n(2s)≥exp(2s n)/(n+1) (sum over weights, with the top weight alone); monotonicity of φ_n follows from sinh(x)/x increasing on positive x. For the union Q across M_links commutatively marked links, the positive trace union bound therefore gives
```
1−Z_B/Z ≤ N M_links (J+1) exp[3 beta (cosh(4s)−1)−2s J].
```
On each fixed physical spatial torus and fixed thermal period, M_links=O(a^−3), N=O(a^−1), beta≤c log(1/a), any prescribed mesh accuracy a^k for partition loss is achieved by J=ceil(K log(1/a)), with 2sK>4+3c(cosh(4s)−1)+k. For trace-distance accuracy a^k choose the partition target a^(2k). B now acts on a finite but growing Gauss space, generally exponentially large. This is no fixed-J, computational efficiency, or spatial-volume uniform assertion. Polynomially bounded one-slice tests can be covered by choosing a sufficiently high error power. This does not cover the complete signed temporally supported source or its physical transition energies.

## Adversarial checks and next decision

For rank-one A and tilted P with original vacuum omission q, Z_B/Z=(1−q)^N and the trace distance is exactly 2sqrt(q): linear N partition sensitivity and square-root state sensitivity cannot generally be removed. More importantly, take A diagonal with 1, (1−1/N²), and 2^N N³ copies of 1/2. Delete only the middle entry. At a=1/N its energy tends to zero but the retained first excitation has energy N log 2, while omitted thermal probability is at most N^−3. Thus even excellent original-period Gibbs closeness need not preserve the low physical band. This abstract countermodel is not Wilson and assigns no Wilson spectrum; it shows why this comparison, by itself, cannot pay the missing stress inverse moment even if the retained space appears gapped. The gain over a linear-in-Schatten-norm deletion estimate is the quadratic thermal normalization and density bound for a full fixed projection, not a new general principle about low eigenvalues.

Independent internal reviewer checked compact domains, Jensen directions, Hölder limits, sharpness and scope. [Exact fixture](verify-ordinary-cut-gibbs-and-segre-character.mjs) tests 1,600 positive matrix cases. Next use actual qualified signed-source controls, not full Gibbs closeness, to isolate frequency-window loss for surviving neutral modes; keep the unregulated near-zero target open.
