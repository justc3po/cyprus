"""Final data: every place gets its own calibrated monthly climate."""
import json, math, os, re, unicodedata
from calib import ST, station_bias, dist, LAPSE, daily, monthly
from geo import model_at, coast_km, cell_of, pr as proj, O, sc, k
OUT=os.environ.get("OUT",os.path.join(os.path.dirname(os.path.abspath(__file__)),"..","..","src","data"))
P=[p for p in json.load(open("places.json")) if (p["en"] or "").isascii() and "Settlement" not in (p["en"] or "") and p["en"]]
spos={s:(v[0],v[1],v[2],coast_km(v[0],v[1])) for s,v in ST.items()}
B={s:station_bias(s,model_at) for s in ST}
RDF={}
for s,v in ST.items():
    mo=model_at(v[0],v[1],v[2],None,None,B[s]["pr"])
    RDF[s]=[(v[6][m]+.3)/(mo[m][3]+.3) for m in range(12)]
def corr(pos):
    w={s:1/dist(pos,spos[s])**2 for s in ST}; W=sum(w.values())
    tn=[sum(w[s]*B[s]["tn"][m] for s in ST)/W for m in range(12)]
    prf=[math.exp(sum(w[s]*math.log(B[s]["pr"][m]) for s in ST)/W) for m in range(12)]
    rdf=[math.exp(sum(w[s]*math.log(RDF[s][m]) for s in ST)/W) for m in range(12)]
    # day temperature: local correction only, fading to zero 15 km (in the same distance space) from a station
    lw={s:max(0.0,1-(dist(pos,spos[s])-2)/15) for s in ST}; LW=max(1.0,sum(lw.values()))
    tx=[sum(lw[s]*B[s]["tx"][m] for s in ST)/LW for m in range(12)]
    return tx,tn,prf,rdf
SEA={"latchi":("Latchi & Polis","Лачи и Полис",35.06,32.40),"coral-bay":("Coral Bay","Корал-Бэй",34.86,32.33),
 "paphos":("Paphos","Пафос",34.74,32.38),"pissouri":("Pissouri","Писсури",34.63,32.70),"limassol":("Limassol","Лимасол",34.64,33.05),
 "larnaca":("Larnaca","Ларнака",34.88,33.67),"ayia-napa":("Ayia Napa","Айя-Напа",34.96,34.00),"protaras":("Protaras","Протарас",35.02,34.09),
 "famagusta":("Famagusta","Фамагуста",35.14,33.97),"karpas":("Karpas","Карпас",35.58,34.42),"kyrenia":("Kyrenia","Кирения",35.36,33.33),
 "morphou":("Morphou Bay","Морфу",35.22,32.92),"pomos":("Pomos","Помос",35.17,32.56)}
sea=[]
for key,(en,ru,la,lo) in SEA.items():
    h=json.load(open(f"sea/{key}.json"))["hourly"]; acc={}
    for t,v in zip(h["time"],h["sea_surface_temperature"]):
        if v is not None: acc.setdefault(int(t[5:7]),[]).append(v)
    x,y=proj(lo,la)
    sea.append({"k":key,"en":en,"ru":ru,"x":round(x,1),"y":round(y,1),"m":[round(sum(acc[m])/len(acc[m]),1) for m in range(1,13)]})
MONTHS=["january","february","march","april","may","june","july","august","september","october","november","december"]
HUBS={"paphos":(34.776,32.424),"limassol":(34.684,33.044),"larnaca":(34.918,33.630),"nicosia":(35.170,33.360),"famagusta":(35.120,33.940),"kyrenia":(35.340,33.320),"polis":(35.036,32.427),"troodos":(34.922,32.880)}
def slugify(s):
    s=unicodedata.normalize("NFKD",s).encode("ascii","ignore").decode().lower()
    return re.sub(r"[^a-z0-9]+","-",s).strip("-") or "place"
names=[(p["en"] or p["el"]) for p in P]
cnt={}
for n in names: cnt[slugify(n)]=cnt.get(slugify(n),0)+1
seen=set(); places=[]
for p,n in zip(P,names):
    c=coast_km(p["lat"],p["lon"])
    tx,tn,prf,rdf=corr((p["lat"],p["lon"],p["alt"],c))
    mo=model_at(p["lat"],p["lon"],p["alt"],tx,tn,prf)
    M=[[round(r[0],1),round(r[1],1),round(r[2]),round(r[3]*rdf[m],1),round(r[4]),round(r[5]),round(r[6],1),round(r[7],1)] for m,r in enumerate(mo)]
    x,y=proj(p["lon"],p["lat"])
    ns=min(sea,key=lambda s: math.hypot(s["x"]-x,s["y"]-y))
    base=slugify(n)
    if base in MONTHS or base in ("index","data"): base+="-village"
    if cnt[slugify(n)]>1:
        hub=min(HUBS,key=lambda h: math.hypot(HUBS[h][0]-p["lat"],(HUBS[h][1]-p["lon"])*k))
        if hub!=base: base=f"{base}-{hub}"
    s=base;i=2
    while s in seen: s=f"{base}-{i}";i+=1
    seen.add(s)
    places.append({"slug":s,"en":n,"ru":p["ru"] or n,"el":p["el"] or "","tr":p["tr"] or "","x":round(x,1),"y":round(y,1),
                   "alt":p["alt"],"coast":round(c,1),"kind":{"city":3,"town":2,"village":1}[p["place"]],"sea":ns["k"],"m":M})
data={"W":O["W"],"H":O["H"],"LAT1":O["LAT1"],"sc":round(sc,3),"d":O["d"],"places":places,"sea":sea,
      "period":"2021–2025","seaPeriod":"2023–2025","stations":list(ST)}
os.makedirs(OUT,exist_ok=True)
json.dump(data,open(os.path.join(OUT,"climate.json"),"w"),ensure_ascii=False,separators=(",",":"))
print(len(places),"places",os.path.getsize(os.path.join(OUT,"climate.json")),"bytes")
# check against all stations after calibration
for s,v in ST.items():
    c=coast_km(v[0],v[1]); tx,tn,prf,rdf=corr((v[0],v[1],v[2],c)); mo=model_at(v[0],v[1],v[2],tx,tn,prf)
    print(f"{s:10} tx {sum(abs(mo[m][0]-v[3][m]) for m in range(12))/12:.1f} tn {sum(abs(mo[m][1]-v[4][m]) for m in range(12))/12:.1f} rain {sum(x[2] for x in mo):.0f}/{sum(v[5]):.0f} days {sum(mo[m][3]*rdf[m] for m in range(12)):.0f}/{sum(v[6]):.0f}")
