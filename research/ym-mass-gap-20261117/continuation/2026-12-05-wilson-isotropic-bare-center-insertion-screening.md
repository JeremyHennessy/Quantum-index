# Isotropic Wilson suppression of an interposed bare center flip

December 5, 2026 UTC. Track A / C,D1. Base 85873de48eb0622abd841824d9a2113024b6547b. This is an actual isotropic original-law estimate, not the [weak-field three-face selection rule](2026-12-05-wilson-even-three-face-bohr-uniform-packet.md). It bounds a **bare center flip inserted in the physical transfer**, with optional bounded spatial multiplier. It does not suppress a center-even local scalar without that flip. It therefore separates a concrete nonperturbative mechanism from the unpaid neutral part.

## Geometry and exact interpolation

Work on the compatible nonaliasing spatial and temporal tori of the [original marked-action theorem](manuscript-partial-color/MIDPOINT-ACTION-PROOF-2026-12-03.md), with full isotropic \(\beta\). On one spatial slice let \(U\) be the unitary pullback that multiplies a fixed selection of spatial links by the center element \(-1\). It is an involution and commutes with the gauge projection. Repeating this same change at every time leaves every temporal plaquette trace unchanged, including the closing temporal seam, since both copies of a flipped spatial link enter. Let \(m\) count the spatial faces whose signs change per slice, not the number of flipped links. This uses an exact link coboundary, not a twisted topology or an alteration of boundary conditions. The general lattice center-twist construction is classical (see [de Forcrand–von Smekal, §2](https://arxiv.org/pdf/hep-lat/0110135#page=2)); the present quantity is the overlap of two gauge-related sign laws, with an insertion at an actual cut.

Use unnormalized action \(h_p=1-\operatorname{Re}U_p\), and set \(Z_\mathrm{raw}=\operatorname{Tr}T^N\). For \(0\le\alpha\le2\) set
\[
 f(\alpha)=\log\mathbb E_W e^{\alpha\beta \sum_{p\ {\rm flipped\ over\ all\ times}} h_p}.
\]
The endpoint \(f(2)=2\beta mN\) is exact by the stationary center change and \(h(-V)=2-h(V)\). At a fixed small \(\delta>0\), the actual marked-action theorem gives \(f(\delta)\le C\delta mN[1+\log(2+\beta)/N]\). It covers these distinct spatial faces even when they share edges, since its unshifted-time estimate only needs the residue split, not independence. Convexity between \(\delta\) and \(2\) yields
\[
 -\beta mN+f(1)
 \le-\frac{\delta}{2-\delta}\,[\beta-C(1+\log(2+\beta)/N)]\,mN .
\]
There are no individually rare-event multiplications or altered ensemble assumptions. The large endpoint \(2\) is computed by exact symmetry, not by extending the small marked-moment theorem.

## Transfer and physical spectral estimates

On the physical Hilbert space put \(T=MKM\), where \(M=e^{-\beta S/2}\), \(S\) is the spatial action, and \(K\) is the genuine positive kinetic convolution there. The center flip commutes with \(K\); the polar map for \(R=K^{1/2}M\) is unitary by injectivity and density of its range. Thus \(T^{1/2}UT^{1/2}\) is unitarily equivalent to
\[
 RUR^*=L U,\qquad
 L=K^{1/2}(M M_U)K^{1/2}\ge0,\quad M_U=UMU^*.
\]
On flipped faces the two factors \(M M_U\) multiply to \(e^{-\beta}\) per face; other full spatial terms are unchanged. Therefore the true trace ratio is
\[
 \operatorname{Tr}(L^N)/Z_\mathrm{raw}=\exp(-\beta mN+f(1)).
\]
The equality follows by cyclic kinetic splitting: the spatial action with precisely those faces deleted is the partition derivative at \(\alpha=1\). The denominator remains the original partition. The Schatten norm of \(LU\) equals that of \(L\). If a bounded gauge-invariant multiplier \(F\) is inserted before \(U\), the same calculation gives \(R F U R^*=J^*F J U\) with \(J=(M M_U)^{1/2}K^{1/2}\), because \(F\) commutes with both multipliers. It need not commute with \(U\). Hölder then pays a factor of \(\|F\|_\infty\).

Writing \(A=T/\|T\|\), \(Z=\operatorname{Tr}A^N\), it follows on the original period that
\[
 \frac{\|A^{1/2}F U A^{1/2}\|_N}{Z^{1/N}}
 \le \|F\|_\infty
 \exp\big[-c_0(\beta-C(1+\log(2+\beta)/N))m\big].
\]
Along admitted pages with bounded \(\log(2+\beta)/N\), this gives \(e^{-c\beta m}\) for sufficiently large \(\beta\). Taking \(N\to\infty\) through compatible periods at **fixed spatial box and fixed coupling** also gives the vacuum-normalized operator norm bound with \(1+\log(2+\beta)/N\) replaced by \(1\). Thus for physical energy projectors \(\Pi_{[0,E_i]}\) of \(-a^{-1}\log A\) the bare spin-changing insertion satisfies
\[
 \|\Pi_{[0,E_1]} F U\Pi_{[0,E_2]}\|
 \le e^{a(E_1+E_2)/2}\|F\|_\infty e^{-c\beta m},
\]
for sufficiently large \(\beta\), uniformly over the compatible spatial boxes. This uses inverse half-steps only on the indicated spectral ranges, not on the whole Hilbert space. For separated trace tests with two padded versions of the physical insertion \(A^{1/2}FU A^{1/2}\), same-period Hölder costs \(e^{-2c\beta m}\) times the product of the multiplier norms (the square of the norm for a self-pair), counting all true powers in the original period. An absolute coefficient envelope from the [four-frequency test](2026-12-04-native-four-frequency-inverse-seven-certificate.md) then costs at most \(C L^7\) times that bound on compatible periods \(L=Na\). This is an operator insertion, not an ordinary plaquette path mark or a proof that the native source contains such a flip.

## Limits

For a flat center cochain, \(m=0\), the estimate does not decay, as required for an exact symmetry. Large suppression for \(m>0\) does not make the two sign sectors a decomposition of one common physical low-energy band: the stationary flip changes the magnetic action. Nor does it bound a product or an even function with no surviving flip, including the unmodified spatial-even stress scalar. The estimate is controlled by the energetic distinguishability of two sign laws and need not diagnose long-distance confinement or a spectral threshold. Maxwell, log-soft spectra, hidden neutral states, and coherent exterior contributions are not excluded. The decisive next test is whether any part of the **actual** source can be represented by the suppressed insertions without leaving an equally large unweighted center-even term.

Separate internal referee verified the coboundary geometry, normalization, convex bound, polar and multiplier estimates. [Fixture](verify-wilson-isotropic-bare-center-insertion-screening.mjs): 1,872 exact transfer/cyclic trace identities and 9,900 rational interpolation checks. These do not simulate the isotropic dynamics; no external review or priority claim.
