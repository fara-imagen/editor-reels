"""Audio de las 3 versiones del guante: python3 scripts/mix_versiones.py 1 mudo.mp4 salida.mp4 (liviana para redes)."""
import glob, os, subprocess, sys
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
S = {'1': ('video.mp4', 59.2, [(1.0,'pop',.4),(4.7,'whoosh_rev',.35),(11.65,'whoosh_short',.6),(12.98,'pop',.5),(15.6,'whoosh_short_alt',.5),(19.5,'whoosh_short',.6),(23.8,'pop_alt',.5),(24.99,'hit_deep',1),(28.1,'whoosh_short_alt',.5),(32.25,'tick',.5),(36.7,'whoosh_short',.6),(41.0,'whoosh_short_alt',.4),(47.7,'whoosh_short',.6),(51.7,'hit_deep',1),(54.45,'whoosh_short_alt',.4),(57.0,'brand_hit',.7)]),
     '2': ('video.mp4', 59.2, [(.4,'pop',.6),(14.75,'pop_alt',.5),(22.05,'pop_alt',.5),(37.05,'pop',.5),(44.45,'pop_alt',.5),(51.65,'hit_deep',1),(52.95,'hit_soft',.9),(54.5,'whoosh_short',.4),(57.0,'brand_hit',.7)]),
     '3': ('video3.mp4', 1751/30, [(.05,'pop',.4),(3.6,'whoosh_short',.4),(14.8,'whoosh_short',.5),(16.35,'pop',.4),(22.6,'whoosh_short_alt',.5),(24.55,'hit_soft',.8),(25.85,'hit_soft',.8),(27.15,'hit_soft',.8),(28.45,'hit_deep',.9),(31.35,'whoosh_short',.4),(32.6,'stamp',.6),(33.65,'ding',.35),(36.0,'whoosh_short',.5),(44.0,'pop',.4),(46.05,'stamp',.7),(50.85,'hit_deep',1),(56.0,'brand_hit',.7)])}
v, mudo, sal = sys.argv[1:]
src, dur, sfx = S[v]
ins, fl = ['-i', mudo, '-i', f'{R}/public/{src}', '-i', f'{R}/public/musica.mp3'], []
F = 'aresample=48000,aformat=channel_layouts=stereo'
for i, (t, f, vol) in enumerate(sfx):
    ins += ['-i', glob.glob(f'{R}/public/sfx/{f}.*')[0]]
    fl.append(f'[{i+3}:a]{F},volume={vol},adelay={int(t*1000)}:all=1[s{i}]')
fl += [f'[1:a]{F}[v]', f'[2:a]{F},volume=-27dB,afade=t=in:d=0.6,afade=t=out:st={dur-1.8}:d=1.8[m]',
       '[v][m]' + ''.join(f'[s{i}]' for i in range(len(sfx))) + f'amix=inputs={len(sfx)+2}:normalize=0:duration=first,alimiter=limit=0.89:level=false[a]']
subprocess.run(['ffmpeg', '-v', 'error', '-y', *ins, '-filter_complex', ';'.join(fl), '-map', '0:v', '-map', '[a]', '-c:v', 'libx264', '-preset', 'slow', '-crf', '21', '-maxrate', '6M', '-bufsize', '12M', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-map_metadata', '-1', '-movflags', '+faststart', sal], check=True)
