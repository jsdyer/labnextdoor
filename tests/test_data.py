import json, unittest
from pathlib import Path


class Data(unittest.TestCase):
    def test_references(self):
        data = json.loads(
            (Path(__file__).resolve().parents[1] / "web/data/labs.json").read_text()
        )
        self.assertIn(data["first"], [c["id"] for c in data["cases"]])
        for c in data["cases"]:
            self.assertTrue(
                c["min"] <= c["start"] <= c["max"] and c["finding"] and c["access"]
            )
            self.assertTrue(
                c["links"]
                and all(u.startswith("https://") for u in c["links"].values())
            )
            if c.get("doi"):
                self.assertIn("https://doi.org/" + c["doi"], c["links"].values())
