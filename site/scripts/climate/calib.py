"""Station-calibrated monthly climate for every place.
Model: Open-Meteo archive (ECMWF) daily 2021-2025 on 0.2° cells, moved to each place's height (lapse 6.5 °C/km).
Calibration: bias of the model at Cyprus Met Service stations (model - normal for tmax/tmin, normal/model for rain),
spread to places by inverse-distance weighting in (km, height, distance-to-sea) space."""
import json, math, os
from collections import defaultdict
LAPSE=0.0065
ST={ # name: lat, lon, alt, tx, tn, pr, rd   (Cyprus Met Service normals as published in Wikipedia's Climate of Cyprus tables)
 "Paphos":(34.718,32.486,12,[17.0,16.9,18.5,21.3,24.4,27.7,29.9,30.4,28.8,26.6,22.4,18.6],[8.0,7.6,8.7,11.3,14.5,17.8,20.4,21.0,18.8,16.4,12.6,9.7],[80.2,64.2,34.3,18.7,5.3,1.6,.3,0,3.8,18,66.4,93.9],[9.9,8,5.5,4.1,1.3,.3,.1,0,.6,2.5,5.8,8.7]),
 "Larnaca":(34.875,33.625,2,[16.8,16.8,19.1,22.5,26.5,30.3,32.4,32.7,30.9,28.1,22.6,18.3],[7.5,6.9,8.7,11.7,16.0,19.8,22.2,22.6,19.9,17.1,12.5,9.2],[77.6,40.9,34.4,17.7,8.8,2.7,.6,.4,7.1,13.8,53.1,94.5],[7.9,5.7,4.5,3.1,.7,.3,.1,.1,.5,2.1,4.7,8]),
 "Athalassa":(35.141,33.396,162,[15.8,16.6,20.0,24.7,29.8,34.4,37.5,37.4,34.0,29.2,22.7,17.7],[5.7,5.8,7.6,10.8,15.3,19.8,22.6,22.5,19.4,15.9,10.8,7.3],[54.7,42,33.2,23.5,20.3,12.1,3.4,1.9,6.1,21.6,41.5,83.8],[7.7,6.2,5.2,3.6,2.4,1.3,.3,.2,.8,2.3,5,8.3]),
 "Prodromos":(34.95,32.83,1380,[6.3,6.6,10.3,15.1,20.5,25.0,28.1,27.9,24.4,19.6,12.8,8.0],[.7,.3,2.8,6.3,11.1,15.2,18.4,18.2,14.9,11.3,6.2,2.5],[133.4,123.6,82.3,56.9,26,40,12.1,10,9.5,24,102.5,169.7],[12.4,11.2,9.8,6.7,3.7,2.1,.7,.7,1.4,3.5,7.4,11.2]),
 "Limassol":(34.685,33.040,8,[17.6,17.8,20.0,22.9,26.9,30.8,33.2,33.3,31.3,28.6,23.5,18.9],[8.8,8.5,10.4,13.1,16.7,20.1,22.4,22.7,20.6,17.7,13.5,10.1],[86.7,66.9,35.8,18.4,5.1,1.4,0,0,2.9,13.1,77.5,99.7],[9.3,7.1,5.6,3.3,1.1,.2,0,0,.3,1.9,5.5,8.8]),
 "Polis":(35.036,32.427,30,[16.4,16.3,18.5,21.5,26.1,30.5,33.5,33.3,29.9,26.5,21.9,17.8],[7.9,7.3,8.6,11.1,14.7,18.8,21.6,21.8,19.3,16.3,12.4,9.4],[79.9,67.1,37.6,24.7,7.2,1.5,.2,0,4.4,21.8,55.3,94.4],[10.1,8.3,6.5,4.2,1.8,.2,.1,0,.6,2.9,5.7,9.1]),
 "Paralimni":(35.038,33.983,70,[16.0,16.1,18.7,22.2,26.8,30.8,33.1,33.3,31.2,27.7,21.7,17.3],[8.6,7.9,9.7,12.5,16.8,20.6,23.4,23.7,20.9,18.0,13.4,10.1],[70,62,35,15,7.5,2.5,.5,.3,1.2,25,45,87],[8.2,5.6,4.7,3.5,1.2,.3,.1,.1,.6,2.5,4.9,7.3]),
 "Saittas":(34.866,32.917,640,[13.6,13.9,17.1,21.5,27.0,31.5,34.6,34.3,31.2,26.8,20.2,15.2],[3.2,3.1,4.7,8.0,12.2,16.1,18.9,18.7,15.7,12.5,8.1,4.7],[117.6,89,70.3,38.4,20.1,27.2,4.9,10.3,11.7,25.7,93.9,144],[10.3,9.1,8.4,5.5,2.7,2.1,.7,1.1,1.4,3.3,7,9.2]),
}
def daily(fn):
    d=json.load(open(fn))["daily"]; out=[]
    for i,t in enumerate(d["time"]):
        y=int(t[:4])
        if y<2021: continue
        out.append((y,int(t[5:7])-1,d["temperature_2m_max"][i],d["temperature_2m_min"][i],d["precipitation_sum"][i] or 0,
                    d["relative_humidity_2m_mean"][i],d["wind_speed_10m_max"][i]))
    return out
