# Paper I: even all single-cut spectra do not determine simultaneous survival

December 21 UTC · Track B · Additive finite-fibre result, frozen manuscript unchanged. The [one-recoupling-basis audit](PAPER-I-ONE-RECOUPLING-BASIS-PRIORITY-2026-12-21.md) left open whether collecting the complete separate spin distribution of **every** proper subset, across different coupling choices, fixes simultaneous soft-cut survival. It does not, even for permutation-invariant density operators on one genuine six-link lattice singlet fibre. Here are four exact instances and a common Casimir moment relation that makes the rank checks conclusive.

## 1. Measurement scope and prior work

[Draper–Gupta, §3.3 Eqs. (49)–(54), and §5.1 Fig. 7](https://arxiv.org/html/2610.23681v1#S3.SS3) define and use actual site-singlet projectors, with outer multiplicity fixed, in an anisotropic Euclidean transfer construction. Those can resolve multiplicity labels, which are **not** retained by a single proper-cut total spin. Their projectors or combinations are not restricted to the data tested here. [Zache–González-Cuadra–Zoller, §Model and truncation, Fig. 1 and Eq. (6)](https://arxiv.org/html/2304.02527v2) use virtual recoupling edges and coherent \(F\) moves, in a different q-deformed truncation. We credit both actual measurement/recoupling architectures, not just their spectra. [Crampé et al., Corollary 5.5 and Theorem 5.6](https://arxiv.org/pdf/2105.01086#page=13) give all products and commutators in the diagonal centralizer. In particular the centralizer-generated **algebra** is not the linear span of individually observed spectral projectors; the former does not imply the data here are tomographically sufficient.

Our measurement set gives, on fresh copies of the same state, the distribution of every \(C_S\) separately, not products of effects on incompatible cuts, transition amplitudes between recoupling choices, or a general coherent site-singlet measurement. This already includes all two-carrier reduced density matrices: diagonal \(SU(2)\) invariance makes each two-carrier reduction block scalar, and \(V_n\otimes V_n\) is multiplicity free. It does not include the full three-carrier reduced matrix when multiplicity is present.

## 2. Universal reduction of the permutation-averaged measurements

Write \(H_n=\operatorname{Inv}(V_n^{\otimes6})\) and \(c=n(n+2)\). Normalize the Casimir \(C_S=(\sum_{i\in S}\mathbf J_i)^2\) to eigenvalues \(j(j+2)\). Complementary cuts agree on singlets. Singletons are scalar, so let
\[
 A_p=\sum_{i<j} C_{ij}^{p},\qquad
 B_p=\sum_{1\in T,\ |T|=3} C_T^{p}.
\]
There are fifteen pairs and ten representatives of complementary triples. The all-cut common-kernel projector \(Q\) commutes with all carrier permutations. If \(Q\) lies in the linear span of the separately measured spin projectors, its permutation average puts it in the span of \(I,A_p,B_p\). Indeed finite interpolation expresses a single-cut spectral projector as a polynomial of degree smaller than the number of allowed labels; averaging is modulo complementary triples. Allowed pair labels are \(0,2,\ldots,2n\), and allowed triple labels are \(n\bmod2,n\bmod2+2,\ldots,3n\).

Let \(\Gamma_{ij}=\mathbf J_i\cdot\mathbf J_j\). It preserves the singlet space; Gauss invariance gives \(\sum_{j\ne i}\Gamma_{ij}=-cI\) there and \(\sum_{i<j}\Gamma_{ij}=-3cI\). Hence \(A_1=24cI\), \(B_1=18cI\). At second degree an additional exact relation is
\[
 B_2 - A_2 = -6c^2 I .
\]
For the noncommuting terms, sum the squares of the six vertex row sums. The result is \(6c^2I=2\sum_e\Gamma_e^2+\sum_{e\sim f}\{\Gamma_e,\Gamma_f\}\), where the second sum is over unordered distinct edges sharing a vertex. On summing over all twenty triples, each pair edge occurs four times and each adjacent edge pair occurs once. Consequently the sum of squared triple edge sums equals \(2\sum_e\Gamma_e^2+6c^2I\). Expand \(C_T^2=(3cI+2\sum_{e\subset T}\Gamma_e)^2\) and divide the full sum by two; this gives \(B_2=30c^2I+4\sum_e\Gamma_e^2\). The pair expansion gives \(A_2=36c^2I+4\sum_e\Gamma_e^2\), as claimed. No commutative approximation is made. These simple moment identities follow from Gauss and angular momentum algebra and are not a separate originality claim.

## 3. Exact restriction rank on excluded vectors

Use the integer-valued ordered list of operators \(I,A_2,\ldots,A_n,B_2,\ldots,B_{m-1}\), where \(m\) is the number of allowed triple labels. The identity above implies its linear span has dimension at most list length minus one. The independent restriction test applies them only to selected vectors **in the excluded range**, not to \(Q\) computed numerically. In the four cases, restriction already has this maximal possible rank, so **the only operator in the permutation-invariant measurement span annihilating all excluded vectors is zero**.

| \(n\), inclusive \(K\) | Singlet dimension | List length | Restriction rank | Nonzero integer minor reduced modulo 1,000,003 |
|---|---:|---:|---:|---:|
| 3, 0 | 34 | 6 | 5 | 585871 |
| 4, 1 | 65 | 9 | 8 | 397615 |
| 5, 1 | 111 | 11 | 10 | 461802 |
| 6, 1 | 175 | 14 | 13 | 795661 |

The [reproducible integer witness](verify-paper-i-all-proper-cut-marginals-priority-2026-12-21.mjs) enumerates noncrossing bracket monomials at six equal boundary degrees. Only the displayed integer input witnesses are needed: there is no inference from a random sample of states or assumption that these witnesses span the excluded space. The source vectors are products \(\prod_{t\ne j}(C_S-t(t+2)I)\) applied to these monomials for \(S=\{0,1\}\) or \(\{0,1,2\}\) and \(j\le K\); this product is a nonzero scalar multiple of the exact \(j\) projector. On monomial exponent vector \(a\) (each \(a_i\) counts \(y_i\)), the Casimir uses \(H_S^2+2(E_S F_S+F_S E_S)\). Its diagonal coefficient is \( (\sum_{i\in S}(n-2a_i))^2+2\sum_{i\in S}[(a_i+1)(n-a_i)+a_i(n-a_i+1)]\); the shift \(a_i\mapsto a_i-1,a_j\mapsto a_j+1\) has coefficient \(4a_i(n-a_j)\). Monomial coefficient rows give exact rational-rank lower certificates verified by nonzero residues; the upper certificate is the operator identity above, not a zero modular determinant. The script emits the ordered column indices and the exact input monomial enumeration index, cut size, projected spin, and output monomial index for every minor.

The frozen paper's finite lower bound already gives survivor dimension at least \(4,10,11,90\) respectively, and every case has a nonzero pair exclusion. Therefore \(Q\ne0\) and annihilates all these excluded vectors. If separately measured marginals could represent \(Q\), averaging would contradict the restriction test.

## 4. Indistinguishable states and priority disposition

Let \(W\) be the real span of all single-cut spectral projectors on \(H_n\) and \(D_n=\dim H_n\). Let \(R=Q-\operatorname{proj}^{\mathrm{HS}}_W Q\). It is Hermitian and nonzero, orthogonal to all these projectors and to \(I\), and permutation invariant by equivariance of the orthogonal projection. The two strictly positive density matrices
\[
 \rho_\pm = \frac{I\pm R/(2\|R\|_{\rm op})}{D_n}
\]
agree on all separately measured proper-cut probabilities at **every** cutoff, but their \(Q\) probabilities differ by \(\|R\|_{\rm HS}^2/(D_n\|R\|_{\rm op})>0\). The isometric three-loop lattice embedding in frozen Theorem 1 transfers both states to the same actual fixed-spin gauge-invariant star. This makes no claim that either is a low-energy eigenstate, that the numerical gap is asymptotically uniform, or that arbitrary joint coherent measurements cannot recover \(Q\).

**Priority classification:** a nontrivial finite extension of the one-basis diagnostic, with standard Casimir calculus, spectral interpolation, and state-separation arguments fully credited. The verified finite minors address a strictly larger measurement family, not merely deficient state tomography or a vocabulary difference. Reviewed priors use different data or an operator algebra rather than this fixed measurement span. No claim of worldwide originality, new truncation architecture, physical spectral preservation, or independent external review; manuscript readiness B. The interacting original-period midpoint defect remains the separate central novelty question.
