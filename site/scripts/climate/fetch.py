import json, urllib.request, urllib.error, time, os
C=json.load(open("cells2.json"))
V="temperature_2m_max,temperature_2m_min,precipitation_sum,sunshine_duration,wind_speed_10m_max,relative_humidity_2m_mean"
def get(url):
    for a in range(60):
        try: return json.load(urllib.request.urlopen(url, timeout=120))
        except urllib.error.HTTPError as e:
            body=e.read()[:200]; print("HTTP",e.code,body, flush=True)
            if b"Daily" in body: raise SystemExit("limit: "+body.decode())
            time.sleep(300 if b"Hourly" in body else 90)
        except Exception as e:
            print("ERR",e, flush=True); time.sleep(10)
    raise SystemExit("failed "+url)
for i,c in enumerate(C):
    if c["reuse"]: continue
    fn=f"raw2/{c['lat']}_{c['lon']}.json"
    if os.path.exists(fn): continue
    url=(f"https://archive-api.open-meteo.com/v1/archive?latitude={c['lat']}&longitude={c['lon']}&elevation={c['alt']}"
         f"&start_date=2021-01-01&end_date=2025-12-31&daily={V}&timezone=Asia/Nicosia&wind_speed_unit=kmh")
    json.dump(get(url),open(fn,"w")); print(i,fn,flush=True); time.sleep(35)
S={"latchi":(35.06,32.40),"coral-bay":(34.86,32.33),"paphos":(34.74,32.38),"pissouri":(34.63,32.70),"limassol":(34.64,33.05),
   "larnaca":(34.88,33.67),"ayia-napa":(34.96,34.00),"protaras":(35.02,34.09),"famagusta":(35.14,33.97),"karpas":(35.58,34.42),
   "kyrenia":(35.36,33.33),"morphou":(35.22,32.92),"pomos":(35.17,32.56)}
for k,(la,lo) in S.items():
    fn=f"sea/{k}.json"
    if os.path.exists(fn): continue
    url=f"https://marine-api.open-meteo.com/v1/marine?latitude={la}&longitude={lo}&hourly=sea_surface_temperature&start_date=2023-01-01&end_date=2025-12-31&timezone=Asia/Nicosia"
    json.dump(get(url),open(fn,"w")); print("sea",k,flush=True); time.sleep(10)
print("DONE",flush=True)
