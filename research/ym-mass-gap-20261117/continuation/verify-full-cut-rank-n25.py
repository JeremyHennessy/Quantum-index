"""Exact lower-minor certificate for six equal SU(2) carriers at quarter cutoff.
Float64 BLAS is used only for integer matrix products bounded below 2**53;
all elimination residues are exact integers, not numerical rank estimates.
"""
import argparse, itertools, time, math, hashlib
import numpy as np
from threadpoolctl import threadpool_limits

def bounds(n):
    K=n//4; q=K//2; k=K-((K-n)%2)
    D=(n+1)*(n*n+2*n+2)//2
    R2=(n+1)*(q+1)**2-q*(q+1)*(q+2)//2
    R3=math.comb(k+3,3) if k>=0 else 0
    J2=(q+1)*(2*q*q+4*q+3)//3
    J3=(q+1)**3-q*(q+1)*(q+2)//2
    M=45*J2-15*J3
    return K,D,R2,R3,M,15*R2-M,15*R2+10*R3-M

EDGES=list(itertools.combinations(range(6),2)); IX={e:i for i,e in enumerate(EDGES)}

def diagrams(n):
    out=[]
    def rec(i,stack,edges,levels):
        if i==6:
            if not stack: out.append((tuple(edges),levels))
            return
        for r in range(min(n,len(stack))+1):
            st=stack[:len(stack)-r]; e=edges.copy()
            for j in range(len(stack)-r,len(stack)):e[IX[(stack[j],i)]]+=1
            st=st+[i]*(n-r)
            if len(st)>(5-i)*n: continue
            rec(i+1,st,e,levels+(len(st),))
    rec(0,[],[0]*15,())
    return out

def columns(n):
    K,D,R2,R3,M,U2,U=bounds(n)
    ds=diagrams(n);assert len(ds)==D
    cuts=list(itertools.combinations(range(6),2))+[a for a in itertools.combinations(range(6),3) if 0 in a]
    seen=set(); cols=[]; split=None
    for a in cuts:
        order=a+tuple(i for i in range(6) if i not in a)
        perm=[IX[tuple(sorted((order[i],order[j])))] for i,j in EDGES]
        ct=0
        for d,lev in ds:
            if lev[len(a)-1]>K:continue
            ct+=1;t=[0]*15
            for i,m in enumerate(d):t[perm[i]]=m
            t=tuple(t)
            if t not in seen: seen.add(t);cols.append(t)
        assert ct==(R2 if len(a)==2 else R3)
        if len(a)==2:split=len(cols)
    return cols,split

def evaluate(n,cols,rows,p,seed):
    rng=np.random.default_rng(seed)
    x=rng.integers(0,p,size=(rows,6),dtype=np.int64)
    # Distinct projective affine samples; accidental degeneracies are harmless.
    assert len(np.unique(x,axis=0))==rows
    powers=np.empty((15,n+1,rows),dtype=np.int64)
    powers[:,0,:]=1
    for e,(i,j) in enumerate(EDGES):
        z=(x[:,j]-x[:,i])%p
        for k in range(1,n+1):powers[e,k,:]=powers[e,k-1,:]*z%p
    # Columns are actual integer bracket polynomials, up to irrelevant signs.
    A=np.empty((rows,len(cols)),dtype=np.float64,order='F')
    for j,d in enumerate(cols):
        v=np.ones(rows,dtype=np.int64)
        for e,k in enumerate(d):
            if k:v=v*powers[e,k,:]%p
        A[:,j]=v
    return A

def rem_inplace(x,p):
    # Every operand is an exact integer of size <= block*p*p+p.
    # Division then floor is safe: at exact multiples quotient is exactly
    # representable, otherwise distance to integer >= 1/p >> rounding error.
    x-=np.floor(x/p)*p
    return x

