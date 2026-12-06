from itertools import combinations
from math import gcd,lcm
from functools import lru_cache

# forms a*x+b*z+c*w+d >= 0
zero=(0,0,0,0)
def C(n):return (0,0,0,n)
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def neg(a):return tuple(-x for x in a)
def sub(a,b):return add(a,neg(b))
def scale(a,n):return tuple(x*n for x in a)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def primitive(a):
    g=gcd(*a)
    return tuple(x//g for x in a) if g else a

def cross(a,b):return (a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])
@lru_cache(None)
def intersect(a,b,c):
    u=cross(b,c);v=cross(c,a);w=cross(a,b)
    den=dot(a[:3],u)
    if not den:return None
    p=tuple(-a[3]*u[i]-b[3]*v[i]-c[3]*w[i] for i in range(3))+(den,)
    return primitive(p if den>0 else neg(p))

def canonical(ineqs):
    v=set()
    for a in ineqs:
        if a[:3]==(0,0,0):
            if a[3]<0:return None
        else:v.add(primitive(a))
    return tuple(sorted(v))
@lru_cache(None)
def vertices(ineqs):
    if ineqs is None:return ()
    out=set()
    for a,b,c in combinations(ineqs,3):
        p=intersect(a,b,c)
        if p and all(dot(t,p)>=0 for t in ineqs):out.add(p)
    return tuple(sorted(out))

def full_dim(vs):
    if len(vs)<4:return False
    # homogeneous rational points; relative difference times positive denominators
    v0=vs[0]
    ds=[tuple(v0[3]*v[i]-v[3]*v0[i] for i in range(3)) for v in vs[1:]]
    for a,b in combinations(ds,2):
        c=cross(a,b)
        if c!=(0,0,0) and any(dot(c,d)!=0 for d in ds):return True
    return False

O=(C(8),(1,0,0,0),(-1,-1,-1,16),(0,1,0,0),(0,0,1,0),C(0))
D=tuple(sub(C(8),o) for o in O)
s=zero;slack=[]
for o,d in zip(O,D):
    s=sub(s,d);slack.append(s);s=add(s,o)
AMBIENT=canonical(O+D+tuple(slack))
CUTS=list(combinations(range(6),2))+[(0,j,k) for j,k in combinations(range(1,6),2)]

def greedy_affines(cut):
    # On full-dimensional greedy branch cells, cost is affine.
    forms=set();branches=0
    def go(i,avail,cost,conditions):
        nonlocal branches
        if i==6:
            branches+=1;forms.add(cost);return
        color=int(i in cut);other=1-color
        u=sub(avail[color],D[i])
        # deterministic ties can be assigned either, both formulas coincide on tie.
        for cross_flag in (0,1):
            cond=canonical(conditions+(neg(u) if cross_flag else u,))
            if not full_dim(vertices(cond)):continue
            av=list(avail)
            if cross_flag:
                av[color]=O[i];av[other]=add(av[other],u);cc=sub(cost,u)
            else:
                av[color]=add(O[i],u);cc=cost
            go(i+1,tuple(av),cc,cond)
    go(0,(zero,zero),zero,AMBIENT)
    return forms,branches

def cut_conditions(cut):
    forms,b=greedy_affines(cut)
    assert forms
    # Min transportation cost is convex, so each feasible full-dimensional affine
    # piece lies below cost everywhere. Continuity makes their max exact.
    p=canonical(AMBIENT+tuple(sub(C(2),a) for a in forms))
    if p is None:return None,len(forms),b
    # Remove constraints implied by remaining constraints on the bounded ambient.
    current=list(p)
    for a in list(current):
        if a in AMBIENT:continue
        trial=tuple(x for x in current if x!=a)
        vs=vertices(trial)
        if vs and all(dot(a,v)>=0 for v in vs):current.remove(a)
    return tuple(current),len(forms),b

def greedy(o,n,cut):
    a=[0,0];cost=0
    for i in range(6):
        c=int(i in cut);d=n-o[i];v=min(a[c],d)
        a[c]-=v;d-=v
        assert a[1-c]>=d
        a[1-c]-=d;cost+=d;a[c]+=o[i]
    assert a==[0,0]
    return cost

