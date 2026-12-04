# Zero-spatial-momentum Maxwell rectangle spectrum and a sharp mixed-source obstruction

December 4, 2026. Track A/D1 negative control. Base 716b5c9550ab857a7f6c7bc1da2189c5539bfa4e. This extends [the retained rectangle's pointwise Maxwell spectrum](2026-12-04-maxwell-rectangle-retained-soft-spectrum.md) to zero spatial momentum, which is the relevant distinction when a source is spatially averaged. This is an infinite-volume, zero-temperature, unit-lattice-spacing, one-color Gaussian comparator, not the interacting Wilson law. The Fourier and Wick machinery is classical. No novelty or independent-referee claim.

## Exact projection and spatial sum
Use the exact-curl Gaussian law and private-link contact subtraction from the cited report. Let F be the xy spatial curvature, L its one-step x difference, W its retained exterior linear mark after projecting out the private-link curl. At integer temporal separation t>=2 the contact identities hold at EVERY spatial displacement: the private-link incidence stars at the two times are disjoint and neither intersects the opposite spatial mark. Thus the separated mixed square covariances of A=:F²:/2 and B=:W²:/2 equal those of A and :L²:/2, as does the B self-pair. Colons mean subtraction of the relevant Gaussian variance. No cross-time contact is included. The B representative is the ordinary spatial slice difference square; no equality of the finite-period thermal Bohr measures follows.

Let p in [-pi,pi]^3, q_i=2 sin(p_i/2), r=|q|, E=2 asinh(r/2), and a(p)=(q_x²+q_y²)/(2 sinh E). The linear spatial-curl covariance at time t has Fourier transform a(p)e^(-tE). Its difference has multiplier d(p) with |d|²=q_x². Wick and Parseval give the spatial SUM over Z³ of the centered connected covariance at t>=2, for the A,A; A,B; B,B channels respectively:
    
    C_k(t)=1/2 integral d³p/(2pi)³ a(p)² q_x^(2k) exp(-2t E), k=0,1,2.

All spatial sums converge absolutely: the linear covariance is square summable and the Wick products are absolutely summable by Cauchy-Schwarz. This is per-unit-spatial-volume zero-momentum normalization, not the unnormalized infinite-volume integrated operator norm. The off-diagonal Wick pairing retains the modulus-square of the difference multiplier and is nonnegative. In particular the spectral matrix is the integral of the positive outer product (1,q_x²)(1,q_x²)^T with common nonnegative measure a²/2 times the momentum measure. Spatial integration does not preserve the pointwise t^-12 exponent.

## Low-energy spectral matrix

Write omega=2E, the two-photon energy at total spatial momentum zero. At small omega, q=r n with n on S², r=2 sinh(omega/4)=omega/2+O(omega³). The change from p to q has Jacobian product_i(1-q_i²/4)^(-1/2)=1+O(r²) uniformly in angle. Also sinh E=r cosh(E/2), and dr/domega=cosh(omega/4)/2. Thus the density of C_k's Laplace measure has leading coefficient

    rho_k(omega) = omega^(4+2k)/(16 pi² 2^(5+2k))
                     * E_S²[n_x^(2k)(n_x²+n_y²)²]
                     + O(omega^(6+2k)).

Indeed a²/2=r²(n_x²+n_y²)²/(8 cosh²(E/2)); the spherical radial factor is r² dr/(2pi²) after averaging over angle. The exact angular means are 8/15, 8/35, 16/105 for k=0,1,2. Hence

    rho_AA = omega^4/(960 pi²) + O(omega^6)
    rho_AB = omega^6/(8960 pi²) + O(omega^8)
    rho_BB = omega^8/(53760 pi²) + O(omega^10).

The energy support is bounded above at this unit lattice regulator. Its total mass is finite, and the portion away from zero is exponentially suppressed in t. Integration against exp(-t omega) gives C_0 ~ 1/(40 pi² t^5), C_1 ~ 9/(112 pi² t^7), C_2 ~ 3/(4 pi² t^9); the respective errors are O(t^-7), O(t^-9), O(t^-11). In particular the spatially summed retained square has finite inverse-energy moments of orders below 9, and its order-9 moment diverges logarithmically. The inverse-seven moment of THIS vacuum energy measure is finite. The measure still has support arbitrarily close to zero. The corresponding earlier pointwise threshold was 12. Do not identify this comparator energy measure with the native invariant-mass trace measure without the program's missing normalization and spectral correspondence.

## Sharp failure of a scalar cancellation

At each sufficiently small positive omega the two-channel spectral density matrix is positive. Even allowing a different real scalar c(omega) at every frequency, the minimum density of B-c(omega)A is the Schur complement rho_BB-rho_AB²/rho_AA. The limiting squared correlation coefficient is

    lim_(omega↓0) rho_AB²/(rho_AA rho_BB) = 9/14.

Consequently the optimal scalar subtraction leaves a fraction 5/14 of the B leading soft density:
    
    inf_c rho_(B-cA)(omega) = omega^8/(150528 pi²) + O(omega^10).

The optimal coefficient is rho_AB/rho_AA=(3/28)omega²+O(omega^4). This frequency-dependent optimization is a deliberately more permissive algebraic test than subtracting a constant multiple of A or a fixed lattice difference; it is not asserted to be an admissible local source redefinition. The residual remains gapless because the angular dependence of the differentiated curvature square cannot be represented by a single scalar times the undifferentiated curvature square. This excludes a scalar cancellation argument relying only on this Gaussian kinematic structure, not a cancellation with all possible operators or with actual non-Abelian dynamics. The result also makes precise why a finite inverse moment does not imply a mass threshold. Three independent colors multiply all densities by three and leave the ratio unchanged.

## Executed check
The following Python 3 exact rational calculations and independent spherical floating-point quadrature were executed in the working container. They test the leading angular constants, radial factors and Schur ratio, not the full lattice integral or actual Wilson dynamics.

```python
from fractions import Fraction as Q
from math import prod,factorial
def df(n):return prod(range(n,0,-2))
def mom(a,b,c):return Q(df(2*a-1)*df(2*b-1)*df(2*c-1),df(2*(a+b+c)+1))
A=[sum((Q(w)*mom(k+i,j,0) for i,j,w in [(2,0,1),(1,1,2),(0,2,1)]),Q(0)) for k in range(3)]
C=[v/Q(16*2**(5+2*k)) for k,v in enumerate(A)]
print('angular',A,'density coefficients times pi²',C)
print('correlation constants',[c*factorial(4+2*k) for k,c in enumerate(C)])
print('correlation squared',C[1]**2/(C[0]*C[2]))
assert A==[Q(8,15),Q(8,35),Q(16,105)]
assert C==[Q(1,960),Q(1,8960),Q(1,53760)]
assert C[1]**2/(C[0]*C[2])==Q(9,14)
import numpy as np
from numpy.polynomial.legendre import leggauss
u,w=leggauss(12);phi=np.arange(32)*2*np.pi/32
x=np.sqrt(1-u[:,None]**2)*np.cos(phi);y=np.sqrt(1-u[:,None]**2)*np.sin(phi)
for k in range(3):
 v=np.sum(w[:,None]*x**(2*k)*(x*x+y*y)**2)/64
 assert abs(v-float(A[k]))<1e-14
 print(k,v)
```

Output: angular [8/15,8/35,16/105]; density coefficients times pi² [1/960,1/8960,1/53760]; correlation constants [1/40,9/112,3/4]; squared correlation 9/14. Quadrature: 0.533333333333333, 0.22857142857142843, 0.15238095238095228. All assertions passed. The residual coefficient follows by multiplying 1/53760 by 5/14; no numerical interval certification or independent referee.

## Decision

A quantitative, spatially summed gapless control replaces the pointwise exponent for this normalization. A scalar undifferentiated-channel subtraction cannot eliminate even this comparator's soft continuum. The finite inverse-seven moment here is not a physical gap and does not establish the native inverse moment. Next require genuine interacting source-weighted suppression on the original Wilson measure, including the full signed normalization and vacuum/period order. No full Wilson simulation, mass-gap proof, publication, outreach, or Phase 15 authorization. Preserve frozen manuscript, prior register, Calvin receipt, approved application and main.
