# Paper II uniform cap-dependent two-parity coupled mixed-sector rank
2026-12-30 10:30 UTC. Independent Track B theorem with root exact arithmetic. New inductive negative-endpoint recovery needs only U+1 target jets rather than U+floor(M/2)+1 and permits a substantially larger whole magnetic strip. Uniform moving cap and both parities give genuine cubic gains, not a new bound on the strongest global rank.

## 1. Parameters and source domain
n=8q+h, h=0..7, q≥128, r=q+1,m=n−q,E=n−3r,N=n+r,N′=n+3r. For EVERY integer 0≤C≤floor(q/2)−3 set cap m0=m−C, p=q−C, K=2m0−N′,
 M=floor(2p/5)−8, U=floor(p/6)−4, L=floor(2p/15)−4,
 u0=ceil((2q+2C+M+2)/2), umax=u0+U, t0=ceil((13q+4C)/5), W=r+U, vmax=umax+r.
For each parity e=0,1 and u=u0..umax choose exact centered source pure ε order 2u+e and ALL reduced monomial pair coefficients [XZ]^(q−M) X0^(M−i)X1^i Z0^(M−j)Z1^j with i,j∈[0,M], |M−i−j|≤L. Source Y weight y=2u+e−N/2−(M−i−j). Pair anchors≤M, hence J∈[E−2M,E+2M] within locally automatic band (Jmax≤5.8q+h−19). With c=(N−J)/2, Lraw=2u+e−c and a=max(0,J−(m0−c)+1), require 2a≤Lraw≤min(J,m0−c−1). Here Lraw≥2C, and when a>0 Lraw−2a≥2u+e+2m0−2−(3N+Jmax)/2≥0 by defining 2u0≥2q+2C+M+2. Upper slot bounds follow 2umax+e≤2q+2C+M+4+2U<min(m0,n−r−M). Spectator y within ±E/2: lower y+E/2≥2C+M−L≥0, upper from 2C+M+2U+L≤2C+13p/15. These are actual pure free representatives as established 09:00, not a leading-term approximation.

## 2. Actual target quotient joint recovery
Use ONLY t=t0..t0+U, target ε order 2t+e<m0 (upper ≤(83q+19C)/15−5). Pair output magnetic support [dmin,dmax] with dmin=2(t−umax)−r−L,dmax=2(t−u0)−r+L, truncated by k at actual anchor k≤3r+M. dmin≥4q/3+7C/15+15>q+C+1, hence positive. Total span size≤2U+2L+1≤3p/5−15. Actual low J′ quotient rows from max(|2k−E|,|ω|), ω=4t+2e−N′, through K−2; E+2k≥K−2 and parity matches. The slot a′=0, order<cap => free and quotient zero forces all these low-spin rows zero without pivot spillover. Count
 B=min(k−q−C,4q+h−C−3−k,(K−|ω|)/2).
First term≥k−dmin+1, second≥q+h−C−6−M≥3p/5+2. Using t0 bounds and 4U≤2p/3−16:
 −3q/5+16C/5−h−3≤ω≤q/15+38C/15−h−13,
so B_mag≥min(6q/5+3C/5−3,22q/15−34C/15+h+5)>3p/5. Thus B≥min(k,dmax)−dmin+1 on EVERY actually occupied anchor. Prior strict compound PF of lowest-spin CG/Jacobi rows recovers all raw magnetic coefficients together after quotient. Only then separate Λ=i+j+2u (Y=Λ+e−M−N/2).
 
## 3. Full factorial interpolation retained
Write m′=n−M, F=i+j, raw output A+B=S=m′+Λ−2r−2t. As in 10:15, v=u+first derivative allocation, a=A+r+2(v−u), b_v=B+r+2(t−v), a+b_v=m′+F. Factor common row/column signs, denominators and m′!, then use a!(n−a)! binom(m′,a−i)=m′!(a)↓i(n−a)↓(M−i). Let b=b_vmax and k=vmax−v, then b_v=b+2k, k between0,W. Divide by b!(n−b−2W)!, yielding P_k(b)=(b+1)↑(2k)(n−b−2W+1)↑(2W−2k). Polynomial row degree≤M+2W. Same formulas for both e since common ε^e spectator cancels. The strip confines Λ to [2u0+M−L,2umax+M+L]. Hence
 S_min≥(14q+2C)/5+M−L−2U−2+h≥M+2r+2U
