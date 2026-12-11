# Exact spatially scalar virtual magnetic return in the compact Wilson transfer

December 11, 2026 UTC · Track A C/D1 · base e0d896cb0e0ccf1509109dd9ab11ae78e6ab18e7.

**Result.** Full spatial cubic symmetry and exact zero spatial momentum do not remove the second-order neutral magnetic transition. In a genuine compact SU(2) Wilson transfer with a spatially isotropic magnetic coupling and no directionally distinguished temporal edge, the signed virtual return differs by **−19/420** on two explicit cubic-invariant Gauss singlets. This leaves a strictly positive physical frequency band with a magnetic mark of first order in that frequency. The coefficient is independent of the fixed spatial side, once the side is even and at least 12. This is a restricted strong temporal anisotropy countercontrol, not an assertion about the total physically normalized four-dimensional stress.

## 1. Physical model and all orientations

Let the spatial lattice be an even torus of side L≥12. Use the full compact physical Gauss Hilbert space with Haar link measure, not a spin-network truncation. The actual [positive Wilson transfer](https://bib-pubdb1.desy.de/record/396349) is
\[
 T_\beta(u)=e^{uV/2}K_\beta e^{uV/2},
 \qquad V=\sum_{p\ {\rm spatial}}v_p,\quad v_p=\chi_1(U_p)/2,\quad
 K_\beta:\ \prod_e r_{j_e}(\beta),\qquad r_j=I_{j+1}/I_1.
\]
Every spatial plaquette is present at the same coupling u, and every temporal link at the same coupling β. The trace in v is real for SU(2). Set a=β⁻¹, s=β⁻²⁰>0 and take the original period Na→B>0. Spatial regulator L stays fixed in this limit. The very different time versus space couplings are essential to the scope.

On the full isolated eight-fundamental kinetic cluster P, write k=r_1^8. Kinetic Casimir energy \(\mathcal E=\frac12\sum_e j_e(j_e+2)\) is 12 there. The [full-cluster isolation and product trace argument](2026-12-10-wilson-hamiltonian-clock-detuning.md#1-specify-the-actual-sequence-and-isolate-its-real-cluster) uses actual [fixed-label Bessel expansions](https://dlmf.nist.gov/10.40.E1), not a heat-kernel approximation to the input. It gives an isolated transfer cluster separated by at least c_L β⁻³. No labels outside P are discarded. In particular a coupled plaquette changes only four labels, giving \(\mathcal E-12=6-3t+4u_2\) when t shared fundamentals are changed, of which \(u_2\) are raised to two. Zero occurs only at \(t=2,u_2=0\), within P.

Fix any straight 3×1 strip of faces. Let A be the product of the two unit fundamental end plaquette characters and B the unit fundamental outer-perimeter character (independent of their loop orientations). Each is an invariant norm-one vector with eight fundamental edges. Distinct supports are orthogonal by link-center parity. For each support the middle face is the only face sharing exactly two fundamental edges and therefore the only toggle that can stay in P. Its all-down projection gives precisely the other support with coefficient \(b=1/8\); there is no other singlet on that fixed degree-two graph. For an independent check, integrate \(\chi_1(U_1)\chi_1(U_2)\chi_1(U_3)\chi_1(U_1U_2U_3)/2\) in strip tree gauge, successively using \(\int\chi_1(U)U\,dU=I/2\). Thus each strip pair reduces \(S_1=PVP\) and has exact slopes ±b. All translations and cubic rotations, including reflections, give the same normalized characters. Let \(\bar A,\bar B\) be the normalized sums of their respective distinct supports over **all** strip positions and directions. They are zero-momentum, cubic-invariant physical vectors and \(\psi_\pm=(\bar A\pm\bar B)/\sqrt{2}\) are exact unit eigenvectors of S₁ at ±b, not assumed to span those full eigenspaces.

## 2. The actual virtual magnetic matrix

Use the calculated true compact virtual return
\[
 R=PV(1-P)(\mathcal E-12)^{-1}(1-P)VP
\]
only on the finite directly coupled label sectors with nonzero denominators. This expression is the β-scaled leading coefficient of the exact transfer's second-order resolvent, not a declaration that an interacting mode has Casimir energy.

For one face p acting on a single witness, let t be the number of shared fundamental edges. Let \(w_u\) be the squared Haar norm in the sector in which u of the shared edges are raised to two, for the multiplication by \(\chi_1(U_p)\) before its factor 1/2. The sum for the face is \(\frac14\sum_u' w_u/(6-3t+4u)\), with the prime excluding zero denominators. Distinct faces in the diagonal return have distinct changed center parities, so their outgoing components are orthogonal, including when they share a vertex or edge.

| overlap | squared norms \(w_u\) | signed return |
|---|---|---|
| t=0 | \(w_0=1\) | \(1/24\) |
| t=1 | \(w_0=1/4,\ w_1=3/4\) | \(1/21\) |
| t=2, opposite edges of the middle face | \(w_0=1/16,\ w_1=6/16,\ w_2=9/16\) | \(21/512\) |
| t=3, one shared path around an end | \(w_0=1/4,\ w_3=3/4\) | \(0\) |
| t=4, coincident face | \(w_0=w_4=1\) | \(-1/60\) |

For t=0 the integrations on independent face edges give unit norm. For noncoincident witnesses, a private plaquette edge integrated against its squared character gives one pointwise; hence the full product has norm one. Contracting one shared link uses the SU(2) Haar identity
\(\int \chi_1(U A')\chi_1(U B')\,dU=\frac12\chi_1((A')^{-1}B')\).
In the spliced loop there is a private edge traversed exactly once and independent of any spectator loop; squaring and integrating that edge gives the singlet norm 1/4. In the t=3 connected shared path the intermediate vertices have only those two occupied edges, so Gauss invariance forces the shared labels to agree all along it. In the t=2 case, projecting both opposite links down gives exactly the other degree-two support, with coefficient \(2b=1/4\); the two individual 1/4 singlet marginals and the joint 1/16 fix the full table. At a coincident face use \(\chi_1^2=1+\chi_2\); both coefficients have unit norm. This proves, in particular, exact cancellation of denominators −3 and +9 for the t=3 overlap. Counting absolute virtual prices would miss this.

If \(F=3L^3\) is the number of spatial plaquettes, the counts at \(t=0,1,2,3,4\) are \((F-25,22,1,0,2)\) for A and \((F-27,24,1,2,0)\) for B. Only the strip faces can share more than one edge, and each of the eight support edges belongs to four spatial faces. Therefore
\[
 \langle A,RA\rangle-\langle B,RB\rangle
 =2(1/24-1/21-1/60-0)=-19/420.                        \tag{1}
\]
The common disconnected face count cancels, leaving a local signed difference independent of L.

## 3. Why orbit averaging does not erase (1)

Two distinct successive faces p,q can contribute between equal types only if the mod-two boundary of their sum equals the difference of the two supports. A uses a set of two coplanar faces and B a set of three. Adding the two marked faces to the symmetric difference of the two source face sets gives a closed face chain of at most eight faces. Such a chain is either empty or one elementary cube. To prove this without assuming a small-torus exception, unwrap it using a seam in each axis disjoint from the spans of its at most eight faces (L≥12). The resulting finite chain in the ordinary cubic cellulation is the mod-two boundary of a finite cube set. If the set contains at least two cubes, they differ in at least one coordinate. The three transverse projections then meet at least 2, 2, and 1 lines in some order. Every nonempty line has two boundary ends; the boundary has at least ten faces. An elementary cube is also impossible here: at most one of its boundary faces can lie in each source's coplanar set, and at most two further faces are supplied by the two marks.

So p,q must be exactly the faces of the symmetric difference. For A-to-A the supports share a retained end and replace the other end by another allowed distance-two coplanar end. The two changed faces are separated, and the intermediate energies differ from 12 by −6 and +6 in the opposite orders. For B-to-B, two strips with two common faces must be collinear and shifted by one. The disappearing and entering end faces are disjoint; the intermediate perimeters have six and ten edges, so the differences are −3 and +3. In each case the two numerators are equal: all edge labels touched by the first face must already equal their final values there, the second face is disjoint, and the corresponding label projections commute with the other face multiplier. Any gauge multiplicity stays in the complete intermediate label projection and meets the same Casimir denominator. The two opposite signed terms cancel. This is a cancellation of genuine relative operators, not a factorization assumption for the full interacting law.

All A-to-B virtual returns vanish by an exact symmetry: multiply each forward i-link at x by \((-1)^{\sum_{j<i}x_j}\) in the center of SU(2). This is periodic on the even torus and changes every spatial plaquette sign, so R is invariant while both entire orientation sums have opposite parity. Then R restricted as a quadratic form on their span is diagonal, with difference (1), and
\[
 \langle \psi_+,R\psi_-\rangle=-19/840.                  \tag{2}
\]
The two vectors need not reduce R against every other neutral state. Equation (2) is a matrix element of the full return and gives a lower bound on the full cross-band ideal, not a diagonalization of that interacting problem.

## 4. A strict positive physical-frequency cost, not an electric label

As in the [previous analytic full-cluster expansion](2026-12-11-wilson-linear-ray-second-detuning.md#2-second-order-effective-wilson-coefficient-and-its-actual-derivative), use the canonical whole-cluster analytic intertwiner on the disk \(|u|\le c\beta^{-4}\). Here K is fixed, so the perturbation is O(u) in operator norm; the Riesz contour gives uniform bounds on the canonical map and O(u³β¹²) on the transfer Taylor remainder, with differentiated remainder O(u²β¹²). In the transported P coordinates,
\[
 F_\beta(u)/k=I+u S_1+u^2 S_{2,\beta}+O(u^3\beta^{12}),\qquad
 S_{2,\beta}=\tfrac12 S_1^2+
 \tfrac12 PV(1-P)(k+K_\beta)(k-K_\beta)^{-1}(1-P)VP.
\]
For a complementary eigenvalue λ this combines the direct coefficient \((k+\lambda)/4\) and the eliminated coefficient \((k+\lambda)^2/[4(k-\lambda)]\), divided by k. It has \(S_{2,\beta}/\beta\to R\) by the exact denominators on the finite coupled support. The within-P derivative of the canonical frame starts at zero and is O(sβ⁸) on the real interval used here. Its commutator with \(F_\beta(s)=kI+O(s)\) is O(s²β⁸). These errors, including the differentiated Taylor remainder, are \(o(\beta s)\).

Follow the **whole** moving slope projections at +b and −b, and project the unit cubic-scalar witnesses into them. In these coordinates the crossblock of \((F_\beta(s)-kI)/(ks)\) is identically zero: subtract it from the derivative to isolate \(s S_{2,\beta}\) in that block. In physical transfer normalization \(A_\beta=T_\beta(s)/\|T_\beta(s)\|\), the genuine spatial magnetic mark \(J_\beta=T_\beta'(s)/\|T_\beta(s)\|\) then has the corresponding cross-witness element \((-19/840+o(1))\beta s\). It is differentiation with respect to the physical \(u/a\), divided by the single step. Differentiating the vacuum normalization would add a multiple of \(A_\beta\) with no interband entries. The physical frequencies between the two bands are strict-positive and \((1/4+o(1))\beta s\) from \(-a^{-1}\log A_\beta\); common excitation energies tend to 12. In this fixed-volume-at-the-regulator comparison, the vacuum gap tends to 6: a nonempty gauge-invariant occupied graph has no degree-one vertex, hence a cycle of at least four edges, giving Casimir at least 6, attained by a plaquette. The effect of the magnetic perturbation on physical energies tends to zero by min–max comparison of \(K_\beta^{1/2}e^{sV}K_\beta^{1/2}\) with \(e^{\pm |s|\|V\|}K_\beta\).

The actual original-period partition has a positive finite limit at fixed spatial regulator by the [same Bessel domination](2026-12-10-wilson-hamiltonian-clock-detuning.md#3-full-temporal-normalization-and-a-genuine-scalar-source). Equivalently dominate the kinetic label factors using \(I_{\nu+1}/I_{\nu-1}\le(1+2\nu/\beta)^{-1}\) and compare the vacuum normalized powers multiplicatively by \(e^{O(Ns\|V\|)}=1+o(1)\). Any fixed positive symmetric guards with total support below the period cost a finite nonzero factor on these common-energy bands. The original-period positive pair weight in this selected frequency window is bounded below by \(c_{B,L}(\beta s)^2\), since the complete block Hilbert–Schmidt norm dominates the unit witness cross element and the Boltzmann factors there are bounded below. Thus its contribution divided by the squared Bohr frequency stays positive; with inverse frequency power \(p>2\) it diverges along these pages. Exact contact/plateau subtraction cannot remove the strictly positive moving band. A weak limit at fixed test energy and an inverse moment of a moving band are different assertions.

## Decision and falsification scope

A spatial-orientation average, neutral Gauss projection, exact zero momentum, and even a positive vacuum gap do not give a higher-order cancellation for the **literal uniform magnetic component**. This removes the directional tuning from the earlier obstruction and accounts for sign cancellations rather than treating transverse returns as positive. But the finite-spatial anisotropic comparator does not constrain the full, physically matched stress combination in the prescribed four-dimensional limit: electric/contact pieces could still cancel the magnetic block there. It does not bound typical retained exterior covariance, establish the inverse-5/2 moment of the original invariant-mass-squared measure, or rule out the mass gap. No inference is made from Maxwell or logarithmically improved gapless examples; this is itself a gapped thermal countercontrol for symmetry-only reasoning. Do not optimize another strip ray in lieu of a fixed-physical-scale estimate. Seek a signed inequality relating the actual retained exterior covariance to both complete source legs, preserving common thermal energies and physical normalization.

[Verification fixture](verify-spatial-scalar-wilson-magnetic-return.mjs): exact periodic link geometry for two even sides, all translated/oriented strip witnesses against fixed representatives, exact center parities, independent integer 24-node quaternion cubature for squared Haar marginals, and rational signed sums. Cubature uses the vertices of the 24-cell, with the uniform moments on S³ exact through degree four by sign symmetry and direct coordinate moments; conditional projection averages of these link polynomials have degree at most two before squaring. The private gauge forest excludes the link variables being integrated. This checks the inputs and constant, not the analytic limit, and is not a separate referee or external review.
