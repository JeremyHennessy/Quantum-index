import mpmath as mp
mp.mp.dps=70
p=mp.mpf(5)/2;t=mp.mpf(1)/4;eps=mp.mpf(1)/100000
A=mp.eye(4);B=mp.eye(4)
for a,b,sgn in [(0,1,1),(1,2,1),(2,3,1),(3,0,-1)]:
    A[a,b]=A[b,a]=sgn*t;B[a,b]=B[b,a]=t
Bstrict=B+eps*mp.ones(4)
a=mp.eigsy(A,eigvals_only=True)
b=mp.eigsy(B,eigvals_only=True)
bs=mp.eigsy(Bstrict,eigvals_only=True)
for v,w in zip(a,sorted([1-mp.sqrt(2)*t]*2+[1+mp.sqrt(2)*t]*2)):
    assert abs(v-w)<mp.mpf("1e-60")
for v,w in zip(b,sorted([1-2*t,1,1,1+2*t])):
    assert abs(v-w)<mp.mpf("1e-60")
assert min(a)>0 and min(bs)>0
assert all(abs(A[i,j])<Bstrict[i,j] for i in range(4) for j in range(4))
s=lambda vals,p:sum(x**p for x in vals)
gap=s(a,p)-s(b,p)
gapstrict=s(a,p)-s(bs,p)
analytic=mp.mpf(5)/8*t**4
perturb=30*eps
assert gap>=analytic and gapstrict>=analytic-perturb>0
print('p',p,'strict PSD majorant gap',mp.nstr(gapstrict,26),'proved lower',mp.nstr(analytic-perturb,26))
for q in (2,4,6,8):
    assert s(bs,q)>=s(a,q)-mp.mpf("1e-60")
    print('even p',q,'gap A-Bstrict',mp.nstr(s(a,q)-s(bs,q),16))
print('All exact analytic inequalities consistent with high precision diagonalization.')
