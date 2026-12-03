# A nonzero second-order hop for the six-loop Wilson excitation

Research only; fixed spatial spacing and open boxes. In the exact finite-volume Taylor matrix of the normalized discrete Wilson energy E=−t log U at g=0, spatial Wilson coupling v=g/t, the previously [cube-local six-loop slopes](2026-11-30-full-six-loop-first-order-spectrum.md) gain off-diagonal nearest-neighbor coupling at order g². Compressed to either fixed extremal slope ±√3/2, one state per unit cube, the coefficient between neighboring cubes sharing one face is
     
    r²/[96t(1−r⁴)] → 1/576 as t→∞,     r=I₂(t)/I₁(t).
     
The off-diagonal coefficient is zero for non-neighboring cubes. This is a coefficient of the actual finite-t transported Taylor block, not yet a volume-uniform second-order remainder or a dispersion theorem at nonzero g.

## The two-face parity calculation

If two insertions connect different cube six-loops a,b, their total mod-2 boundaries must equal the symmetric difference of the loop edges. Its size is at most eight, so the loops share at least two links. Distinct unit cubes meeting only at a vertex or edge cannot qualify. For cubes sharing a face all witnessing plaquettes lie within the two-cube rectangular hull: disjoint witnesses are fully exposed in the symmetric difference, and witnesses sharing an edge expose three edges each, which force the fourth into the hull as well.

In a 2×1×1 cell box enumerate each unoriented simple six-cycle by its sorted edge set: walk along distinct vertices with nearest-neighbor steps, close after six steps, and deduplicate. Keep the 16 cycles of each individual cube. Enumerate unordered pairs of the 11 elementary faces, hash the symmetric difference of each pair's edges, and look up the symmetric difference for all 256 cross-cube loop pairs. This exact finite enumeration gives 16 qualifying pairs with unique unordered witnesses. Orient their witness order so one intermediate mod-2 support is the four-edge interface square. Both products (loop times first plaquette and other loop times second) then have an overlapping three-edge path, with the two shared paths disjoint from each other. In the reverse order the intermediate support has eight edges for 12 pairs (each product overlaps in one edge, with different shared edges) and ten for four pairs (both products are edge-disjoint internally). Exactly those four witnesses share one edge with each other. The four surviving loops on each side are chair cycles omitting adjacent vertex pairs; equivalently each is the interface square flipped across one of its four incident side faces into its cube. The same lookup on a 3³ vertex box gave 144 and 48 pairs in the two cases, supported on its twelve shared faces only.

## Haar channels and the logarithmic derivative

For the shared-path products in the four-edge channel, each path must carry the singlet: the other product is independent of those shared links. Treat their common path holonomy as one Haar variable. Integrating it contracts the two traces to one half of the complementary square trace, and the factor 1/2 in the inserted V face gives one quarter of that normalized square trace. The overlap of the two projected products is therefore 1/16, and the surviving spin labels are fundamental on the four square links. In the eight-edge channel, project the distinct shared edges to singlets by the same argument. Both resulting vectors are one quarter of the same eight-edge trace, giving overlap 1/16 and eight fundamental labels.

For the ten-edge channel both products have disjoint edges internally and all ten shared support labels are fundamental. The paired faces share a single link E, and the remaining three-edge routes around their neighboring faces and the interface can be denoted A,B,C, independent Haar holonomies also independent of E. Trace inversion and cyclicity give the overlap as one quarter of the expectation of
     
    tr(A B⁻¹) tr(C E⁻¹) tr(A C⁻¹) tr(B E⁻¹).
     
Integrating B and C contributes one half each and leaves the expectation of tr(A E⁻¹)²=1. The overlap is again 1/16. An exact independent replay on 4,096 signed-axis quaternion tuples gave 1/16 for this degree-two-per-Haar-variable integral.

Put q₆=r⁶ and F(x)=(q₆+x)/(q₆−x). In the free rank cluster P₆, use the canonical analytic direct rotation. On the off-diagonal entries between cubes the second v derivative of the transported, vacuum-normalized log is P₆ V F(K)(1−P₆)V P₆. Indeed the direct T'' term plus reduced-resolvent mixing for a complementary free eigenvalue θ contributes [ (q₆+θ)/2+(q₆+θ)²/(2(q₆−θ)) ]/q₆=F(θ). The canonical rotation gives this reduced-resolvent term by differentiation; an intra-band intermediate from the direct term and the squared first derivative of log are products of the block-local P₆ V P₆, and vanish between cubes. Vacuum division is scalar and gives no term there.

If the reverse intermediate has eight links, F(r⁴)+F(r⁸)=0 exactly. For ten links the sum is −2r²/(1−r⁴), giving cross-cube logarithmic derivative −r²/[8(1−r⁴)] after the overlap. Multiplying by −t and inserting v=g/t with the Taylor factor 1/2 gives the individual chair energy coefficient r²/[16t(1−r⁴)]. In either extremal branch the normalized cube vector has its twelve chair slots of equal magnitude 1/√24 and common sign (possibly opposite on the two extremal branches, but identical across cubes within either one), by the 4×12 incidence matrix. The four surviving entries therefore contribute a factor 4/24=1/6 to the projected coefficient. The limit follows from t(1−r⁴)→6.

This leaves the on-cube second-order shifts, boundary potential and the uniform true-transfer error open. In particular the zero slope includes rectangles and is not covered by the extremal compression.
