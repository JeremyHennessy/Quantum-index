import numpy as np
rng=np.random.default_rng(202612300445)
n=0
for kappa in [2,10,100,1000,10000]:
    for _ in range(400):
        U=rng.normal(size=4);U/=np.linalg.norm(U)
        C=U+rng.normal(size=(4,4))/np.sqrt(kappa)
        C/=np.linalg.norm(C,axis=1)[:,None]
        tot=C.sum(axis=0);c=np.linalg.norm(tot)
        if c<3:continue
        nh=tot/c;aa=C@nh;delta=nh-aa[:,None]*C
        assert np.allclose(np.sum(delta*C,axis=1),0,atol=1e-12)
        q=np.sum(1-aa*aa);w=delta.sum(axis=0)-q*nh
        cp=C-aa[:,None]*nh
        assert np.allclose(w,-((aa-1)[:,None]*cp).sum(axis=0),atol=1e-12)
        assert -1e-12<=q<=2*(4-c)+1e-12
        assert np.linalg.norm(w)<=3*(4-c)**1.5+1e-12
        n+=1
print('invariant staple contraction radial/tangent split:',n)
# Full periodic cubic plaquette/edge incidence for chosen separated motifs.
for L in [14,21]:
    def add(x,i,k=1):y=list(x);y[i]=(y[i]+k)%L;return tuple(y)
    inc={}
    edges={}
    from itertools import product
    for x in product(range(L),repeat=3):
        for i in range(3):
            for j in range(i+1,3):
                eid={(x,i),(add(x,i),j),(add(x,j),i),(x,j)}
                p=(x,i,j);edges[p]=eid
                for e in eid:inc.setdefault(e,set()).add(p)
    origins=list(product(range(0,L,7),repeat=3));act={(x,0) for x in origins}
    private={};gs={}
    for x in origins:
        private[x]={(add(x,j,k),0) for j in [1,2] for k in [-1,1]}
        gs[x]=(add(x,1,2),0)
    changed=set().union(*private.values());gset=set(gs.values())
    active_faces=set().union(*(inc[e] for e in act))
    assert len(active_faces)==4*len(act)
    assert len(changed)==4*len(act)
    for x in origins:
        e=(x,0);g=gs[x];f=(add(x,1,1),0)
        assert len(private[x])==4 and all(len(inc[e]&inc[p])==1 for p in private[x])
        assert not (inc[g]&active_faces)
        common=set().union(*(inc[ch] for ch in changed))&inc[g]
        assert common==inc[g]&inc[f] and len(common)==1
    assert len(set().union(*(inc[g] for g in gset)))==4*len(gset)
    print(f'gauge-covariant motif incidence L={L}, central={len(act)}, private={len(changed)}, isolated g={len(gset)}')
