"""Direct exact CG interval count check of global high-anchor bound extended to all h."""
def cg(a,b,c,d,hi=10**9):
 if min(a,b,c,d)<0 or (a+b-c-d)%2:return 0
 lo=max(abs(a-b),abs(c-d));up=min(a+b,c+d,hi);lo+=(lo-a-b)%2
 return max(0,(up-lo)//2+1) if up>=lo else 0
count=0
for q in range(9,81):
 for h in range(8):
  n=8*q+h;r=q+1;E=n-3*r;L=n-5*r;s=2*q+1
  for j in range(q+1):
   P=2*j+2*r;W=3*j+8*r-n
   for t in range(s+1):
    U=2*(s-t)-(L-2*j)
    if U<0:continue
    A=cg(W,W,L,U);B=cg(P,L,P,U,E-2*j-2)
    if A>B:assert 5*j>3*q+2*h-14,(q,h,j,t,A,B)
    if j==q and t==0:assert A-B==2*q+(h!=7),(q,h,A,B)
    count+=1
print('PASS',count,'exact all-residue global CG interval checks')
