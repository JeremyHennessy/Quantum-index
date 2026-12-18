# Exact two-plane holonomy mismatch in the compact Wilson magnetic action

December 18 UTC · Track A/A3. The previous zero-excess example leaves coherent ordinary magnetic curvature completely unpaid. Here is a deterministic test of whether an intervening compact layer can absorb a mismatch between neighboring planes. It permits rough planar fields and arbitrary compact seam links, but estimates the **unsubtracted spatial magnetic action**, not a source's physical spectral weight.

## Actual plaquettes and sharp single-cycle minimum

On two adjacent planes in a three-dimensional spatial lattice, use lower and upper horizontal transports A_e and B_e oriented from x to y. Let q_x be the cross-plane link, oriented lower to upper. Holding both planar configurations fixed, the Wilson plaquette with horizontal edge e is the real part of A_e q_y B_e^-1 q_x^-1. Its nonnegative defect is exactly

    1 − Re(A_e q_y B_e^-1 q_x^-1) = |q_x − R_e q_y|²/2,
    R_e q = A_e q B_e^-1.

The normalization is that of unit quaternions, Re = tr/2. In a cubic spatial lattice with distinct adjacent planes, each plaquette involving one of these cross-plane links belongs to this seam graph. All other plaquettes are independent of q. The R_e are orthogonal transports, composing as (A,B)(C,D)=(AC,BD), with inverse on reversed edges; no Taylor expansion, matching of axes in advance, or change of action is used.

For a simple oriented cycle C of m≥4 edges with holonomies A_C and B_C, write α=arccos Re A_C, β=arccos Re B_C and δ=|α−β|. Holding both planes fixed and considering **only the plaquettes indexed by this cycle**, the exact minimum over its seam links is

    W_C,min = m[1 − cos(δ/m)].

Proof: use accumulated R_e to transport all q values to the starting frame. The cost becomes a chain of m angular steps from q to A_C q B_C^-1. Its total angle is at least the distance between those endpoints. With real parts cosα,cosβ, the endpoint inner product is cosα cosβ + sinα sinβ (u·v), where u and v are the corresponding unit axes after conjugation. Maximizing over q aligns the axes and attains cos(α−β), with the same conclusion when a vector part is zero. On [0,π], the function 1−cosθ lies above its tangent at u=δ/m≤π/4. Convexity proves this on [0,π/2]; on [π/2,π] the residual is concave so the endpoint residuals suffice. The residual at π decreases with u and at π/4 is 1+sqrt(2)/2−3π sqrt(2)/8>0. Summing tangents proves the bound for every q. Equal increments along a shortest sphere geodesic for an axis-aligning initial q attain it. Minimizing the entire seam may cost more; the attaining configuration need not minimize even a neighboring cycle.

## Relative axes: individual trace agreement can miss a positive mismatch

For a closed walk with repeated edges the same lower bound holds on plaquette defects **counted with multiplicity** (the transported chain proof of the lower bound does not require independence). Therefore for a family of walks with nonnegative weights w_C, whose traversal load on each unoriented edge is at most one, sum the corresponding w_C m_C[1−cos(δ_C/m_C)] to get a rigorous lower bound on the original full seam action. Both sets of loop traces are independently gauge invariant. This tests *mixed words*, not just the marginal distribution of single-loop traces.

Example: choose two distinct square cycles with only their basepoint in common, which exist on opposite quadrants of a square plane. Set all horizontal edges to identity except a single edge of each square, assigning the corresponding oriented holonomies (i,j) below and (i,i) above. The two individual square mismatches vanish; each square alone has exactly zero minimum, with potentially different q at the common basepoint. But the product loop has (k,−1), angles (π/2,π), so its eight distinct edges cost at least 8[1−cos(π/16)]>0 for every q. The missing datum is the relative noncommuting orientation; neither global gauge conjugation nor unrestricted rough/nonabelian seam links absorb it. This is a fieldwise inequality for actual Wilson plaquettes, not an auxiliary update eigenvalue.

## Decisive limitation and next test

For identical planar fields, however rough or curved, A_e=B_e and q_x=1 makes **all** seam plaquettes flat, including every mixed word. In particular the quantized coherent Cartan flux from the prior cycle is common to both planes and remains invisible. The inequality controls relative changes, not common collective curvature. Even the best lower bound of this kind is a static bare action bound. It neither controls the normalized connected neutral tail nor turns holonomy mismatch into a vacuum-relative physical spectral lower threshold. Dividing the cost of a long loop by its length is unavoidable for the single loop, by the attaining geodesic. On rough physical loops neither a bare trace mismatch nor its absence can replace the matched normalized source. This rules out relying on a stack of such static difference bounds alone; the next attempt should probe the actual connected time evolution of a retained common-mode mark, not enlarge the family of mismatch certificates.

[Exact quaternion fixture](verify-wilson-two-plane-holonomy-mismatch-2026-12-18.mjs) verifies composition, plaquette cost, separate conjugacy and the product-word obstruction (39,268 integer assertions). Independent algebra check: cyclic invariance of the scalar part gives the cost identity directly, while the mixed-word lower bound also follows because conjugation of k stays pure imaginary and −1 is central, so the endpoint angle is π/2 for every q. [Prior-work comparison](manuscript-partial-color/PAPER-I-CONNECTION-MISMATCH-PRIORITY-2026-12-18.md).
