# Adds "g" (silent gaps between verses, in ms) to audio/<reciter>/timings.json.
# The player uses these to shorten or skip the pause after each verse.
import json, re, subprocess, sys, pathlib
for rec in sys.argv[1:] or ['ayyoub', 'hudhaifi']:
    p = pathlib.Path('audio', rec, 'timings.json'); T = json.loads(p.read_text())
    for sid, s in T.items():
        out = subprocess.run(['ffmpeg', '-hide_banner', '-i', f'audio/{rec}/{int(sid):03d}.mp3', '-af',
                              'silencedetect=noise=-40dB:d=0.8', '-f', 'null', '-'], capture_output=True, text=True).stderr
        st = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', out)]
        en = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', out)]
        d = s.get('d') or 0
        g = [[round(a * 1000), round(b * 1000)] for a, b in zip(st, en) if a > 0.3 and (not d or b * 1000 < d - 300)]
        s['g'] = g
    p.write_text(json.dumps(T, separators=(',', ':')))
    print(rec, sum(len(s['g']) for s in T.values()), 'gaps in', len(T), 'surahs')
