# Paper II additive independence of deep fixed pure jet and mixed multiple-jet quotient sectors
2026-12-30 10:00 UTC. Independent Track B and root exact inequality replay. First actual ADDITIVE theorem joining previously proved standalone q²/32 sector to a new compatible mixed-u sector. Combined dimension 11/288 q²+O(q), not additive to prior cubic domain.

## 1. Source families and spectator separation
Use n=8q+h,m=n−q,r=q+1,E=n−3r,N=n+r,N′=n+3r, C=floor(q/2)−3,m0=m−C,Ksrc=2m0−N,K0′=2m0−N′, h0..7,q≥128. Retain EVERY class of 09:30 fixed pure-u quotient-compatible sector: u_f=floor(13q/4) actual ε order, e=u_f mod2, M_f=floor(q/4)−4, central pair j≤M_f and magnetic m_in=0..j, complete local canonical J range. Dimension (M_f+1)(M_f+2)/2 ~q²/32.
New mixed compatible family:
 a0=floor(u_f/2)+1, T=floor(q/12)−2,
 M_m=M_f−T−4, H=floor(M_m/2),
 a=a0..a0+T, l=0..H,
 source pure ε=2(a+l)+e, raw reduced pair polynomial [XZ]^(q−M_m) X0^M_m Z0^(2l)Z1^(M_m−2l), m_in=2l.
Relative parity e of the chart retained. All actual allowed source J for anchors≤M_m satisfy local automatic and pure centered free conditions (same 09:45 endpoint bounds; 2(a+l)+e≈3.25q..3.6q; precise extremes checked). Spectator Y magnetic weight y=2a+e−N/2, strictly >u_f−N/2, which is maximum fixed sector spectator weight because m_in≥0. Thus source and target raw spectator subspaces disjoint, but cannot rely on disjointness until actual low-spin quotient projection recovers both simultaneously.

## 2. Joint target free projection with truncated supports
Common target pure ε orders u′=2t+e, t=3q..3q+H. d=u′−u_f−r≥1.75q−1. At every t, fixed sector output magnetic ∈[d,d+M_f], k≤3r+M_f. Mixed sector output m=d−2−2(a−a0), support of T+1 positions below d, k≤3r+M_m (since factor reduction), min d−2(T+1)>0. At fixed output anchor k, actual support truncated by |m|≤k, so fixed count n_f≤max(0,min(M_f+1,k−d+1)), mixed count n_m≤T+1 and ZERO for k>3r+M_m. For k<d only mixed, k≥d−2(T+1) if present.
Select target low J′≤K0′−2 as previous, lowest from L0=max(|2k−E|,|ω|), ω=2u′−N′ positive. Upper 2k+E above K0′−2. Count B=(K0′−L0)/2=min(b_mag,b_low,b_high), exact parity matched, where
 b_mag=m0−u′≥q/2−M_m+2;
 b_low=(K0′−E)/2+k≥k−1.5q+3;
 b_high=(K0′+E)/2−k.
If k<d, b_low≥d−2(T+1)−1.5q+3≥q/4−2T≥T+1 since T≤q/12−2. If k≥d, union count≤k−d+T+2; b_low enough because d−1.5q−T+1>0. If k≤3r+M_m, b_high≥q/2−M_m−3≥M_f+T+2 using M_m=M_f−T−4, M_f≤q/4−4. If k>mixed max, only fixed coords, b_high≥q/2−M_f−3≥M_f+1. b_mag covers full union similarly. Thus **B≥n_f+n_m** at every actual target support, not crude global interval width. Compound PF of lowest-spin eigenvectors detects arbitrary subset of ≤B magnetic positions (strict minors), so disjoint support sets jointly recovered. All these target coefficients free: a′=0 at J′≤K0′−2, u′<m0 and |ω|≤J′, no pivot spillover from earlier/later jets; locally automatic source high-spin branch excluded by prior theorem. Consequently vanishing actual quotient implies all raw output coordinates at each t are zero for both sectors jointly. Only now use disjoint Y to separate.

## 3. Separate recovered raw blocks, exact rank
At t=3q, fixed sector u′=6q+e is exactly earlier 09:30 fixed-u proof, single shift s=(u′−u_f)/2; fixed raw injection per Y/pair magnetic proves fixed source zero. For mixed family each a separately (all raw outputs recovered) use reduced pair degree M_m, actual determinant exponent m′=n−M_m, fixed-i,A mixed PF as 09:45 with A=floor(E/2)≤E−M_m, i=0. Source η u=a+l and target t=3q+l, s0=3q−a within [0,2r], choose p0 floor(s0/2), p′0=s0−p0 both≤r; output B=n+2a−2r−2t−A valid, intermediate b=B+r+2p′0 within[0,n]. Common shift witnesses strict mixed rank (offdiagonal u interactions included). Thus each mixed source zero. This proves actual additive independence of these two whole deep-sector images AFTER target leaf quotient, not just pre-quotient raw spectator disjointness.

Dimension:
 (M_f+1)(M_f+2)/2 + (T+1)(H+1)
 = q²/32 + q²/144 +O(q)
 = **11/288 q²+O(q)**.
Extra q²/144 achieved by reducing mixed degree enough to make joint leaf recovery, retains entire q²/32 old. Root 1,056 q,h cases (128..256 and512/1024/4096, all h) and 4,589,352 exact integer capacity/endpoint tests incl all t/k for q≤256, extremes for larger; worker 7,176 q,h cases q128..1024. Analytic inequalities above, not numerical asymptotic. q128,h0 total516 (435+81), q4096,h0 total636991.

## 4. Genuine limit on adding previous cubic domain and attribution
This is NOT yet additive to old coherent19591/8640 q³ construction. Prior progressive V magnetic support and D+M(D)≤2q imply pure-centered source Y weight≥Ksrc/2−2q>0, while deep sectors negative Y. Although raw spectator ranges disjoint, low-spin quotient may project old allowed magnetic interval surjectively onto same B rows (compound PF if ≥B coords). No actual old image overlap/independence conclusion from raw disjointness; need prove actual restrictions on old image or use other leaf rows/target valuations. Do not count any overlap as new cubic gain.

Classical PF factor proof attributed: Albert Edrei, [Proof of a conjecture of Schoenberg on the generating function of a totally positive sequence](https://doi.org/10.4153/CJM-1953-010-3), Canadian J. Math. 5 (1953), 86–94, p86 Definition 1 and displayed product (4), converse p94. Primary full PDF inspected by worker. He credits Schoenberg sufficiency for product generating function of nonnegative parameters; finite real-negative-root coefficient PF→Toeplitz TN is a classical special case, not novel. Our fixed-i,A factorial specialization and actual SU2 leaf quotient mixed spectator/target proof are separate additional hypotheses/claims not established by scalar Toeplitz theorem. Originality of assembled quotient result still unconfirmed; no publication/priority claim. Frozen manuscript unchanged; readiness B. No complete13-cut or cubic addition yet. Internal verification only.
