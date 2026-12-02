"""A YouTube /live/ URL can refer to an ordinary video or replay; oEmbed has no live-status field."""
import json
import os
import sys
import tempfile
import urllib.request
from unittest.mock import patch

os.environ["PEAKCUT_DATA"] = tempfile.mkdtemp(prefix="pc-preview-")
os.environ["DATABASE_URL"] = ""
sys.path.insert(0, ".")

from studio import media


class Response:
    def __enter__(self):
        return self

    def __exit__(self, *_args):
        return None

    def read(self, _limit):
        return json.dumps({"title": "Video replay", "author_name": "Creator"}).encode()


url = "https://www.youtube.com/live/91c96JtcIFg?si=example"
with patch.object(urllib.request, "urlopen", return_value=Response()):
    result = media._oembed(url)

assert result["title"] == "Video replay"
assert result["uploader"] == "Creator"
assert result["is_live"] is False
print("PASS a /live/ URL is not assumed to be a currently live stream")
