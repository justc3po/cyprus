import json, urllib.request, time
d=json.load(open("places_raw.json"))
P=[]
for e in d["elements"]:
    t=e["tags"]
    if t.get("place") not in ("city","town","village"): continue
    P.append({"id":e["id"],"lat":round(e["lat"],5),"lon":round(e["lon"],5),"place":t["place"],
      "el":t.get("name:el") or t.get("name"),"en":t.get("name:en") or t.get("int_name") or t.get("name"),
      "ru":t.get("name:ru"),"tr":t.get("name:tr"),"he":t.get("name:he"),"pop":t.get("population")})
# elevation
for i in range(0,len(P),100):
    ch=P[i:i+100]
    url="https://api.open-meteo.com/v1/elevation?latitude="+",".join(str(p["lat"]) for p in ch)+"&longitude="+",".join(str(p["lon"]) for p in ch)
    r=json.load(urllib.request.urlopen(url))
    for p,e in zip(ch,r["elevation"]): p["alt"]=round(e)
    time.sleep(0.5)
json.dump(P,open("places.json","w"),ensure_ascii=False)
cells={}
for p in P:
    k=(round(p["lat"]*10)/10, round(p["lon"]*10)/10)
    cells.setdefault(k,[]).append(p["alt"])
print(len(P),"places",len(cells),"cells")
C=[{"lat":k[0],"lon":k[1],"alt":round(sum(v)/len(v)),"n":len(v)} for k,v in cells.items()]
json.dump(C,open("cells.json","w"))
print(min(p["alt"] for p in P), max(p["alt"] for p in P))
