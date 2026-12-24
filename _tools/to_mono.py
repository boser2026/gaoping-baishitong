import wave, sys, array, os

def convert(src, dst, target_rate=22050):
    with wave.open(src, 'rb') as w:
        nch = w.getnchannels()
        sw = w.getsampwidth()
        fr = w.getframerate()
        n = w.getnframes()
        raw = w.readframes(n)
    if sw != 2:
        raise SystemExit('expect 16-bit, got %d' % sw)
    a = array.array('h')
    a.frombytes(raw)
    if nch == 2:
        mono = array.array('h', [0]) * 0
        mono = array.array('h', ((a[i] + a[i + 1]) // 2 for i in range(0, len(a) - 1, 2)))
    elif nch == 1:
        mono = a
    else:
        raise SystemExit('unsupported channels %d' % nch)
    if fr != target_rate:
        ratio = fr / target_rate
        out_len = int(len(mono) / ratio)
        out = array.array('h', [0]) * 0
        prev = 0
        for i in range(out_len):
            pos = i * ratio
            i0 = int(pos)
            frac = pos - i0
            s0 = mono[i0] if i0 < len(mono) else prev
            s1 = mono[i0 + 1] if i0 + 1 < len(mono) else s0
            out.append(int(s0 + (s1 - s0) * frac))
        mono = out
    with wave.open(dst, 'wb') as w2:
        w2.setnchannels(1)
        w2.setsampwidth(2)
        w2.setframerate(target_rate)
        w2.writeframes(mono.tobytes())
    print(dst, os.path.getsize(dst), 'dur=%.1fs' % (len(mono) / target_rate))

if __name__ == '__main__':
    convert(sys.argv[1], sys.argv[2])
