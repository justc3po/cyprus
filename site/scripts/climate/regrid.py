import json, os, glob
P=json.load(open("places.json"))
have={tuple(map(float,os.path.basename(f)[:-5].split("_"))):f for f in glob.glob("raw/*.json")}
G=0.2
cells={}
for p in P:
    k=(round(p["lat"]/G),round(p["lon"]/G))
    cells.setdefault(k,[]).append(p)
C=[]
for k,ps in cells.items():
    alt=round(sum(p["alt"] for p in ps)/len(ps))
    # reuse an existing 0.1 file inside this 0.2 cell if any
    reuse=None
    for (la,lo),f in have.items():
        if (round(la/G),round(lo/G))==k: reuse=(la,lo); break
    if reuse:
        alt_r=json.load(open(have[reuse]))["elevation"]
        C.append({"key":list(k),"lat":reuse[0],"lon":reuse[1],"alt":round(alt_r),"reuse":True})
    else:
        C.append({"key":list(k),"lat":round(k[0]*G,2),"lon":round(k[1]*G,2),"alt":alt,"reuse":False})
json.dump(C,open("cells2.json","w"))
print(len(C),"cells,",sum(c["reuse"] for c in C),"reused")
