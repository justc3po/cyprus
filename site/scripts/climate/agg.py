import json, glob, os, math
from collections import defaultdict
def monthly(fn):
    d=json.load(open(fn)); dd=d["daily"]
    acc=defaultdict(lambda: defaultdict(list))
    for i,t in enumerate(dd["time"]):
        y,m=int(t[:4]),int(t[5:7])
        if y<2021: continue
        for k in ("temperature_2m_max","temperature_2m_min","sunshine_duration","wind_speed_10m_max","relative_humidity_2m_mean","precipitation_sum"):
            v=dd[k][i]
            if v is not None: acc[m][k].append(v)
        p=dd["precipitation_sum"][i]
        acc[m]["years"].append(y)
        acc[(m,y)]["p"].append(p or 0)
        acc[(m,y)]["rd"].append(1 if (p or 0)>=1 else 0)
        acc[(m,y)]["hot"].append(1 if (dd["temperature_2m_max"][i] or 0)>=35 else 0)
        acc[(m,y)]["frost"].append(1 if (dd["temperature_2m_min"][i] if dd["temperature_2m_min"][i] is not None else 9)<=0 else 0)
    out=[]
    for m in range(1,13):
        ys=sorted(set(acc[m]["years"]))
        mean=lambda k: sum(acc[m][k])/len(acc[m][k])
        yr=lambda k: sum(sum(acc[(m,y)][k]) for y in ys)/len(ys)
        out.append({"tx":round(mean("temperature_2m_max"),1),"tn":round(mean("temperature_2m_min"),1),
            "pr":round(yr("p")),"rd":round(yr("rd"),1),"sun":round(mean("sunshine_duration")/3600,1),
            "wind":round(mean("wind_speed_10m_max")),"rh":round(mean("relative_humidity_2m_mean")),
            "hot":round(yr("hot"),1),"frost":round(yr("frost"),1)})
    return d["elevation"], out
if __name__=="__main__":
    for fn in sorted(glob.glob("raw/*.json")):
        el,o=monthly(fn); print(fn,el)
        for m,x in enumerate(o,1): print(m,x)
