from pathlib import Path
import sqlite3

import pandas as pd
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

DB = Path(__file__).resolve().parents[1] / "data" / "clinica.sqlite"
GRUPOS = {"prevision": "previsión", "especialidad": "especialidad", "tipo": "tipo"}

app = FastAPI(title="Clínica Aleph")
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["GET"])


@app.get("/")
def inicio():
    return {"mensaje": "Bienvenido a la API de la Clínica Aleph"}


@app.get("/api/esperas")
def esperas(por: str = "prevision", tipo: str = "Todos"):
    if por not in GRUPOS:
        raise HTTPException(400, "por debe ser prevision, especialidad o tipo")
    if not DB.exists():
        raise HTTPException(500, "Falta data/clinica.sqlite: ejecuta H2")

    con = sqlite3.connect(DB)
    datos = pd.read_sql(
        """SELECT especialidad, "previsión", tipo, espera_min FROM atenciones
           WHERE estado = 'Atendida' AND espera_min IS NOT NULL""", con)
    con.close()

    if tipo != "Todos":
        datos = datos[datos["tipo"] == tipo]

    r = datos.groupby(GRUPOS[por])["espera_min"].agg(["count", "mean", "median"]).round(1)
    filas = [
        {"grupo": g, "atenciones": int(f["count"]),
         "promedio": float(f["mean"]), "mediana": float(f["median"])}
        for g, f in r.sort_values("median", ascending=False).iterrows()
    ]
    brecha = float(r["median"].max() - r["median"].min()) if len(r) else 0
    return {"filas": filas, "brecha": brecha}