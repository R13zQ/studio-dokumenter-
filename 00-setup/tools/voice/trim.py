#!/usr/bin/env python3
"""Trim only short silent pauses. usage: trim.py in.mp3 outdir
 - pauses < 0.20s are untouched
 - longer pauses are shortened to 0.10 + 0.30*(pause-0.10) (natural rhythm kept)
 - leading/trailing silence trimmed to 0.05s
Writes: voiceover-trimmed.wav (48k mono, used by the video), voiceover-trimmed.mp3 (for CapCut), cuts.json"""
import subprocess, re, json, sys, os
src, out = sys.argv[1], sys.argv[2]
os.makedirs(out, exist_ok=True)
dur = float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',src]))
log = subprocess.run(['ffmpeg','-hide_banner','-i',src,'-af','silencedetect=noise=-38dB:d=0.12','-f','null','-'],capture_output=True,text=True).stderr
st=[float(x) for x in re.findall(r'silence_start: ([\d.]+)',log)]
en=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',log)]
if len(en)<len(st): en.append(dur)
keep=[]; cuts=[]; cur=0.0
for s,e in zip(st,en):
    p=e-s
    if s<0.05: # leading
        keep_len=0.05
    elif e>=dur-0.01: # trailing
        keep_len=0.05
    elif p<0.20: continue
    else: keep_len=0.10+0.30*(p-0.10)
    if p-keep_len<0.02: continue
    a=s+keep_len/2; b=e-keep_len/2
    keep.append((cur,a)); cur=b
    cuts.append({'orig_pause_start':round(s,3),'orig_pause_len':round(p,3),'new_pause_len':round(keep_len,3),'removed':round(p-keep_len,3)})
keep.append((cur,dur))
import numpy as np, wave
SR=48000
raw=subprocess.run(['ffmpeg','-v','error','-i',src,'-ar',str(SR),'-ac','1','-f','s16le','-'],capture_output=True,check=True).stdout
pcm=np.frombuffer(raw,np.int16).astype(np.float32)
fade_n=int(0.004*SR)
chunks=[]
for a,b in keep:
    i0=max(0,min(len(pcm),round(a*SR))); i1=max(i0,min(len(pcm),round(b*SR)))
    if i1<=i0: continue
    seg=pcm[i0:i1].copy()
    fn=min(fade_n,len(seg)//2)
    if fn>0:
        seg[:fn]*=np.linspace(0,1,fn,dtype=np.float32)
        seg[-fn:]*=np.linspace(1,0,fn,dtype=np.float32)
    chunks.append(seg)
out_pcm=np.concatenate(chunks).clip(-32768,32767).astype(np.int16) if chunks else np.zeros(0,np.int16)
with wave.open(f'{out}/voiceover-trimmed.wav','wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(out_pcm.tobytes())
subprocess.run(['ffmpeg','-y','-v','error','-i',f'{out}/voiceover-trimmed.wav','-b:a','256k',f'{out}/voiceover-trimmed.mp3'],check=True)
nd=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'{out}/voiceover-trimmed.wav']))
json.dump({'original_duration':round(dur,3),'trimmed_duration':round(nd,3),'removed_total':round(dur-nd,3),'cuts':cuts},open(f'{out}/cuts.json','w'),indent=1)
print(f'original {dur:.3f}s -> trimmed {nd:.3f}s (removed {dur-nd:.3f}s in {len(cuts)} cuts)')
for c in cuts: print(c)
