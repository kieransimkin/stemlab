"""Exercise the actual Tk controls, analysis ZIP and local timeline using a generated tone."""
import argparse
import http.cookiejar
import json
import math
import struct
import tempfile
import time
import tkinter as tk
from pathlib import Path
from tkinter import ttk
import urllib.request
import wave
from unittest.mock import patch
import zipfile

from stemlab.wizard import launch


def descendants(parent):
    for widget in parent.winfo_children():
        yield widget
        yield from descendants(widget)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--screenshot", type=Path, help="Optional Windows capture of the wizard window")
    args = parser.parse_args()
    if args.screenshot:
        # Render on an unshown Windows desktop so capture never covers the user's work.
        import ctypes
        import uuid
        api = ctypes.WinDLL("user32", use_last_error=True)
        api.CreateDesktopW.restype = ctypes.c_void_p
        api.SetThreadDesktop.argtypes = [ctypes.c_void_p]
        desktop = api.CreateDesktopW(str(uuid.uuid4()), None, None, 0, 0x1ff, None)
        if not desktop or not api.SetThreadDesktop(desktop):
            raise ctypes.WinError(ctypes.get_last_error())
    errors, opened = [], []
    with tempfile.TemporaryDirectory() as tmp:
        master = Path(tmp) / "Concert A.wav"
        with wave.open(str(master), "wb") as audio:
            audio.setparams((1, 2, 16000, 0, "NONE", ""))
            audio.writeframes(b"".join(struct.pack("<h", int(5000 * math.sin(i * 2 * math.pi * 440 / 16000)))
                                       for i in range(16000)))
        archive = master.with_suffix(".analysis.zip")

        def inspect_viewer(url):
            browser = urllib.request.build_opener(urllib.request.ProxyHandler({}),
                urllib.request.HTTPCookieProcessor(http.cookiejar.CookieJar()))
            with browser.open(url, timeout=10) as response:
                opened.append(response.status)
            return True

        original_loop = tk.Tk.mainloop

        def exercise(root):
            root.withdraw()
            widgets = list(descendants(root))
            def button(label):
                return next(w for w in widgets if isinstance(w, (ttk.Button, ttk.Checkbutton))
                            and w.cget("text") == label)
            def start():
                try:
                    for _ in range(4):
                        button("Next").invoke()
                    master_page = next(w.master for w in widgets if isinstance(w, ttk.Label)
                                       and w.cget("text") == "Master recording")
                    next(w for w in descendants(master_page) if isinstance(w, ttk.Button)
                         and w.cget("text") == "Browse…").invoke()
                    button("Next").invoke()
                    button("←").invoke()
                    for _ in range(5):
                        button("Next").invoke()
                    root.update()
                    if args.screenshot:
                        import ctypes
                        from PIL import ImageGrab
                        root.geometry("+32+32")
                        root.deiconify()
                        root.update()
                        root.after(250)
                        root.update()
                        hwnd = ctypes.windll.user32.GetParent(root.winfo_id())
                        pixels = ImageGrab.grab(window=hwnd).convert("RGB")
                        if max(high-low for low, high in pixels.getextrema()) < 32:
                            raise RuntimeError("Window capture was blank")
                        pixels.save(args.screenshot)
                        root.withdraw()
                    for _ in range(2):
                        button("Next").invoke()
                    button("Install required add-ons and prepare model runtimes").invoke()
                    button("Next").invoke()
                    button("Open result in StemEdit for inspection").invoke()
                    button("Analyse and save").invoke()
                    root.after(100, check)
                except Exception as exc:
                    errors.append(exc)
                    root.destroy()
            deadline = time.monotonic() + 240
            def check():
                try:
                    if not any(isinstance(w, ttk.Button) and w.cget("text") == "Close" for w in widgets):
                        if time.monotonic() > deadline:
                            raise TimeoutError("Wizard smoke exceeded four minutes")
                        root.after(100, check)
                        return
                    log = next(w for w in widgets if isinstance(w, tk.Text)).get("1.0", "end")
                    assert opened == [200], log
                    with zipfile.ZipFile(archive) as bundle:
                        assert bundle.testzip() is None
                        assert not json.loads(bundle.read("analysis.json"))["errors"]
                    root.tk.call(root.protocol("WM_DELETE_WINDOW"))
                except Exception as exc:
                    errors.append(exc)
                    root.destroy()
            root.after(100, start)
            original_loop(root)

        with patch.object(tk.Tk, "mainloop", exercise), patch("tkinter.filedialog.askopenfilename",
             return_value=str(master)), patch("webbrowser.open", inspect_viewer), patch(
             "tkinter.messagebox.showerror", side_effect=AssertionError("Unexpected modal dialog")):
            launch()
    if errors:
        raise errors[0]
    print("Nine Tk steps, archive integrity and StemEdit HTTP response verified.")


if __name__ == "__main__":
    main()

