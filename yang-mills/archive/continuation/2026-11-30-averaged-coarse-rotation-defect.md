# Weak-coupling decay of the one-step rotation defect under the actual Wilson law

Research only, isotropic SU(2) Wilson on a four-dimensional periodic cubic lattice, one blocking step. This combines the [arbitrary-exterior commutator estimate](2026-11-30-coarse-rotation-commutator-defect.md) with an elementary weak-coupling energy bound. It gives a vanishing *averaged weak defect for fixed local coarse tests*, not a pointwise conditional result, a multiscale estimate, or an estimate at fixed physical smearing.

1. Write E=sum_p (1-Re tr U_p/2) and Z(beta)=E_Haar exp(-beta E). There are 4L^4 links and 6L^4 plaquettes. Constrain every link to a geodesic identity ball of radius beta^(-1/2) for beta>=2. Its SU(2) Haar mass is bounded below by c beta^(-3/2); the triangle inequality puts every plaquette within 4 beta^(-1/2), so beta E <= K L^4 on this event. Hence -log Z(beta) <= K' L^4 (1+log beta). The derivative of log Z is minus the mean total energy, which decreases in beta by the variance identity. Integrating on [beta/2,beta] and using Z(beta/2)<=1 gives mean total energy <=2[-log Z(beta)]/beta. Translation and axis symmetry now bound each individual mean defect energy by K'' (1+log beta)/beta uniformly in L. This elementary estimate is weaker than a sharp plaquette asymptotic; related weak-coupling free-energy bounds are in [Chatterjee](https://arxiv.org/abs/1602.01222), using a different gauge group there.

2. In the [private-link setup, §12.6](https://hexagonmath.org/pdf/2610.00341v5), each frozen u_a is an internal block edge in tree gauge, not a long path or a free boundary variable. Before tree gauge its value at the block root is the holonomy around the root-tree path to its tail, the link itself, and the reverse tree path from its head. Cancelling the common initial tree segment leaves a conjugate of a closed word of at most 16 edges in the elementary 4-cube. Sort the coordinate steps of this word by axis using adjacent swaps of distinct axes, each a single elementary plaquette deformation. These swaps remain in the cube, since the two different coordinate changes do not alter their admissibility in either order. Cancel backtracks after sorting; the sum of displacements in each axis is zero. Unitary invariance and telescoping show |u_a-I| <= the sum of |U_p-I| over at most 120 such moves (counting multiplicity). The squared Frobenius plaquette distance equals 4(1-Re tr U_p/2); Cauchy–Schwarz and step 1 give
     
    E_Wilson |u_a-I|² <= K (1+log beta)/beta.
     
The same is true of the w_a at the opposite root. The norm estimate is gauge invariant. The tree-coordinate change only uses frozen links and does not sweep additional Wilson variables.

3. For each group choose a frozen-frame control X_i with |X_i|<=a_i pointwise for deterministic a_i, and allow the coarse test f to use a uniformly bounded frozen-frame parameter provided its coordinate Lipschitz constants L_i are bounded deterministically. The commutator obeys |[u_ia,X_i]|<=2 a_i |u_ia-I|. Average the earlier conditional defect inequality over the actual Gibbs exterior:
     
    | E[D f] + sqrt(beta) E[f T] |
       <= K sqrt((1+log beta)/beta) sum_i L_i a_i,
    T = sqrt(beta) E[V A | C, exterior].
     
The projected T retains its volume-independent subGaussian estimate because it holds for each fixed exterior, with deterministic norm bounds on the controls. If f depends only on C (and a fixed coarse frame), the T term may equivalently use its further conditional projection E[T | C], by the tower property. Thus the pairing against any fixed finitely-supported test is close to the zero-defect score pairing without requiring a globally flat field or a common exact centralizer. This controls only a weak integration-by-parts error; an actual output density derivative in unrestricted directions has not been bounded in norm.

No independence between nearby plaquettes or rare-event omission was used. The bound grows with the weighted support sum and carries no spatial cancellation. It cannot be inserted unchanged into a fixed-physical-scale continuum limit, and it does not generalize the Wilson energy estimate to an effective action after blocking.
