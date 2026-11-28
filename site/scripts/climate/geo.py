import json, math, os
from functools import lru_cache
from calib import daily, monthly, LAPSE
O=json.load(open("outline.json")); C=json.load(open("cells2.json"))
k=O["k"]; sc=O["sc"]
def pr(lo,la): return ((lo-O["LON0"])*k*sc, (O["LAT1"]-la)*sc)
KMU=111.32/sc
SEGS=[]
for part in O["coast"].split("M")[1:]:
    pts=[tuple(map(float,p.split())) for p in part.split("L")]
    SEGS+=list(zip(pts,pts[1:]))
def dseg(p,a,b):
    ax,ay=a;bx,by=b;px,py=p;dx,dy=bx-ax,by-ay
    t=max(0,min(1,((px-ax)*dx+(py-ay)*dy)/((dx*dx+dy*dy) or 1)))
    return math.hypot(px-ax-t*dx,py-ay-t*dy)
def coast_km(la,lo):
    p=pr(lo,la); return min(dseg(p,a,b) for a,b in SEGS)*KMU
CELL={tuple(c["key"]):c for c in C}
def cell_of(la,lo): return CELL.get((round(la/0.2),round(lo/0.2)))
def cell_file(c): return f"raw/{c['lat']}_{c['lon']}.json" if c["reuse"] else f"raw2/{c['lat']}_{c['lon']}.json"
@lru_cache(None)
def rows(key):
    return daily(cell_file(CELL[key]))
def model_at(la,lo,alt,dtx=None,dtn=None,prf=None):
    c=cell_of(la,lo); adj=(c["alt"]-alt)*LAPSE
    dtx=[adj-(dtx[m] if dtx else 0) for m in range(12)]; dtn=[adj-(dtn[m] if dtn else 0) for m in range(12)]
    return monthly(rows(tuple(c["key"])),dtx,dtn,prf)
