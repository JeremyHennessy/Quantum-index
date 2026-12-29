# Actual coherent low-band exclusion of small private electric/partial-color sectors

20:15 UTC cycle, base 40c126f58abbefec809880b884859de7232f525a. Original compact SU(2) continuous-native-time Wilson Hamiltonian Hκ, true unique vacuum and Pδ=1_[0,δ](Hκ−E0), finite periodic nondegenerate compatible volume. This uses 19:45 actual exponential whole-band bound, not an independent Wilson midpoint thermal law. Distinguish from frozen Paper I native isotropic positive transfer result.

## 1. Private individual link cap

Let m distinct plaquettes S={p_j}, each has a distinct link e_j appearing once in p_j and absent all other selected p_i (private links; other portions may overlap). Cap link irrep highest weights n≤K on all e_j by product central Peter–Weyl projection P_cap. Under product normalized Haar, conditional on all other links, the e_j group variables independently Haar before wavefunction weighting; each p_j holonomy is a left/right translate or inverse of its own variable.

Single-link capped space reproducing kernel diagonal d_K=Σ_{n=0}^K(n+1)^2 (orthonormal basis sqrt(n+1) D^n_ab, unitarity). For any unit ψ in joint P_cap and fixed exterior x, tensor evaluation Cauchy gives
 |ψ(u_A,x)|² <= d_K^m ∫|ψ(v_A,x)|² dv_A
a.e. in x, all u_A for the fiber representative. Does not presume ψ factorized or independent exterior. Let E={V_S=κΣ_S h_p≤b m}, b≥1 and b≤κ. Haar probability of E conditionally on x bounded by Chernoff λ=κ/b:
 Haar_A(E|x) <= e^m (∫_SU2 exp(−λ h) dg)^m <= [C (b/κ)^(3/2)]^m.
Last exact compact radial bound uses sin²θ Haar and h=1−cosθ≥cθ² on [0,π], λ≥1. Thus
 ||1_E P_cap||² <= [C d_K (b/κ)^(3/2)]^m.
On other side, actual 19:45 exponential multiplier for q=1_S with EV_q≤Cm, S2=S1=m, Q=1, η bounded gives ||1_{E^c}Pδ||²<= exp(2δ−c b m) for b≥C0 (fixed s Chernoff, threshold above uniform per-mark energy). Split P_cap Pδ over E and E^c and take norms:
 **||P_cap Pδ|| <= [C d_K(b/κ)^(3/2)]^(m/2) + exp(δ−c b m/2).**
This is actual whole low band, arbitrary superposition, no rank or exterior independence, not just diagonal eigenstate probability. Gauge projection commutes with individual link Casimir caps; hence physical restriction is legitimate. In particular K≤κ^(1/2−α), 0<α≤1/2, choose b~α log κ (large κ, b≤κ). d_K≤Cκ^(3/2−3α), so both terms decay polynomially in κ PER selected mark, exponentially in m log κ for bounded δ. Or K≤c0 sqrtκ with c0 sufficiently small, choose fixed b≥C0 and both bases <1 (with e^δ factor). No assertion about retaining every low link label unconditionally or general overlapping subsets.

## 2. Private partial-color actions, not only individual link labels

At selected distinct sites j, choose a specified proper subset of incident half-links and rotate only these by g_j∈SU2 (left on outgoing, right inverse on incoming). Actions commute across sites even on shared links (left/right commute), preserve product Haar, and central irrep cap P_j commutes with full gauge action by conjugation covariance at that site; joint ∏ P_j projects onto those caps and respects full Gauss invariance. Require each j has one marked elementary plaquette p_j through its site where exactly one of the two incident half-links in that face is rotated at j and NO other selected action acts on any link of that marked plaquette. This is a concrete private-face geometry, not a claim about arbitrary simultaneous noncommuting cuts at same vertex.

For almost every U and ψ in joint cap, the orbit function g↦ψ(R_g U) on SU2^m has each PW highest weight ≤K. One rigorous L² argument: map ψ→f(U,g)=ψ(R_gU) is isometry into L²(Haar_U×Haar_g); the central projection in each g variable equals that on ψ by invariance of group characters and left/right multiplication. Fiber evaluation bound follows for a.e. U by projected finite-dimensional PW expansion. Average Haar and g in ||1_E ψ||², then Cauchy in g fiber:
 ∫ dU ∫dg 1_E(R_gU)|ψ(R_gU)|²
 ≤d_K^m ∫dU [∫dg 1_E(R_gU)] ∫dh |ψ(R_h U)|².
For fixed U, in marked plaquette p_j group g_j enters once as a translate (or inverse; trace cyclic invariant), other g_i absent. Hence those h_pj under g Haar independent uniform trace law. Same Chernoff bound uniformly U, and ∫dU∫dh |ψ|²=1. Thus identical cap-vs-actual-band inequality for proper-subset colors with these private faces, not merely individual link caps. Even if orbit stabilizer nontrivial, measure-preserving group averaging and PW argument remain valid; no unproved gauge fixing or density disintegration.

This makes an actual continuous-time Hamiltonian counterpart of the private marked color exclusion, using actual low-band concentration at weak κ rather than finite-period isotropic midpoint weights. It supplies no common physical spectral threshold; large proper-color or broad neutral survivors remain. Same two-state latent phase could pass individual cap exclusions. Scalar magnetic source conditional means are not thereby suppressed. No claim worldwide originality, prior Paper I and prior actual local rare-color inequalities credited.

## 3. Exact resonant motif subspace genuinely excluded at low physical energies

For packed resonant motifs in companion proof there exist J~cN unused disjoint plaquettes; every vector in motif span is independent of their link variables and has n=0 on each private link. Thus apply K=0 and m=J above: ||P_motif Pδ||≤exp(−cJ logκ)+exp(δ−c'J logκ), constants after sufficiently large κ. Actual low vacuum-relative band suppression of this *specific extensive hot electric resonant subspace*, independent of 2^M dimension. This is stronger than inferring exclusion from high bare energy expectation alone, which would be invalid under coherent mixing. It does not exclude arbitrary vectors in entire electric shell with all links occupied, nor the surviving broad Wigner recoupled high-color sectors. Original magnetic coupling can remain strong in those sectors. No physically normalized stress inverse moment or gap follows.
