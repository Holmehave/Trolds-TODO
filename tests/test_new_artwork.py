"""Regression checks for the five shared task/reward troll illustrations."""
import unittest
from pathlib import Path
import app

class NewArtworkTests(unittest.TestCase):
    def test_artwork_is_registered_and_genuine_webp(self):
        expected = {
            "task": {"task-18": "Familiesamvær", "task-19": "Fyld vandflasken op"},
            "reward": {
                "reward-17": "Penge på skolen",
                "reward-18": "V-Bucks til Fortnite",
                "reward-19": "Kørsel",
            },
        }
        for group, items in expected.items():
            for key, name in items.items():
                with self.subTest(key=key):
                    self.assertEqual(app.ART[group][key], name)
                    path = app.PWA_DIR / "art" / f"{key}.webp"
                    blob = path.read_bytes()
                    self.assertTrue(blob.startswith(b"RIFF"))
                    self.assertEqual(blob[8:12], b"WEBP")
                    self.assertEqual(blob[12:16], b"VP8X")
                    self.assertTrue(blob[20] & 0x10, "Icon must have alpha transparency")
                    self.assertEqual(app.PWA_ASSETS[f"/pwa/art/{key}.webp"],
                                     (f"art/{key}.webp", "image/webp"))
                    self.assertIn(f"/pwa/art/{key}.webp",app.artwork(key))

if __name__ == "__main__":
    unittest.main()
