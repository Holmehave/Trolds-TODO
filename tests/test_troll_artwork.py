"""Check newly redrawn WebP artwork remains usable by app and HA."""
import unittest
from pathlib import Path
import app


class TrollArtworkTests(unittest.TestCase):
    def test_refreshed_images_are_valid_transparent_webp(self):
        names = [f"task-{n:02d}" for n in range(1, 20)]
        names += [f"reward-{n:02d}" for n in list(range(1, 11)) + [17, 18, 19]]
        for name in names:
            with self.subTest(image=name):
                kind = "task" if name.startswith("task") else "reward"
                self.assertIn(name, app.ART[kind])
                image = app.PWA_DIR / "art" / f"{name}.webp"
                content = image.read_bytes()
                self.assertEqual(content[:4], b"RIFF")
                self.assertEqual(content[8:12], b"WEBP")
                self.assertEqual(content[12:16], b"VP8X")
                self.assertTrue(content[20] & 0x10, "Alpha flag required")
                self.assertEqual(content[24:27], bytes([127, 0, 0]))
                self.assertEqual(content[27:30], bytes([127, 0, 0]))
                self.assertIn(f"/pwa/art/{name}.webp", app.PWA_ASSETS)


if __name__ == "__main__":
    unittest.main()
