# Actual Wilson charged midpoint moment Ward, and sharp three-channel obstruction
2026-12-30 06:00 UTC. Original compact SU(2) Hamiltonian H=T+V with T=−Δ/(2κ), V=κΣ_p(1−ReTr U_p/2); N_p spatial plaquettes, periodic nondegenerate lattice L≥3. Root derivation independently checked by internal referee. Actual first mixed charged moment, not positivity of signed off-diagonals or a mass-gap bound.

## Exact Wilson operator identity, not only vacuum expectation
On smooth physical vectors X_e=−κ^-1∇_e, Y_e=κ^-1∇_e V, shifted charged complement A_e as 05:30, A_e X_e−X_e D=Y_e where D=H−E0. In Haar Hilbert space X_e*=κ^-1 div_e. Therefore X_e*Y_e+Y_e*X_e=κ^-2 Δ_e V as multiplication: the two first derivative terms cancel exactly. Define M0=ΣX_e*X_e=2T/κ and M1=ΣX_e*A_e X_e−{D,M0}/2 (form on smooth core). Then
 M1=(1/(2κ²)) Δ_total V
    =(6/κ²)(κ N_p−V)
    =(6/κ²)(κ N_p−E0−D)+(3/κ)M0.
The factor 12 is exact: fundamental SU(2) round spherical harmonics degree1 have Δ eigenvalue −3 on each of the four independent links of a plaquette. No transfer/electric label identified with neutral external energy. For any actual physical eigenvectors i,j, E_c=(E_i+E_j)/2 and signed/complex charged spectral cross measure ν_ij(dE)=Σ_e〈X_e i,1_{A_e∈dE} X_e j〉,
 ∫(E−E_c) ν_ij(dE)=(3/κ)∫ν_ij(dE) for i≠j.
The diagonal has the explicit nonzero energy/contact term above, so diagonal native annulus does not imply the offdiagonal measure is positive. This is stronger than the vacuum diagonal expectation used in the 05:30 annulus. Independent referee verified the exact signs and constants.

For x=E−E_c>0 in the low physical band and c=3/κ, the exact identity
 x^-2 = c^-2−2c^-3(x−c)+ (x−c)^2(2x+c)/(c³x²)
removes the linear term in the offdiag sum. Thus M_{−2,ij}=c^-2 M0_ij + ∫K_c(x)ν_ij(dE), K_c nonnegative as a function but ν_ij signed. The midpoint O4 kernel in X variables is x^-2−(ω²/4)x^-4, ω=E_i−E_j; the latter higher-power term is already paid by 05:45. O2=M0−(ω²/4)M_{−2} exactly. A scalar c^-2 M0 factor in the surviving term is relative O((κω)²) and can be moved to the full signed source on the low band. The actual missing contribution is the **signed Ward-centered charged variance kernel**, not its first moment. No claim of nonnegative or small interference; K grows at native E and is not controlled by the first moment. Higher polynomial identities, also checked: M2=ΣY*Y+[D,[D,M0]]/4, M3=ΣY*AY−{D,ΣY*Y}/2+[D,[D,M1]]/4. They involve true force-square and its charged energy, not scalar multiples of M0.

## Exact three-charge-channel countercontrol retaining the entire Ward identity
This is a finite abstract positive-block model, not actual cubic compact Wilson geometry. Stronger than 05:45 two-channel control: it retains the FULL diagonal and offdiagonal displayed operator Ward, an O(1) vacuum energy per unit, controlled native intermediate annulus, and charge block positivity, but leading O2 pole is identically zero and J inverse-fifth diverges.

D=diag(0,λ), κ≥4, 0<λ≤1/16, A=diag(8,12,16), D_Q=A−1/(2κ), d=3/(2κ), E0=2 and N_p=1. Write x_i=a_i−λ/2, c=3/κ, ℓ_i=x_i−c, c_i=1−λ²/(4x_i²), z=c_vec×ℓ. Columns X0=√u(1,1,1), X1=√v z, with
 u=6(κ−E0)/(κ² Σ_i(a_i−c)),
 v=6(κ−E0−λ)/(κ² Σ_i(a_i−λ−c) z_i²).
All denominators positive; z nonzero by distinct a. Set Y=AX−XD, T=κ X*X/2, V=D+E0−T. For M0=X*X, M1=X*AX−{D,M0}/2, both diagonal identities follow from u,v; off-diagonal z·ℓ=0 gives M1_10=c M0_10. Thus the exact full operator Ward holds. Since a_i−λ−c>7, Tr M0<12/(7κ); Schur ||X*D_Q^-1 X||≤Tr M0/(8−1/(2κ))<d, so charged block [[D+d,X*],[X,D_Q]] positive. T norm<6/7 and V positive. Native annulus is fixed and Schur inverse budget holds. The finite model is constructible without a hidden singular matrix element, though it is deliberately not a literal Wilson plaquette Hamiltonian.

O2_10=√(uv) z·c_vec=0 identically. Yet z·c_vec=0 also gives Σz_i=λ²/4 Σz_i/x_i². At λ→0, z→(4,−8,4) and Σ z_i/a_i²>0 by strict convexity (equally spaced a). u,v have finite positive limits for fixed κ (κu,κv also have positive limits as κ→∞). Therefore J_10=−κ√(uv)Σz_i has nonzero λ² coefficient, and λ^-5|J_10|² diverges as C/λ. O4 has nonzero offdiag limit. Taking λ=e^(−κ²) preserves this obstruction even at logarithmic path; copying independent sites preserves homogeneous root spectral convention. This is an exact falsification of any proposal using only charge positivity, native annulus, leading O2 suppression, and this full magnetic Laplacian moment identity to drop O4 or infer inverse5. No counterexample to actual Wilson Yang–Mills. Actual force-square and collective neutral dynamics must enter. Root exact rational verification 342 positive block/moment/divergence fixtures and 216 centered reciprocal identities.
