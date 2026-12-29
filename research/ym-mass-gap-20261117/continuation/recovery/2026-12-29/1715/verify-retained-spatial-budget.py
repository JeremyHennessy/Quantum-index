from fractions import Fraction as F
import random,math
r=random.Random(1715);count=0
# Exact finite circular symmetric eigenpair ratios with rational transfer eigenvalues.
for L in range(4,35):
 for _ in range(150):
  a,b=F(r.randrange(0,15),15),F(r.randrange(0,15),15)
  if not a and not b: continue
  # Python 0^0=1 for identity power. Group both orientations.
  anchor=a**(L-2)+b**(L-2)
  pair=[(a**(L-r0-1)*b**(r0-1)+b**(L-r0-1)*a**(r0-1))/anchor for r0 in range(1,L)]
  assert pair[0]==pair[-1]==1;count+=1
  assert pair==pair[::-1] and all(p>=0 for p in pair);count+=1
  if a==b: assert sum(pair)==L-1;count+=1
  elif not (a and b): assert sum(pair)==2;count+=1
  else:
   # geometric sum expression exact not log/cosh numerical
   expected=2*(a**(L-1)-b**(L-1))/(a-b)/anchor
   assert sum(pair)==expected;count+=1
   d=abs(math.log(float(a/b)))
   S=1+math.cosh(d/2)/math.sinh(d/2)*math.tanh((L-2)*d/2)
   assert abs(float(sum(pair))-S)<1e-10;count+=1
# Matched actual f-sum spectral coefficients for a finite diagonal true Gibbs comparator.
for _ in range(300):
 e=sorted(r.sample(range(20),5));p=[F(21-x) for x in e];p=[x/sum(p) for x in p] # strictly ordered positive weights
 K=[[F(r.randrange(-6,7)) for _ in range(5)] for _ in range(5)]
 V=[[K[i][j]+K[j][i] for j in range(5)] for i in range(5)]
 omega=F(r.randrange(1,30),10)
 fsum=sum((p[i]-p[j])*(e[j]-e[i])*V[i][j]**2 for i in range(5) for j in range(5))
 c=sum((p[i]-p[j])*(e[j]-e[i])*V[i][j]**2/((e[j]-e[i])**2+omega**2) for i in range(5) for j in range(5))
 assert 0<=c<=fsum/(omega**2);count+=1
 assert fsum==2*sum(p[i]*(e[j]-e[i])*V[i][j]**2 for i in range(5) for j in range(5));count+=1
print('Exact rational anchor/count/f-sum checks plus cosh evaluations:',count)
for z in range(1000):
 d=F(r.randrange(1,200),10);om=F(r.randrange(1,150),10);w=F(r.randrange(1,50),10)
 # exact positive temporal subtraction and Kubo dominance
 fsum=w*d
 high=fsum*d*d/(d*d+om*om)
 c=w*d/(d*d+om*om)
 assert c==(fsum-high)/(om*om) and c<=w/d;count+=2
print('Total including exact temporal residual and Kubo dominance:',count)
