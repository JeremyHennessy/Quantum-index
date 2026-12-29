import numpy as np, math, json
rows=[];checks=0
for n in (8,16,24,32):
 x=np.arange(n); e=np.arange(n-1); m=np.arange(n)
 U=np.sqrt(2/n)*np.cos(np.pi*(x[:,None]+.5)*m[None,:]/n); U[:,0]=1/math.sqrt(n)
 V=-np.sqrt(2/n)*np.sin(np.pi*(e[:,None]+1)*m[None,1:]/n)
 la=4*np.sin(np.pi*m/(2*n))**2
 omega=np.sqrt(la[1:,None,None]+la[None,1:,None]+la[None,None,:])
 for t in (1.,n/8,n/4):
  w=(la[1:,None,None]+la[None,1:,None])/(2*omega)*np.exp(-t*omega)
  diag=np.einsum('ym,zn,xq,mnq->yzx',V*V,V*V,U*U,w,optimize=True)
  assert abs(diag.sum()-w.sum())<1e-8
  # displacement one along first edge-coordinate
  cov=np.einsum('ym,zn,xq,mnq->yzx',V[:-1]*V[1:],V*V,U*U,w,optimize=True)
  diff=np.max(np.abs(cov-diag[:-1]))
  rows.append({"n":n,"t":t,"average_times_t4":float(diag.mean()*t**4),"maximum_times_t4":float(diag.max()*t**4),"nearest_difference_times_t5":float(diff*t**5),"fraction_above_half_mean":float(np.mean(diag>=diag.mean()/2))})
  checks+=1
print(json.dumps({"numeric_trace_checks":checks,"rows":rows},indent=2))
