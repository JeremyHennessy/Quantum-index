// Exact rank certificates by two complementary finite-field lower ranks.
// C++17; no libraries. The upper-rank certificate is the explicit rational
// identity A C = 0, using pair intersections; modular rank by itself is not exact.
#include <algorithm>
#include <array>
#include <cassert>
#include <chrono>
#include <iostream>
#include <string>
#include <vector>
using namespace std;
using D=array<int,6>;
using G=array<int,15>;
using Row=vector<pair<int,int>>;
static vector<pair<int,int>> edges;
static int ix[6][6], P;
static int mod(long long x){ x%=P; return x<0?x+P:x; }
static int inv(int a){assert(a);long long v=1,b=a;for(int k=P-2;k;k>>=1,b=b*b%P)if(k&1)v=v*b%P;return v;}
static long long mult(D d,int j=0){
    int n=0;for(int x:d){if(x<0)return 0;n+=x;}if(j>n||(n-j)%2)return 0;
    vector<long long> a(1,1);
    for(int x:d){vector<long long>b(a.size()+x);for(int i=0;i<(int)a.size();i++)for(int v=0;v<=x;v++)b[i+v]+=a[i];a=move(b);}
    int k=(n-j)/2;return a[k]-(k?a[k-1]:0);
}
static void nc_go(D d,int i,vector<int> st,G g,vector<G>&out){
    if(i==6){if(st.empty())out.push_back(g);return;}
    for(int c=0;c<=min((int)st.size(),d[i]);c++){
        G a=g;vector<int> s=st;for(int j=0;j<c;j++){a[ix[s.back()][i]]++;s.pop_back();}
        for(int j=c;j<d[i];j++)s.push_back(i);
        nc_go(d,i+1,s,a,out);
    }
}
static vector<G> nc(D d){vector<G> out;for(int x:d)if(x<0)return out;nc_go(d,0,{},G{},out);assert((long long)out.size()==mult(d));return out;}
// Polynomial on projective chart: first three spinors (1,0),(1,1),(0,1),
// remaining (1,t_3),(1,t_4),(1,t_5). Distinct powers of base encode exponents.
struct Chart{
    int b,B;vector<Row> factors;
    Chart(D d){b=*max_element(d.begin(),d.end())+1;B=b*b*b;
        int sh[6]={0,0,0,1,b,b*b};
        for(auto [i,j]:edges){
            if(j<3)factors.push_back({{0,1}});
            else if(i==0)factors.push_back({{sh[j],1}});
            else if(i==1)factors.push_back({{0,P-1},{sh[j],1}});
            else if(i==2)factors.push_back({{0,P-1}});
            else factors.push_back({{sh[i],P-1},{sh[j],1}});
        }
    }
    Row mul(const Row&r,const Row&f){
        Row o;o.reserve(r.size()*f.size());
        if(f.size()==1){auto [s,c]=f[0];for(auto [i,v]:r)o.push_back({i+s,c==1?v:P-v});return o;}
        int i=0,j=0,n=r.size(),s=f[0].first,t=f[1].first;
        while(i<n||j<n){
            int x=i<n?r[i].first+s:2*B,y=j<n?r[j].first+t:2*B;
            if(x<y){o.push_back({x,P-r[i].second});i++;}
            else if(y<x){o.push_back({y,r[j].second});j++;}
            else{int v=r[j].second-r[i].second;if(v<0)v+=P;if(v)o.push_back({x,v});i++;j++;}
        }
        return o;
    }
    Row poly(const G&g){Row r={{0,1}};for(int e=0;e<15;e++)for(int k=0;k<g[e];k++)r=mul(r,factors[e]);return r;}
};
struct Rank {
    vector<Row> p;vector<int> r;int cnt=0;
    Rank(int n):p(n),r(n){}
    void add(const Row&a){
        fill(r.begin(),r.end(),0);int hi=-1;
        for(auto [i,v]:a){assert(i>=0&&i<(int)r.size());r[i]=v;hi=max(hi,i);}
        for(int k=hi;k>=0;k--)if(r[k]){
            int c=r[k];if(p[k].empty()){
                int w=inv(c);Row b;
                for(int i=0;i<=k;i++)if(r[i])b.push_back({i,int((long long)r[i]*w%P)});
                assert(b.back().first==k&&b.back().second==1);p[k]=move(b);cnt++;return;
            }
            for(auto [j,v]:p[k]){
                r[j]=mod(r[j]-(long long)c*v);
            }
            assert(r[k]==0);
        }
    }
};
static bool dis(int a,int b){auto [i,j]=edges[a];auto[k,l]=edges[b];return i!=k&&i!=l&&j!=k&&j!=l;}
static D residual(D d,int e,int m){auto[i,j]=edges[e];d[i]-=m;d[j]-=m;return d;}
static int power(D d,int e,int K){auto[i,j]=edges[e];return max(0,(d[i]+d[j]-K+1)/2);}
struct Family{string name;vector<int> chosen;};
static vector<Family> families(){
    vector<Family> out;
    vector<pair<string,vector<pair<int,int>>>> def={
        {"11",{{2,5},{3,4},{3,5},{4,5}}},
        {"12",{{0,1},{2,3},{4,5}}},
        {"13-adj",{{0,1},{0,2}}},
        {"13-disj",{{0,1},{2,3}}},
        {"14",{{0,1}}},
        {"15",{}}
    };
    for(auto [name,omit]:def){vector<int> es;for(int e=0;e<15;e++)if(find(omit.begin(),omit.end(),edges[e])==omit.end())es.push_back(e);out.push_back({name,es});}
    return out;
}
static void test(D d,int K,const vector<string>&wanted){
    Chart C(d);int N=mult(d);vector<int> m(15);vector<vector<Row>> A(15);
    for(int e=0;e<15;e++){m[e]=power(d,e,K);assert(m[e]>0);for(G a:nc(residual(d,e,m[e]))){a[e]+=m[e];A[e].push_back(C.poly(a));}}
    // Full-graph local link rank: a fixed edge has six disjoint partners.
    // Their only possible nonzero pairwise intersections in its slot are
    // perfect-matching completions (three disjoint two-member groups).
    int linkPass=0;
    for(int e=0;e<15;e++){
        Rank link(C.B);long long count=0,trip=0;
        for(int f=0;f<15;f++)if(dis(e,f)){
            D d2r=residual(residual(d,e,m[e]),f,m[f]);count+=mult(d2r);
            for(G a:nc(d2r)){a[f]+=m[f];link.add(C.poly(a));}
            for(int g=f+1;g<15;g++)if(dis(e,g)&&dis(f,g))trip+=mult(residual(d2r,g,m[g]));
        }
        assert(link.cnt<=count-trip);
        if(link.cnt==count-trip)linkPass++;
    }
    cout<<"p="<<P<<" d=";for(int x:d)cout<<x<<",";cout<<" K="<<K<<" FULL-LOCAL-LINKS="<<linkPass<<"/15"<<endl;
    for(auto [name,es]:families()){
        if(find(wanted.begin(),wanted.end(),name)==wanted.end())continue;
        int cols=0;Rank ar(C.B),cr(15*C.B);
        for(int e:es)for(const Row&a:A[e]){ar.add(a);cols++;}
        long long d2=0,d3=0;
        for(int i=0;i<(int)es.size();i++)for(int j=i+1;j<(int)es.size();j++){
            int e=es[i],f=es[j];if(!dis(e,f))continue;
            D d2r=residual(residual(d,e,m[e]),f,m[f]);d2+=mult(d2r);
            for(G a:nc(d2r)){
                // Two-slot rational relation. In the e slot the residual
                // polynomial is [f]^m_f a, in f slot it is -[e]^m_e a.
                // Multiplying respective slots by [e]^m_e, [f]^m_f gives
                // the same literal bracket product with opposite signs.
                G u=a,v=a;u[f]+=m[f];v[e]+=m[e];
                Row x=C.poly(u), y=C.poly(v);
                Row xc=x,yc=y;
                for(int t=0;t<m[e];t++)xc=C.mul(xc,C.factors[e]);
                for(int t=0;t<m[f];t++)yc=C.mul(yc,C.factors[f]);
                assert(xc==yc); // independent actual signed-column cancellation
                for(auto&[k,c]:x)k+=e*C.B;
                for(auto&[k,c]:y){k+=f*C.B;c=P-c;}
                x.insert(x.end(),y.begin(),y.end());cr.add(x);
            }
            for(int k=j+1;k<(int)es.size();k++){int g=es[k];if(dis(e,g)&&dis(f,g))d3+=mult(residual(d2r,g,m[g]));}
        }
        assert(ar.cnt+cr.cnt<=cols);assert(cr.cnt<=d2);
        // dim quotient in [D-cols+rank_Fp(C), D-rank_Fp(A)].
        int lo=N-cols+cr.cnt,hi=N-ar.cnt;
        cout<<"p="<<P<<" d=";for(int x:d)cout<<x<<",";cout<<" K="<<K<<" family="<<name
            <<" ambient="<<N<<" columns="<<cols<<" rel_cols="<<d2<<" triple="<<d3
            <<" rankA="<<ar.cnt<<" rankC="<<cr.cnt<<" euler="<<(N-cols+d2-d3)
            <<" survivor=["<<lo<<","<<hi<<"] "<<(lo==hi?"EXACT":"INTERVAL")
            <<(name=="15"&&lo==hi&&lo==N-cols+d2-d3&&linkPass==15?" HEREDITARY-ALL-32768":"")<<endl;
    }
}
int main(int argc,char**argv){
    if(argc<3){cerr<<"Usage: "<<argv[0]<<" n prime [delta epsilon]"<<endl;return 2;}
    int n=stoi(argv[1]);P=stoi(argv[2]);assert(P==65521||P==65519);for(int i=2;i*i<=P;i++)assert(P%i);
    int delta=argc>=4?stoi(argv[3]):0,eps=argc>=5?stoi(argv[4]):0,q=n/8;assert(delta>=0&&delta<=q&&eps>=0&&eps<=q);
    for(int i=0;i<6;i++)for(int j=i+1;j<6;j++){ix[i][j]=edges.size();edges.push_back({i,j});}
    test({n,n,n+2*delta,n,n,n+2*eps},2*q,argc>=6?vector<string>{"15"}:vector<string>{"11","12","13-adj","13-disj","14","15"});
}
