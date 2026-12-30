"""Exact CG interval counts and integral for the disjoint13 h6/7 global compatible class filter."""
import sympy as S
def cg(a,b,c,d,hi=10**9):
 if min(a,b,c,d)<0 or (a+b-c-d)%2:return 0
 lo=max(abs(a-b),abs(c-d));up=min(a+b,c+d,hi);lo+=(lo-a-b)%2
 return max(0,(up-lo)//2+1) if up>=lo else 0
count=0
for q in range(2,101):
 for h in (6,7):
  n=8*q+h;r=q+1;E=n-3*r;L=n-5*r;s=2*q+1
  for j in range(q+1):
   P=2*j+2*r;W=3*j+8*r-n
   for t in range(s+1):
    U=2*(s-t)-(L-2*j)
    if U<0:continue
    R=cg(W,W,L,U);B=cg(P,L,P,U,E-2*j-2)
    v=max(0,R-B)
    if v:assert 5*j>3*q+2*h-14
    if j==q and t==0:assert v==2*q+(h==6)
    count+=1
x,y=S.symbols('x y',real=True)
a=S.integrate(5*x-3,(y,0,2-2*x))+S.integrate(3*x-1-y,(y,2-2*x,3*x-1))
b=S.integrate(5*x-3,(y,0,2-2*x))+S.integrate(3*x-1-y,(y,2-2*x,2-x))+S.integrate(1+2*x-2*y,(y,2-x,x+S.Rational(1,2)))
tot=S.integrate(a,(x,S.Rational(3,5),S.Rational(3,4)))+S.integrate(b,(x,S.Rational(3,4),1))
print('row integrals',S.factor(a),S.factor(b),'total',tot)
assert tot==S.Rational(141,400)
print('PASS',count,'exact finite CG cases and rational continuum integral')
