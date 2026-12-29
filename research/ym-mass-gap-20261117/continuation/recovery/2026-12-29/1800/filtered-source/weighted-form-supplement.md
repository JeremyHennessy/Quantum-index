# Additive weighted telescoping identity for actual resolvent-multiplication source pressure

Same ground transform and G_j=η(D+η)^-1 G_{j-1}, G_0=F=(V-EV)/sqrt N, actual compact vacuum. Let u in form domain, complex allowed, all E against μ. Write A_j=E |u|² |grad G_j|², B_j=E G_j² |grad u|². Product D G_j²=2G_j DG_j−|grad G_j|² and weighted integration by parts give
 A_j=2 E |u|² G_j DG_j−E G_j grad|u|².grad G_j
    <=2 E |u|² G_j DG_j +2 sqrt(A_j B_j).
Young 2 sqrt(A B)<=A/2+2B implies Γ(G_j)[u]=A_j/2 <=2 E|u|² G_j DG_j+2 B_j. Exact DG_j=η(G_{j-1}−G_j) implies pointwise
 2 G_j DG_j <= η(G_{j-1}²−G_j²)
(subtract η(G_j−G_{j-1})²). Thus actual weighted form inequality
 Γ(G_j)[u]+η E |u|² G_j² <= η E|u|² G_{j-1}² +2 E G_j²|grad u|².
Summing j=1..r telescopes exactly:
 ∑_j Γ(G_j)[u]+η E|u|² G_r² <= η E|u|² F² +2 ∑_j E G_j²|grad u|².
This is genuinely weighted by arbitrary test u, not just vacuum expectation. It identifies required actual weighted kinetic source control; on u=1 only potential/source moment remains (insufficient for operator norm pressure).

A usable but still physically insufficient form improvement: deterministic V<=C κ N and EV<=CN yield F²=(V-EV)²/N<=C κ V+C N. Ground transform physical Hamiltonian H=D+E0 has V form <=H, E0<=CN. Therefore F²<=C κ(D+N) as form. Set M=||F||∞, sup ||G_j||∞<=M. Drop other nonnegative terms in telescope:
 Γ(G_r) <= (C ηκ+4r M²) D + C ηκ N I.
Real time primitive conjugation as main proof then log||S_s^{G_r}|| <= C s² ηκ N ∫g² for radius |s| ||g||∞ sqrt(C ηκ+4r M²)<=c. This removes one κ from worst potential scalar vs ηM²~ηκ²N, but weighted kinetic/radius still contains M²~κ² N and physical source budget unpaid. Do not infer weighted kinetic small from vacuum source moments.

Actual low-test-band potential graph estimate (not full pressure form): for ψ in operator domain untransformed H=K+V, K=-Δ_g/2,
 2 Re<Kψ,Vψ>=∫ V|gradψ|²−(1/2)∫(Δ_g V)|ψ|² >=−C N||ψ||²
since Δ_g V=12(P−W)<=CN. Therefore ||Vψ||²<=||Hψ||²+CN||ψ||². On ψ=φu ground transform, divide by N and center to get
 E|u|² F² <= C N||u||²+C<u,Du>+(C/N)||Du||².
In low test band D<=Λ this removes κ from potential weighted bound, but D² term cannot be substituted into unrestricted real-conjugation energy inequality (negative superlinear debit unbounded below); no assumption of preserved low subspace under tilted evolution. Genuine remaining estimate is source-weighted kinetic ∑E G_j²|grad u|² and potential relative CONTROL of high-energy u, not simply low test band or sup. Main proof unchanged. No physical suppression or remote writes.