def rank_panels(A,p,split,ceil2,ceilall,block=96,verbose=True):
    assert block*(p-1)**2+p < 2**53
    assert A.dtype==np.float64
    nr,nc=A.shape; row=0;pair=None;st=time.monotonic();last=st
    inv=[0]+[pow(i,-1,p) for i in range(1,p)]
    # All row operations are in F_p. The complete trailing matrix is updated
    # by exact modular Schur complements, never a floating tolerance.
    for end,ceiling in [(split,ceil2),(nc,ceilall)]:
        start=0 if pair is None else split
        while start<end and row<ceiling and row<nr:
            width=min(block,end-start)
            m=nr-row
            # Copy current column panel. Rows not yet pivoted only.
            panel=A[row:,start:start+width].copy(order='C')
            order=np.arange(m); L=np.zeros((m,width),dtype=np.float64)
            t=0; pivot_cols=[]; scales=[]
            for j in range(width):
                if row+t==ceiling or t==m:break
                inds=np.flatnonzero(panel[t:,j])
                if not len(inds):continue
                i=t+int(inds[0]);
                if i!=t:
                    panel[[t,i]]=panel[[i,t]];L[[t,i]]=L[[i,t]];order[[t,i]]=order[[i,t]]
                # Unnormalized pivot row, elimination factors store /pivot.
                a=int(panel[t,j]);z=inv[a];scales.append(a)
                if t+1<m:
                    factors=rem_inplace(panel[t+1:,j].copy()*z,p)
                    L[t+1:,t]=factors
                    panel[t+1:,j:]=rem_inplace(panel[t+1:,j:]-factors[:,None]*panel[t,j:],p)
                    assert not np.any(panel[t+1:,j])
                pivot_cols.append(j);t+=1
            if t:
                # Apply final row permutation to ALL remaining columns.
                # L entries for earlier pivots have been permuted in lockstep.
                # Only trailing columns are needed after dropping the panel.
                trail=A[row:,start+width:]
                U=trail[order[:t],:].copy(order='F')
                for i in range(t):
                    if i: U[i,:]=rem_inplace(U[i,:]-L[i,:i]@U[:i,:],p)
                if t<m and trail.shape[1]:
                    # Read the permuted original lower rows before writing.
                    # Each dot product uses at most block products <= (p-1)^2.
                    lower=trail[order[t:],:].copy(order='F')
                    lower-=L[t:,:t]@U
                    rem_inplace(lower,p)
                    trail[t:,:]=lower
                trail[:t,:]=U
                row+=t
            start+=width
            if verbose and (time.monotonic()-last>4 or start>=end or row>=ceiling):
                print('phase',end,'columns through',start,'rank',row,'elapsed',round(time.monotonic()-st,2),flush=True);last=time.monotonic()
        if pair is None:pair=row
        else:return pair,row
    raise RuntimeError('missing phase')

def reference(A,p):
    a=A.astype(np.int64).copy();r=0
    for j in range(a.shape[1]):
        ix=np.flatnonzero(a[r:,j])
        if not len(ix):continue
        i=r+int(ix[0]);a[[r,i]]=a[[i,r]]
        a[r]=a[r]*pow(int(a[r,j]),-1,p)%p
        a[r+1:]=(a[r+1:]-a[r+1:,j,None]*a[r])%p
        r+=1
        if r==a.shape[0]:break
    return r

def controls():
    rng=np.random.default_rng(125)
    for p in (1009,10007):
        for m,n,split in [(3,5,2),(9,13,6),(30,40,18),(40,30,15),(25,25,12)]:
            for seed in range(5):
                A=rng.integers(0,p,size=(m,n),dtype=np.int64)
                if seed%2==0:A[0]=A[1];A[:,1]=A[:,0];A[:,split]=A[:,0]
                if seed%3==0:A[:,0]=0
                r=reference(A,p);q=reference(A[:,:split],p)
                ans=rank_panels(A.astype(float,order='F'),p,split,m,m,block=4,verbose=False)
                assert ans==(q,r),(ans,q,r)
    print('50 exact independent integer elimination controls passed',flush=True)

def main():
    parser=argparse.ArgumentParser();parser.add_argument('--n',type=int,default=25);parser.add_argument('--prime',type=int,default=1009);parser.add_argument('--seed',type=int,default=20261204);parser.add_argument('--block',type=int,default=96);args=parser.parse_args()
    p=args.prime;assert p>2 and all(p%d for d in range(2,math.isqrt(p)+1))
    with threadpool_limits(limits=4,user_api='blas'):
        controls()
        K,D,R2,R3,M,U2,U=bounds(args.n);cols,split=columns(args.n)
        rows=min(D,U)
        print('n K D R2 R3 M U2 U',args.n,K,D,R2,R3,M,U2,U,'columns pair/full',split,len(cols),'rows',rows,'prime',p,'seed',args.seed,flush=True)
        A=evaluate(args.n,cols,rows,p,args.seed)
        print('evaluation matrix ready',A.shape,flush=True)
        pr,fr=rank_panels(A,p,split,min(D,U2),rows,args.block)
        print('RESULT',args.n,p,'pair',pr,'full',fr,'upper',U2,U,'survivors if exact',D-fr,flush=True)
if __name__=='__main__':main()
