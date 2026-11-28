from calib import ST, station_bias, blend
from geo import model_at, coast_km
pos={s:(v[0],v[1],v[2],coast_km(v[0],v[1])) for s,v in ST.items()}
TRAIN=["Paphos","Larnaca","Athalassa","Prodromos"]; TEST=["Limassol","Polis","Paralimni","Saittas"]
B={s:station_bias(s,model_at) for s in TRAIN}
def err(name, mo):
    la,lo,alt,tx,tn,prr,rd=ST[name]
    e=lambda i,ref: sum(abs(mo[m][i]-ref[m]) for m in range(12))/12
    return e(0,tx),e(1,tn),sum(mo[m][2] for m in range(12)),sum(prr),sum(mo[m][3] for m in range(12)),sum(rd)
print("station   | raw MAE tmax tmin | calibrated MAE tmax tmin | rain mm raw/cal/ref | rain days raw/cal/ref")
for s in TEST:
    la,lo,alt=ST[s][:3]
    raw=model_at(la,lo,alt); b=blend(B,pos[s],pos)
    cal=model_at(la,lo,alt,b["tx"],b["tn"],b["pr"])
    r=err(s,raw); c=err(s,cal)
    print(f"{s:10}| {r[0]:4.1f} {r[1]:4.1f}           | {c[0]:4.1f} {c[1]:4.1f}                  | {r[2]:4.0f}/{c[2]:4.0f}/{c[3]:4.0f}       | {r[4]:3.0f}/{c[4]:3.0f}/{c[5]:3.0f}")
