"""Cocokkan ekspor JSON dengan keempat lembar BPS, termasuk baris Indonesia."""
import json
import xml.etree.ElementTree as ET
from pathlib import Path
from zipfile import ZipFile

folder = Path(__file__).resolve().parents[1] / "raw_data"
data = json.loads(next(folder.glob("*.json")).read_text(encoding="utf-8"))
provinsi = {row["wilayah"]: row for row in data}
assert len(data) == len(provinsi) == 38

for level in ("sd", "smp", "sma", "smk"):
    with ZipFile(folder / f"BPS_2024_2025_{level.upper()}.xlsx") as file:
        sheet = ET.fromstring(file.read("xl/worksheets/sheet1.xml"))
    rows = [[c.findtext("{*}v") for c in r] for r in sheet.findall(".//{*}row")[1:]]
    angka = {nama: list(map(int, nilai)) for nama, *nilai in rows}
    nasional = angka.pop("Indonesia")
    assert len(rows) == 39 and angka.keys() == provinsi.keys()
    assert nasional == [sum(col) for col in zip(*angka.values())], level
    for nama, nilai in angka.items():
        row = provinsi[nama]
        detail = row["detail"][level]
        assert [detail["negeri"], detail["swasta"], row[level], detail["guru"], detail["murid"]] == [
            nilai[0], nilai[1], nilai[2], nilai[5], nilai[8]
        ], (level, nama)
        assert nilai[0] + nilai[1] == nilai[2]
    print(level.upper(), nasional[2], nasional[5], nasional[8])

for row in data:
    for key in ("negeri", "swasta", "guru", "murid"):
        assert sum(d[key] for d in row["detail"].values()) == row[key], (row["wilayah"], key)
    assert row["totalSekolah"] == row["negeri"] + row["swasta"]
print("Lulus untuk 38 provinsi, 4 jenjang dan total nasional.")
