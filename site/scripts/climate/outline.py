import json, math
t=json.load(open("countries10m.json"))
sx,sy=t["transform"]["scale"]; tx,ty=t["transform"]["translate"]
arcs=[]
for a in t["arcs"]:
    x=y=0; pts=[]
    for dx,dy in a:
        x+=dx;y+=dy; pts.append((x*sx+tx, y*sy+ty))
    arcs.append(pts)
def arc(i):
    return arcs[i] if i>=0 else arcs[~i][::-1]
rings=[]
from collections import Counter
use=Counter()
for g in t["objects"]["countries"]["geometries"]:
    if "yprus" not in g.get("properties",{}).get("name",""): continue
    for poly in g["arcs"]:
        for ring in poly:
            for i in ring: use[i if i>=0 else ~i]+=1
for g in t["objects"]["countries"]["geometries"]:
    n=g.get("properties",{}).get("name","")
    if "yprus" not in n: continue
    for poly in g["arcs"]:
        for ring in poly:
            pts=[]
            for i in ring:
                a=arc(i); pts.extend(a if not pts else a[1:])
            rings.append(pts)
# projection
LON0,LAT0,LON1,LAT1=32.20,34.50,34.65,35.75
k=math.cos(math.radians(35.1))
W=1000
sc=W/((LON1-LON0)*k)
H=(LAT1-LAT0)*sc
def pr(lo,la): return ((lo-LON0)*k*sc, (LAT1-la)*sc)
def simplify(pts,tol=0.6):
    out=[pts[0]]
    for p in pts[1:]:
        if math.dist(p,out[-1])>=tol: out.append(p)
    return out
paths=[]
for r in rings:
    P=simplify([pr(*p) for p in r])
    if len(P)<3: continue
    paths.append("M"+"L".join(f"{x:.1f} {y:.1f}" for x,y in P)+"Z")
d="".join(paths)
coast=[]
for i,n in use.items():
    if n==1:
        P=simplify([pr(*p) for p in arcs[i]])
        coast.append("M"+"L".join(f"{x:.1f} {y:.1f}" for x,y in P))
json.dump({"W":W,"H":round(H,1),"LON0":LON0,"LAT1":LAT1,"k":k,"sc":sc,"d":d,"coast":"".join(coast)},open("outline.json","w"))
print(len(rings),len(d),round(H,1))