(using L+4U≤4p/5−20),
 S_max≤(14q+2C)/5+M+2U+L+h+2<E.
Rows A=0..S give at least M+2W+1 distinct consecutive b, b_min≥0, b_max+2W≤n+2U+L−r<n. Nonzero derivative allocations have a,b_v valid integers; factorial products with out-of-range bracket binomial vanish correctly. Thus each target tested t, fixed Λ, yields zero entire polynomial in b if actual quotient output vanishes, not merely many vanishing coefficients.
 Define P_u(z)=Σ_i s_(u,i)(m′+F+z)↓i(n−m′−F−z)↓(M−i), H_v(z)=Σ_u binom(r,v−u)P_u(z), degree≤M. At b=−l, l=1..2U+M+1:
 Σ_(0≤k<l/2) binom(r,t−vmax+k) P_k(−l) H_(vmax−k)(l−2k)=0.
All shown P_k factors nonzero, others vanish by rising factorial. Unlike prior 10:15, K_l=floor((l−1)/2) can exceed U but there are only U+1 actual t samples. The following induction is the new decisive recovery.

## 4. Inductive endpoint inversion with fewer target jets
Induct on l from1 to2U+M+1. For each active k>U, z=l−2k>0; for every j=0..U, l′=2j+z<l, so prior induction already proves H_(vmax−j)(z)=0. The matrix of binom(r,v−u) for v=u+r, u decreasing, is triangular with diagonal1. Therefore every P_u(z)=0 for this z, hence H_(vmax−k)(z)=0 even when k>U. Discard these already recovered terms. Remaining k=0..min(U,K_l). Use just first min(U,K_l)+1 t rows of t0..t0+U. Ordered consecutive binomial Toeplitz strict minor (matching shift t0−vmax+kmax in [0,r], identical nonintersecting path schedule) invertible because
 t0−vmax≥7q/30+C/6+5, t0−vmax+U<r.
This proves H_(vmax−k)(l−2k)=0 for all remaining active k, completing induction (empty large k when l small). At end for each k≤U, z=1..M+1, choose l=2k+z; H vanish at M+1 points, hence identically. The same triangular system recovers every P_u, and falling polynomial basis independent by evaluation a=0..M (diagonal i!(n−i)↓(M−i)>0). Thus all coefficients vanish, proving genuine injectivity in whole strip after actual quotient.

## 5. Both parities and justified rank
The centered swap a↔b corresponds to ε→−ε. T_X,T_Z add only even ε powers; literal and broadened leaf ideals invariant under reflection by exact centered Möbius quotient 09:00. Hence ε actual parities e=0,1 are inequivalent reflection eigenspaces (common bracket factor parity included in actual ε order), disjoint source and image. Thus rank at least
 **2(U+1)[(2L+1)(M+1)−L(L+1)] = (4/135)(q−C)^3+O(q²)** uniformly across caps.
C=0 yields 4q³/135 standalone in literal quotient. C=floor(q/2)−3 gives q³/270+O(q²) in broadened quotient, legitimately additive to previously proved R (17q³/16+O(q²)), because F(R) lies wholly in precisely this broadened root ideal, as 06:00/10:15, not just raw-disjoint. This more than eightfold increases the first mixed cubic gain q³/2400; it does not improve the strongest 19591/8640 cubic rank (cannot add to that image without a true quotient separator). Intermediate caps give the stated family where R at corresponding cap is known, but no additional additive rank claimed for unproved near-root sectors. Classical PF, interpolation and symmetry machinery credited, original scientific priority unresolved.
Independent worker exact 245,216 intermediate-cap parameter checks plus endpoint cases. Root 27,088 intermediate-cap/parity cases, 1,354,400 source, actual truncated target, factorial and shift checks. At q128 both-parity exact dim C=0 36,216, C=61 2,416. Additional independent endpoint-cap replay: 4,224 cap/parity cases, 1,910,280 exact assertions and six direct mod10007 evaluated-polynomial maps across both cap endpoints with 502 full columns (includes literal large 266-column block). Analytic all-grade uniform inequalities and induction prove theorem; finite arithmetic is reproducibility control. No full13 theorem, frozen manuscript changes, external publication or originality certification.