def brute(n):
    # Exhaust every forward multigraph of degree n at each of six vertices.
    minima={};count=0;rem=[n]*6;edges=[];opening=[0]*6
    def rec(i):
        nonlocal count
        if i==5:
            if rem[i]:return
            count+=1;p=tuple(opening)
            costs=[sum(m for a,b,m in edges if (a in c)!=(b in c)) for c in CUTS]
            if p not in minima:minima[p]=costs
            else:minima[p]=list(map(min,zip(minima[p],costs)))
            return
        k=rem[i];opening[i]=k
        def alloc(j,left):
            if j==6:
                if left==0:rec(i+1)
                return
            for q in range(min(rem[j],left)+1):
                rem[j]-=q
                if q:edges.append((i,j,q))
                alloc(j+1,left-q)
                if q:edges.pop()
                rem[j]+=q
        alloc(i+1,k)
    rec(0)
    return minima,count

if __name__=='__main__':
    import pathlib,subprocess,tempfile,sys
    print('ambient',AMBIENT,'vertices',vertices(AMBIENT),flush=True)
    conditions=[]
    for cut in CUTS:
        p,f,b=cut_conditions(cut);conditions.append(p)
        print(cut,'forms',f,'branches',b,'new constraints',tuple(t for t in p if t not in AMBIENT) if p is not None else None,flush=True)
    planes=tuple(sorted(set(AMBIENT).union(*(p for p in conditions if p is not None))))
    # All vertices of any nonempty intersection of cut polytopes occur among
    # independent triples of these bounding planes, including lower dimension.
    vs=set();dets=set()
    for a,b,c in combinations(planes,3):
        v=intersect(a,b,c)
        if v and all(dot(t,v)>=0 for t in AMBIENT):vs.add(v);dets.add(v[3])
    period=lcm(*dets)
    print('planes',len(planes),'candidate vertices',len(vs),'denominators',sorted(dets),'period',period,flush=True)
    assert (len(planes),len(vs),dets,period)==(26,183,{1,2,3},6)
    checks=graphs=0
    for n in range(1,6):
        m,g=brute(n);assert len(m)==(n+1)*(n*n+2*n+2)//2
        for o,co in m.items():assert co==[greedy(o,n,c) for c in CUTS],(n,o,co)
        graphs+=g;checks+=len(m)*25
    print('exhaustive small multigraphs',graphs,'greedy/minimum comparisons',checks,flush=True)
    assert (graphs,checks)==(16303,5750)
    checks=0
    for k in (1,2,3):
        n=8*k
        for x in range(n+1):
            for z in range(n+1):
                for w in range(n+1):
                    pt=(x,z,w,k)
                    if not all(dot(a,pt)>=0 for a in AMBIENT):continue
                    o=(n,x,2*n-x-z-w,z,w,0)
                    for c,p in zip(CUTS,conditions):
                        assert (p is not None and all(dot(a,pt)>=0 for a in p)) == (greedy(o,n,c)<=n//4),(k,pt,c)
                        checks+=1
    print('halfspace/greedy membership comparisons',checks,flush=True)
    assert checks==266475
    # Exact integer enumeration is separate from the halfspace/period code.
    # Four positive k per residue modulo 6 certify the degree <=3 formula;
    # six further k are independent extrapolation checks. Accept no fit alone.
    with tempfile.TemporaryDirectory() as tmp:
        exe=pathlib.Path(tmp)/'greedy_openings'
        cpp=pathlib.Path(__file__).with_name('greedy_openings.cpp')
        subprocess.run(['g++','-O3','-std=c++17',str(cpp),'-o',str(exe)],check=True)
        proc=subprocess.run([str(exe),*(str(8*k) for k in range(1,31))],text=True,capture_output=True,check=True)
    print(proc.stdout,end='')
    rows=[list(map(int,s.replace(' first','').split())) for s in proc.stdout.splitlines()]
    assert len(rows)==30
    for k,row in enumerate(rows,1):
        n,d,u,v=row[:4]
        assert n==8*k and d==(n+1)*(n*n+2*n+2)//2
        assert u==54*k**3+106*k*k+50*k-2
        assert v==202*k**3-10*k*k-34*k+3
        assert sum(row[4:])==u
    print('PASS: 30 exact counts; 24 determine all six cubic residues, six additional controls',flush=True)