def monthly(rows, dtx=None, dtn=None, prf=None):
    """Monthly means; dtx/dtn: per-month additive shifts; prf: per-month rain factor (applied before counting wet days)."""
    dtx=dtx or [0]*12; dtn=dtn or [0]*12; prf=prf or [1]*12
    acc=defaultdict(lambda: defaultdict(float)); n=defaultdict(int); yrs=defaultdict(set)
    for y,m,tx,tn,p,rh,w in rows:
        if tx is None or tn is None: continue
        a=acc[m]; n[m]+=1; yrs[m].add(y)
        a["tx"]+=tx+dtx[m]; a["tn"]+=tn+dtn[m]; a["pr"]+=p*prf[m]; a["rd"]+=1 if p*prf[m]>=1 else 0
        a["rh"]+=rh or 0; a["w"]+=w or 0; a["hot"]+=1 if tx+dtx[m]>=35 else 0; a["fr"]+=1 if tn+dtn[m]<=0 else 0
    res=[]
    for m in range(12):
        a=acc[m]; k=n[m]; Y=len(yrs[m])
        res.append([a["tx"]/k,a["tn"]/k,a["pr"]/Y,a["rd"]/Y,a["rh"]/k,a["w"]/k,a["hot"]/Y,a["fr"]/Y])
    return res
def km(la1,lo1,la2,lo2): return math.hypot((la1-la2)*111.3,(lo1-lo2)*111.3*math.cos(math.radians(35)))
def dist(a,b):  # a,b: (lat,lon,alt,coast_km)
    return math.sqrt(km(a[0],a[1],b[0],b[1])**2+((a[2]-b[2])/40)**2+(2*(a[3]-b[3]))**2)+2
def station_bias(name, model_at):
    la,lo,alt,tx,tn,pr,rd=ST[name]; mo=model_at(la,lo,alt)
    return {"tx":[mo[m][0]-tx[m] for m in range(12)],"tn":[mo[m][1]-tn[m] for m in range(12)],
            "pr":[max(.4,min(2.5,(pr[m]+3)/(mo[m][2]+3))) for m in range(12)]}
def blend(biases, pos, stpos):
    w={s:1/dist(pos,stpos[s])**2 for s in biases}; W=sum(w.values())
    out={}
    for k in ("tx","tn"): out[k]=[sum(w[s]*biases[s][k][m] for s in biases)/W for m in range(12)]
    out["pr"]=[math.exp(sum(w[s]*math.log(biases[s]["pr"][m]) for s in biases)/W) for m in range(12)]
    return out
