import hashlib,json,math
from pathlib import Path
source=Path("target/validation/site-field-references-natural-20261010.json")
data=json.loads(source.read_bytes())
def distance(a,b):
    lat1,lat2=map(math.radians,[a[0],b[0]])
    h=math.sin((lat2-lat1)/2)**2+math.cos(lat1)*math.cos(lat2)*math.sin(math.radians(b[1]-a[1])/2)**2
    return 2*6371.0088*math.atan2(math.sqrt(min(h,1)),math.sqrt(max(1-h,0)))
def expected(f,point):
    now=f["available_at_unix_nanos"];cfg=f["config"];measure=f["measure"]
    eligible=[]
    for index,item in enumerate(f["inputs"]):
        m=item["motion"];v=m[measure];loc=m["location"]
        if v["peaks"] is None or v["valid_grid_end_exclusive_utc"] is None or loc is None:continue
        age=now-v["valid_grid_end_exclusive_utc"]+20_000_000
        if item["expiry_unix_nanos"]<=now or age>=cfg["maximum_data_age_nanos"] or m["clipped"] is True or m["amplitude_recommendation"]=="exclude":continue
        assert age>=0 and m["available_at_utc"]<=now
        eligible.append((index,item["site_id"],max(v["peaks"]["north"],v["peaks"]["east"]),(loc["latitude_deg"],loc["longitude_deg"]),age))
    eligible=[v for v in eligible if sum(w[1]==v[1] for w in eligible)==1]
    result={"value_si":None,"total_sigma_ln":None,"winning_input":None,"contributing_inputs":[],"nearest_eligible_input_km":None,"oldest_data_age_nanos":None,"clipped":None,"extrapolated":True,"mmi":None,"mmi_total_sigma":None}
    for i,_,amp,loc,age in eligible:
        d=distance(point,loc)
        result["nearest_eligible_input_km"]=min(d,result["nearest_eligible_input_km"] if result["nearest_eligible_input_km"] is not None else d)
        if d>cfg["radius_km"]:continue
        value=amp*max(d,1)**(-cfg["decay_exponent"])
        result["contributing_inputs"].append(i)
        result["oldest_data_age_nanos"]=max(age,result["oldest_data_age_nanos"] or 0)
        if result["value_si"] is None or value>result["value_si"]:result["value_si"],result["winning_input"]=value,i
    nearest=result["nearest_eligible_input_km"]
    result["extrapolated"]=nearest is None or nearest>cfg["extrapolation_radius_km"]
    if result["contributing_inputs"] and all(f["inputs"][i]["motion"]["clipped"] is False for i in result["contributing_inputs"]):result["clipped"]=False
    if result["value_si"] is not None and result["value_si"]>0 and f["include_mmi"]:
        coefficients=(1.78,1.55,-1.60,3.70,1.57,.66) if measure=="pga" else (3.78,1.47,2.89,3.16,.53,.63)
        a,b,c,d,threshold,sigma=coefficients;x=math.log10(result["value_si"]*100)
        raw=a+b*x if x<=threshold else c+d*x
        result["mmi"]={"value":max(1,min(10,raw)),"sigma":sigma,"basis":measure,"conversion_model":"worden2012_california_"+measure+"_to_mmi","clipped":raw<1 or raw>10}
    return result
cases=[]
for context in data["contexts"]:
    for record in context["records"]:
        f=record["envelope"]["payload"];g=f["config"]["grid"]
        points=[(g["max_latitude_deg"]-(i+.5)*(g["max_latitude_deg"]-g["min_latitude_deg"])/g["rows"],g["min_longitude_deg"]+(j+.5)*(g["max_longitude_deg"]-g["min_longitude_deg"])/g["columns"]) for i in range(g["rows"]) for j in range(g["columns"])]
        for item in f["inputs"]:
            loc=item["motion"]["location"]
            if loc:points.extend([(loc["latitude_deg"],loc["longitude_deg"]),(loc["latitude_deg"]+.01,loc["longitude_deg"]+.01)])
        cases.append({"context":context["context"],"original_ordinal":record["original_ordinal"],"points":[{"latitude":lat,"longitude":lon,"expected":expected(f,(lat,lon))} for lat,lon in points]})
output={"evidence":"development-only retained original inputs; independent scalar nominal-surface operator checks, no model selection or accuracy claim","source_sha256":hashlib.sha256(source.read_bytes()).hexdigest(),"cases":cases}
path=Path("target/validation/nominal-site-natural-reference-20261010.json");path.write_bytes(json.dumps(output,sort_keys=True,separators=(",",":"),allow_nan=False).encode())
print(json.dumps({"records":len(cases),"points":sum(len(c["points"]) for c in cases),"sha256":hashlib.sha256(path.read_bytes()).hexdigest(),"bytes":path.stat().st_size}))
