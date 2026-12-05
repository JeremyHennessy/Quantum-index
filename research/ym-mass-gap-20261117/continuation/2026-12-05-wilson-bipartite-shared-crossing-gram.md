# Shared crossing links: a bipartite Wilson seam Gram and an exact nonfactorization

December 5, 2026 UTC. Track A / C,D1. Base 63c183f94439b23fcce41b1e399f849df080bea4. Generalizes the [single-face repeated-pulse result](2026-12-05-wilson-single-face-multipulse-gram.md) to several active faces with shared crossing links. Independence is per crossing-link *track* at zero magnetic activation, not per active magnetic face. The positive structure below is an explicit reflection-compatible contraction, not a new general reflection positivity principle; compare [Osterwalder–Seiler](https://doi.org/10/df78rp) and the overlapping recoupling framework in [Oeckl–Pfeiffer](https://arxiv.org/abs/hep-th/0008095).

## Shared-edge Gram after a controlled opening

Use the original two-block Wilson reference with full internal side actions and crossing temporal kinetics, before restoring crossing spatial plaquettes. Let the vertices of the active transverse graph index crossing spatial links, with one graph edge per active magnetic face. Allow repeated activations of a face at distinct times, all in a common circular arc of length \(D\le N/2\). The graph of the active faces is assumed bipartite: for example this holds in a nonwinding patch on the cubic seam. Write its classes as \(A,B\), with every face oriented from \(A\) to \(B\). An orientation can be reversed by inverting both side links in the face formula and switching the crossing endpoints; cyclic invariance and \(\chi_n(g^{-1})=\chi_n(g)\) make the character unchanged. The argument does not assume a non-bipartite winding graph admits this orientation.

Open only the long complementary kinetic arc on each active crossing track, so all crossing tracks at distinct graph vertices are independent stationary central Wilson chains conditional on the side histories in their pulled-back frames. Inactive tracks stay twisted rings. The original joint side law has density \(1+O(m_{\rm act}\epsilon_{N-D}+m\epsilon_N)\) relative to the corresponding normalized open tilted product of independent sides when the sum is small; \(m_{\rm act}\) counts active tracks, \(m\) all tracks. This repeats the pointwise relative estimate per **distinct track**, once regardless of how many faces use it, applied before character expansion to the positive Boltzmann factors. No arc with intervening pulses is erased.

For any fixed set of representation labels on the pulse slots, form \(U_L=\bigotimes_j\rho_{n_j}(L_j)\), and \(U_R\) analogously. The product of characters before averaging is the tensor-slot trace
\[
\operatorname{Tr}(U_L\Psi_B\,U_R^*\Psi_A^*).
\]
Here \(\Psi_A,\Psi_B\) respectively contain the representation factors of the crossing tracks at the tails and heads. Repeated occurrences of one track, even on two different faces at the same time, are evaluated on the very same crossing variable. Their tensor factors are grouped by vertex and, within vertex, ordered by distinct times. Chronological right increments then give exactly the nested central suffix operators of the single-face proof, with equal-time factors entering the same suffix. Thus the means \(H_A=\mathbb E\Psi_A\), \(H_B=\mathbb E\Psi_B\) are positive, by tensor products over vertices of positive products of commuting central suffix operators and Haar invariant projections. Class \(A\) and class \(B\) use disjoint sets of independent tracks, so the average is
\[
\operatorname{Tr}(U_L H_B U_R^* H_A)
=\langle H_A^{1/2}U_L H_B^{1/2},\,H_A^{1/2}U_R H_B^{1/2}\rangle_{\rm HS}
\]
with the convention linear in the first argument. The sum over labels is a direct-sum Gram kernel with nonnegative expansion coefficients. This does not claim that arbitrary individual invariant tensor entries have positive signs.

For mirror halves the covariance is again a Gram determinant. The all-zero tuple and the tuple supported only on one specified two-pulse face still occur as separate features; all other trivial labels erase those pulse slots without changing the kinetic gap of the chosen pair. Their coordinate minor yields the same positive lower-bound numerator for a mirror rectangle witness. With \(K\) full pulses total and one selected face activated at adjacent times, the crude denominator estimate of the single-face result gives an actual lower bound \(c C^{-2K}(1+\beta)^{-3K-4}-C_0(m_{\rm act}\epsilon_{N-D}+m\epsilon_N)\). This is useful at fixed finite \(K\) on fine compatible pages, not a density-uniform estimate.

## A shared edge cannot be replaced by two independent copies

For two adjacent faces \(x-y-z\) take identity side histories and the fundamental character on each face at each of two adjacent times. This is a specific character component of the real Wilson expansion. On stationary initial Haar crossing variables set \(f(X,Y,Z)=\chi_1(Y X^{-1})\chi_1(ZY^{-1})\). Its squared Haar norm is one: conditioning on \(Y\), the \(X,Z\) squared character integrals are one. As a function of \(Y\), only types zero and two occur because the two fundamental factors tensor as \(V_0\oplus V_2\); \(X,Z\) each have fundamental type. Schur integration gives \(\Pi_{Y,0} f=\chi_1(Z X^{-1})/2\), so the squared masses of the two \(Y\) sectors are \(1/4,3/4\). The true shared-track return is therefore
\[
\kappa_1(\beta)^2\,\frac{1+3\kappa_2(\beta)}{4}.
\]
Giving each face its own copy of \(Y\) would instead give \(\kappa_1(\beta)^4\). The difference is exactly
\[
\kappa_1(\beta)^2\,\operatorname{Var}_{\,a_0(\beta)^{-1}e^{\beta\operatorname{Re}h}\,dh}(\operatorname{Re}h)>0
\]
for finite \(\beta>0\), by \(\chi_1(h)=2\operatorname{Re}h\), \(\chi_2(h)=4(\operatorname{Re}h)^2-1\). The identity histories are an exact conditional test, not an assertion about their probability under the Wilson measure. The variance supplies a concrete reason not to approximate the shared track by independent face copies even though the broader network retains Gram positivity.

The proof covers arbitrary finite bipartite active graphs in the stated short-arc opening, but neither full-period activation nor the normalization needed for the actual physical stress trace. It controls a lower-bound witness, not ambient decay or the inverse moment. Positive Gram structure by itself is compatible with gapless systems. After this result, extending the graph without paying its normalization has diminishing value; the decisive next step needs a source-local estimate which controls the growing background weights rather than counting more positive configurations.

Separate internal referee confirmed orientations, simultaneous slots on a shared track, and the strict variance formula. [Fixture](verify-wilson-bipartite-shared-crossing-gram.mjs): 5,673 exact finite integration, orientation and mixture checks, and 11 numerical checks of the central-Wilson radial variance. The exact Wilson statements are proved analytically; the finite group is a fixture only.
