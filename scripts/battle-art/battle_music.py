# The XP battle score and sounds: our own composition, played with recorded orchestra samples from VSCO 2 Community
# Edition (Versilian Studios, CC0: public domain). How to run it: README.md beside this file.
#   python battle_music.py <folder of VSCO 2 CE> <public/audio> <src/data/battle-sound-map.ts>
import os, re, subprocess, sys, tempfile

import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, fftconvolve, sosfilt

SRC, OUT, MAP = sys.argv[1:4]
SR = 44100
BPM = 132
BEAT = 60 / BPM
BAR = 4 * BEAT
BARS = 24
VERSION = 'v1'
rng = np.random.default_rng(5)
NAMES = {'C': 0, 'C#': 1, 'D': 2, 'D#': 3, 'E': 4, 'F': 5, 'F#': 6, 'G': 7, 'G#': 8, 'A': 9, 'A#': 10, 'B': 11, 'Bb': 10}


def midi(name):
    n, o = re.fullmatch(r'([A-G][#b]?)(-?\d)', name).groups()
    return NAMES[n] + 12 * (int(o) + 1)


def load(path):
    """A recording as stereo floats, from the moment it starts to sound."""
    rate, x = wavfile.read(path)
    x = x.astype(np.float64) / (np.iinfo(x.dtype).max if x.dtype.kind == 'i' else 1)
    x = np.column_stack([x, x]) if x.ndim == 1 else x[:, :2]
    if rate != SR:
        t = np.arange(0, len(x) - 1, rate / SR)
        x = np.column_stack([np.interp(t, np.arange(len(x)), x[:, c]) for c in (0, 1)])
    loud = np.abs(x).max(1)
    start = max(0, int(np.argmax(loud > loud.max() * .06)) - 120)
    x = x[start:]
    return x / np.abs(x).max()


def find(*parts):
    pattern = re.compile('.*'.join(re.escape(p) for p in parts))
    return sorted(p for p in FILES if pattern.search(p))


FILES = [os.path.join(d, f) for d, _, fs in os.walk(SRC, followlinks=True) for f in fs if f.endswith('.wav')]


OCTAVE = 12  # the library names its notes an octave below their real pitch (checked by measuring every recording)


class Instrument:
    def __init__(self, layer, *parts):
        self.notes = {}
        for path in find(*parts):
            named = re.search(r'_([A-G]#?-?\d)_', path)
            if not named or (layer and layer not in path):
                continue
            x = load(path)
            self.notes.setdefault(named.group(1), []).append(x)
        self.notes = {midi(k) + OCTAVE: v for k, v in self.notes.items()}
        self.turn = 0
        print(parts, 'range', min(self.notes), max(self.notes))

    def play(self, note, length, gain=1., release=.12, attack=0.):
        while note > max(self.notes) + 7:  # above what the player can reach: an octave down, never a squeaky recording
            note -= 12
        near = min(self.notes, key=lambda n: (abs(n - note), n))
        self.turn += 1
        x = self.notes[near][self.turn % len(self.notes[near])]
        step = 2 ** ((note - near) / 12)
        size = min(int((length + release) * SR), int((len(x) - 2) / step))
        t = np.arange(size) * step
        y = np.column_stack([np.interp(t, np.arange(len(x)), x[:, c]) for c in (0, 1)])
        fade = min(size, int(release * SR))
        y[size - fade:] *= np.linspace(1, 0, fade)[:, None] ** 1.5
        if attack:
            k = min(size, int(attack * SR))
            y[:k] *= np.linspace(0, 1, k)[:, None]
        return y * gain


def pan(x, p):
    return x * np.array([np.cos((p + 1) * np.pi / 4), np.sin((p + 1) * np.pi / 4)]) * 1.41


def filt(x, kind, hz, order=2):
    return sosfilt(butter(order, hz, kind, fs=SR, output='sos'), x, axis=0)


def room(seconds=2.6, bright=5200):
    n = int(seconds * SR)
    ir = rng.standard_normal((n, 2)) * np.exp(-np.arange(n) / SR * 6.2 / seconds)[:, None]
    ir = filt(filt(ir, 'low', bright), 'high', 170)
    ir[:int(.012 * SR)] = 0
    return ir / np.sqrt((ir ** 2).sum(0))


HALL = room()


class Track:
    """`loop`: whatever rings past the end carries on at the start."""
    def __init__(self, seconds, loop=False):
        self.n, self.loop = int(round(seconds * SR)), loop
        self.x = np.zeros((self.n, 2))

    def add(self, y, at, p=0., gain=1.):
        i = int(round(at * SR))
        y = pan(y, p) * gain
        if self.loop:
            np.add.at(self.x, (np.arange(i, i + len(y))) % self.n, y)
        elif i < self.n:
            y = y[:self.n - i]
            self.x[i:i + len(y)] += y

    def wet(self, amount):
        src = np.vstack([self.x, self.x]) if self.loop else self.x
        tail = np.column_stack([fftconvolve(src[:, c], HALL[:, c])[:len(src)] for c in (0, 1)])
        self.x = self.x + amount * (tail[self.n:] if self.loop else tail)
        return self


def tone(hz0, hz1, seconds, decay, shape='sine'):
    t = np.arange(int(seconds * SR)) / SR
    f = hz1 + (hz0 - hz1) * np.exp(-t * 14)
    ph = 2 * np.pi * np.cumsum(f) / SR
    y = np.sin(ph) if shape == 'sine' else sum(np.sin(ph * h) / h for h in range(1, 12))
    y = y * np.exp(-t * decay) * np.minimum(1, t / .003)
    return np.column_stack([y, y])


def whoosh(seconds, lo, hi, rise=True):
    n = int(seconds * SR)
    x = rng.standard_normal((n, 2))
    out, size = np.zeros((n, 2)), 2048
    window = np.hanning(size)[:, None]
    for i in range(0, n - size, size // 2):
        u = i / n
        c = lo * (hi / lo) ** (u if rise else 1 - u)
        out[i:i + size] += sosfilt(butter(2, [c * .7, min(c * 1.4, 20000)], 'band', fs=SR, output='sos'), x[i:i + size] * window, axis=0)
    u = np.linspace(0, 1, n)[:, None]
    return out * (u ** 2.2 if rise else np.sin(np.pi * u) ** 1.5)


cello = Instrument('_v2_', 'Cello Section', 'spic')
viola = Instrument('_v2_', 'Viola Section', 'spic')
violin = Instrument('_v2_', 'Violin Section', 'Spic')
bass = Instrument('', 'Contrabass', 'Spic')
bass_long = Instrument('_v3_', 'Contrabass', 'SusVib')
cello_long = Instrument('_v3_', 'Cello Section', 'susvib')
horn = Instrument('_v3_', 'F Horn', 'sus')
bone = Instrument('_v3_', 'Tenor Trombone', 'sus')
tuba = Instrument('_v3_', 'Tuba', 'sus')
drum_big = [load(p) for p in find('bdrum_fff_') + find('bdrum3_fff')]
drum_mid = [load(p) for p in find('BDrumNewhit_v6') + find('BDrumNewhit_v5')]
drum_soft = [load(p) for p in find('BDrumNewhit_v3')]
timpani = [load(p) for p in find('Timpani3_Hit_v4') + find('Timpani3_Hit_v3')]
timp_roll = [load(p) for p in find('Timpani3_Roll_v5')]
crash = load((find('crash_hit_fff_loose') + find('crash_hit_ff_loose'))[0])
gong = load(find('gong_hit_ff')[0])
anvil = load(find('Anvil_Hit1_v3')[0])


# The violin long notes are named without a trailing part: read them directly.
class Violins(Instrument):
    def __init__(self):
        self.notes, self.turn = {}, 0
        for path in find('VlnEns_susVib_', '_v2.wav'):
            self.notes[midi(re.search(r'susVib_([A-G]#?\d)_', path).group(1))] = [load(path)]
        self.notes = {k + OCTAVE: v for k, v in self.notes.items()}
        print('violins range', min(self.notes), max(self.notes))


violin_long = Violins()

# ── The score: D minor, 24 bars, two bars to a chord ──
#         root  third fifth (for the running strings)
CHORDS = [('D3', 3, 7)] * 2 + [('Bb2', 4, 7)] * 2 + [('F3', 4, 7)] * 2 + [('C3', 4, 7)] * 2 + [('D3', 3, 7)] * 2 + [('Bb2', 4, 7)] * 2 + [('G2', 3, 7)] * 2 + [('A2', 5, 7), ('A2', 4, 7)] \
    + [('Bb2', 4, 7)] * 2 + [('C3', 4, 7)] * 2 + [('D3', 3, 7)] * 2 + [('G2', 3, 7), ('A2', 4, 7)]
MELODY = [('D4', 3), ('F4', 1), ('A4', 4), ('Bb4', 3), ('A4', 1), ('F4', 4), ('C5', 3), ('A4', 1), ('G4', 2), ('F4', 2), ('G4', 6), ('E4', 1), ('F4', 1),
          ('D4', 1.5), ('F4', 1.5), ('A4', 1), ('D5', 4), ('D5', 3), ('C5', 1), ('Bb4', 2), ('F4', 2), ('Bb4', 3), ('A4', 1), ('G4', 2), ('Bb4', 2), ('A4', 4), ('C#5', 4),
          ('D5', 6), ('F5', 2), ('E5', 4), ('C5', 2), ('G4', 2), ('F5', 3), ('E5', 1), ('D5', 4), ('Bb4', 2), ('D5', 2), ('C#5', 4)]
assert sum(b for _, b in MELODY) == BARS * 4
RUN = ['r', 'r', '5', 'r', 'r', '8', 'r', 'r', '5', 'r', 'r', '8', 'r', '3', '5', '3']
ACCENT = {0: 1., 3: .85, 6: .9, 8: .75, 11: .85, 14: .8}
SIXTEENTH = BEAT / 4


def loose(ms=5):
    return rng.normal(0, ms / 1000)


def pulse():
    t = Track(BARS * BAR, True)
    for b, (root, third, fifth) in enumerate(CHORDS):
        r = midi(root)
        step = {'r': 0, '3': 12 + third, '5': fifth, '8': 12}
        for i, k in enumerate(RUN):
            at, g = b * BAR + i * SIXTEENTH, ACCENT.get(i, .42) * rng.uniform(.9, 1.05)
            t.add(cello.play(r + step[k], .2, .62 * g), at + abs(loose(4)), -.25)
            if b >= 8 or i % 2 == 0:
                t.add(viola.play(r + 12 + step[k] % 12, .17, .34 * g), at + abs(loose(4)), .3)
        for i in (0, 6, 12):
            t.add(bass.play(r - 12, .3, .6), b * BAR + i * SIXTEENTH, .1)
        if b % 2 == 0:
            t.add(cello_long.play(r, 2 * BAR, .24, .5, .25), b * BAR, -.4)
            t.add(cello_long.play(r + fifth, 2 * BAR, .2, .5, .25), b * BAR, .4)
            t.add(bass_long.play(r - 12, 2 * BAR, .3, .5, .2), b * BAR, 0)
        t.add(drum_soft[b % len(drum_soft)][:int(1.2 * SR)], b * BAR, 0, .5)
        t.add(drum_soft[(b + 1) % len(drum_soft)][:int(.9 * SR)], b * BAR + 3 * SIXTEENTH, 0, .28)
    return t.wet(.32)


def drums():
    t = Track(BARS * BAR, True)
    for b, (root, third, fifth) in enumerate(CHORDS):
        fill = b % 8 == 7
        beats = [(0, 1.), (3, .55), (6, .8), (8, .5), (11, .6), (14, .72)] if not fill else [(0, 1.), (3, .6), (6, .7), (8, .7), (10, .75), (11, .6), (12, .85), (13, .7), (14, .95), (15, .85)]
        for i, g in beats:
            for k in range(3):  # a row of drummers, never quite together
                bank = drum_big if i in (0, 6) and k == 0 else drum_mid
                t.add(bank[rng.integers(len(bank))][:int(1.6 * SR)], b * BAR + i * SIXTEENTH + abs(loose(9)), (-.6, .1, .6)[k], .42 * g)
            t.add(tone(120, 47, .5, 7), b * BAR + i * SIXTEENTH, 0, .34 * g)
        for i in range(16):  # sticks on the rims
            y = filt(rng.standard_normal((int(.03 * SR), 2)), 'high', 2600) * np.exp(-np.arange(int(.03 * SR)) / SR * 190)[:, None]
            t.add(y, b * BAR + i * SIXTEENTH + abs(loose(4)), .5 if i % 2 else -.5, .05 * ACCENT.get(i, .35))
        for i, g in ((0, .8), (10, .5)):
            r = (midi(root) - 38) % 12
            y = timpani[i % len(timpani)]
            s = 2 ** ((r if r < 7 else r - 12) / 12)
            t.add(np.column_stack([np.interp(np.arange(0, len(y) - 1, s), np.arange(len(y)), y[:, c]) for c in (0, 1)])[:int(1.5 * SR)], b * BAR + i * SIXTEENTH, .2, .5 * g)
        if b % 8 == 0:
            t.add(tone(90, 36, 2.6, 1.9), b * BAR, 0, .8)
            t.add(crash[:int(3.5 * SR)], b * BAR, .3, .34)
        if b % 8 == 7:
            t.add(whoosh(BAR, 500, 7000), b * BAR, 0, .5)
        r = midi(root)
        for i in (0, 3, 6):  # short low brass with the drums
            for n, g in ((r - 12, .5), (r - 5 if fifth == 7 else r, .3), (r, .34)):
                t.add(bone.play(max(n, 34), .2, g, .1), b * BAR + i * SIXTEENTH, -.2)
    return t.wet(.3)


def glory():
    t = Track(BARS * BAR, True)
    at = 0.
    for name, beats in MELODY:
        n, length = midi(name), beats * BEAT * .97
        for k, (p, d) in enumerate(((-.45, 0), (-.2, .011), (.05, .019))):  # a section of horns
            t.add((horn if k < 2 else bone).play(n - 12, length, .46 if k < 2 else .3, .22, .03), at + d, p)
        t.add(violin_long.play(n + 12, length, .34, .25, .06), at, .45)
        t.add(violin_long.play(n, length, .26, .25, .06), at + .01, .2)
        at += beats * BEAT
    for b, (root, third, fifth) in enumerate(CHORDS):
        r = midi(root)
        if b % 2 == 0 or CHORDS[b - 1] != CHORDS[b]:
            length = (2 if b + 1 < BARS and CHORDS[b + 1] == CHORDS[b] else 1) * BAR
            for n, g, p in ((r, .3, -.1), (r + fifth, .24, .25), (r + 12 + third if r + 12 + third < 62 else r + third, .22, .4)):
                t.add(bone.play(n, length * .96, g, .3, .05), b * BAR, p)
            t.add(tuba.play(r - 12, length * .96, .4, .3, .04), b * BAR, 0)
        for i in range(16):
            k = ['5', '8', '3', '8'][i % 4]
            t.add(violin.play(r + 24 + {'5': fifth - 12 if r > 48 else fifth, '8': 0, '3': third}[k], .13, .2 * ACCENT.get(i, .5)), b * BAR + i * SIXTEENTH + abs(loose(4)), .55)
    return t.wet(.42)


# ── The sounds ──
def chord(t, at, notes, length, gain, instruments):
    for k, n in enumerate(notes):
        for ins, g in instruments:
            t.add(ins.play(midi(n), length, gain * g, .3, .01), at + .004 * k, (k / max(1, len(notes) - 1) - .5))


def s_right():
    t = Track(.75)
    for i, f in enumerate((1174.7, 1760)):
        x = np.arange(int(.5 * SR)) / SR
        y = (np.sin(2 * np.pi * f * x + 1.6 * np.exp(-x * 16) * np.sin(2 * np.pi * f * 2.76 * x)) + .3 * np.sin(2 * np.pi * f * 2 * x)) * np.exp(-x * 9) * np.minimum(1, x / .002)
        t.add(np.column_stack([y, y]), i * .065, (-.2, .2)[i], .3)
    t.add(drum_mid[0][:int(.4 * SR)], 0, 0, .55)
    t.add(tone(170, 62, .22, 16), 0, 0, .5)
    return t.wet(.16)


def s_wrong():
    t = Track(1.)
    for n, g in ((33, .6), (34, .5), (40, .3)):
        t.add(filt(bone.play(max(n, 34), .28, g, .3), 'low', 900), 0, 0)
    t.add(tone(120, 34, .7, 6), 0, 0, .9)
    t.add(filt(drum_big[0][:int(.7 * SR)], 'low', 700), 0, 0, .8)
    return t.wet(.2)


def s_combo3():
    t = Track(1.7)
    t.add(whoosh(.26, 700, 6500), 0, 0, 1.1)
    chord(t, .2, ('D3', 'A3', 'D4', 'F4'), .34, .42, ((bone, 1), (horn, .9)))
    for k in range(3):
        t.add(drum_mid[k % len(drum_mid)][:int(1.1 * SR)], .2 + .008 * k, (-.5, 0, .5)[k], .5)
    t.add(tone(130, 45, .7, 6), .2, 0, .8)
    return t.wet(.35)


def s_combo5():
    t = Track(2.7)
    t.add(whoosh(.3, 500, 9000), 0, 0, 1.2)
    chord(t, .24, ('Bb2', 'F3', 'Bb3', 'D4'), .2, .4, ((bone, 1), (horn, .9)))
    chord(t, .50, ('C3', 'G3', 'C4', 'E4'), .2, .42, ((bone, 1), (horn, .9)))
    chord(t, .76, ('D3', 'A3', 'D4', 'F#4', 'A4'), .9, .44, ((bone, 1), (horn, 1)))
    for at in (.24, .5, .76):
        for k in range(3):
            t.add((drum_big if at == .76 else drum_mid)[k % len(drum_mid if at != .76 else drum_big)][:int(1.6 * SR)], at + .008 * k, (-.5, 0, .5)[k], .5)
    t.add(crash[:int(1.9 * SR)], .76, .2, .5)
    t.add(tone(120, 37, 1.3, 3), .76, 0, .9)
    return t.wet(.4)


def s_tick():
    t = Track(1.1)
    for k in range(4):
        t.add(drum_big[k % len(drum_big)][:int(.95 * SR)], .007 * k, (-.6, -.2, .2, .6)[k], .5)
    t.add(tone(130, 41, .8, 5), 0, 0, 1.)
    t.add(anvil[:int(.35 * SR)], 0, .2, .1)
    return t.wet(.4)


def s_go():
    t = Track(3.)
    chord(t, 0, ('D2', 'A2', 'D3', 'A3', 'D4'), 1.2, .5, ((bone, 1), (horn, .8)))
    t.add(tuba.play(26 + 12, 1.4, .9, .5), 0)
    t.add(bass_long.play(26 + 12, 1.4, .8, .5), 0)
    t.x = np.tanh(t.x * 1.6) / 1.2
    t.add(gong[:int(2.8 * SR)], 0, 0, .5)
    t.add(crash[:int(2.4 * SR)], 0, .3, .6)
    for k in range(4):
        t.add(drum_big[k % len(drum_big)][:int(2 * SR)], .007 * k, (-.6, -.2, .2, .6)[k], .55)
    t.add(tone(110, 31, 2.2, 1.8), 0, 0, 1.)
    return t.wet(.4)


def s_ready():
    t = Track(1.4)
    t.add(whoosh(.22, 900, 8000), 0, 0, .7)
    t.add(anvil[:int(1.1 * SR)], .18, .1, .3)
    t.add(drum_mid[0][:int(SR)], .18, 0, .7)
    chord(t, .18, ('D3', 'A3'), .25, .35, ((bone, 1), (horn, .8)))
    return t.wet(.4)


def s_skip():
    t = Track(.42)
    t.add(whoosh(.36, 600, 3200, False), 0, 0, .5)
    return t


def s_sudden():
    t = Track(3.4)
    t.add(whoosh(1.1, 200, 6000), 0, 0, 1.2)
    roll = timp_roll[0][:int(1.15 * SR)]
    t.add(roll * np.linspace(.1, 1, len(roll))[:, None], 0, 0, .8)
    chord(t, 1.1, ('D2', 'A2', 'D3', 'G#3'), 1.1, .5, ((bone, 1), (horn, .7)))
    t.x = np.tanh(t.x * 1.5) / 1.15
    t.add(gong[:int(2.2 * SR)], 1.1, 0, .6)
    t.add(tone(110, 31, 2., 1.9), 1.1, 0, 1.)
    for k in range(3):
        t.add(drum_big[k % len(drum_big)][:int(1.8 * SR)], 1.1 + .007 * k, (-.5, 0, .5)[k], .6)
    return t.wet(.4)


def s_win():
    t = Track(6.2)
    b = .4
    for at, notes, length in ((0, ('D3', 'F#3', 'A3', 'D4'), .1), (b / 3, ('D3', 'F#3', 'A3', 'D4'), .1), (2 * b / 3, ('D3', 'F#3', 'A3', 'D4'), .1), (b, ('G2', 'D3', 'B3', 'G4'), .55), (b * 2.5, ('A2', 'E3', 'C#4', 'E4'), .16), (b * 3, ('Bb2', 'F3', 'D4', 'F4'), .5), (b * 4.5, ('C3', 'G3', 'E4', 'G4'), .5), (b * 6, ('D3', 'A3', 'D4', 'F#4', 'A4'), 2.)):
        chord(t, at, notes, length, .42, ((bone, .9), (horn, 1)))
        if length > .3:
            for n in notes[-2:]:
                t.add(violin_long.play(midi(n) + 12, length, .3, .4, .02), at, .4)
            t.add(drum_big[0][:int(1.8 * SR)], at, 0, .75)
            t.add(tone(120, 40, .9, 4), at, 0, .7)
        else:
            t.add(drum_mid[0][:int(.6 * SR)], at, 0, .5)
    roll = timp_roll[0][:int(1.9 * SR)]
    t.add(roll * np.linspace(1, .5, len(roll))[:, None], b * 6, .2, .5)
    t.add(crash[:int(3.4 * SR)], b * 6, .3, .7)
    return t.wet(.42)


def s_lose():
    t = Track(4.4)
    for at, notes, length in ((0, ('D3', 'F3', 'A3'), .8), (.85, ('C3', 'E3', 'G3'), .8), (1.7, ('Bb2', 'D3', 'F3'), 1.7)):
        for k, n in enumerate(notes):
            t.add(cello_long.play(midi(n), length, .5, .5, .06), at, (-.4, 0, .4)[k])
        t.add(horn.play(midi(notes[1]), length, .26, .4, .08), at, .2)
        t.add(bass_long.play(midi(notes[0]) - 12, length, .5, .5, .05), at)
        t.add(drum_soft[0][:int(1.4 * SR)], at, 0, .8)
    return t.wet(.45)


def finish(x, peak=.9, drive=1.):
    peak *= .84  # room for what MP3 adds
    x = filt(x, 'high', 28)
    x = np.tanh(x * drive / np.percentile(np.abs(x), 99.7) * .62)
    return x * peak / np.abs(x).max()


def save(x, name, rate):
    with tempfile.NamedTemporaryFile(suffix='.wav', delete=False) as f:
        wavfile.write(f.name, SR, (x * 32767).astype(np.int16))
    path = f'{OUT}/{name}-{VERSION}.mp3'
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f.name, '-c:a', 'libmp3lame', '-b:a', rate, '-ar', '44100', '-map_metadata', '-1', path], check=True)
    os.unlink(f.name)
    print(path, os.path.getsize(path) // 1024, 'KB', round(len(x) / SR, 2), 's')


if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    pad = int(BAR * SR)
    for name, make, peak in (('battle-pulse', pulse, .62), ('battle-drums', drums, .74), ('battle-glory', glory, .66)):
        x = finish(make().x, peak)
        # A bar of the end before the start and a bar of the start after the end: the app loops between the
        # two, so the joins (and the silence MP3 adds) are never heard.
        save(np.vstack([x[-pad:], x, x[:pad]]), name, '64k')
    sounds = {'right': (s_right, .62), 'wrong': (s_wrong, .8), 'skip': (s_skip, .3), 'combo3': (s_combo3, .86), 'combo5': (s_combo5, .95), 'tick': (s_tick, .9), 'go': (s_go, .98), 'ready': (s_ready, .7), 'sudden': (s_sudden, .95), 'win': (s_win, .92), 'lose': (s_lose, .7)}
    parts, places, at = [], {}, .2
    parts.append(np.zeros((int(.2 * SR), 2)))
    for name, (make, peak) in sounds.items():
        x = finish(make().x, peak)
        fade = int(.06 * SR)
        x[-fade:] *= np.linspace(1, 0, fade)[:, None]
        places[name] = (round(at, 3), round(len(x) / SR, 3))
        parts += [x, np.zeros((int(.15 * SR), 2))]
        at += len(x) / SR + int(.15 * SR) / SR
    save(np.vstack(parts), 'battle-sounds', '80k')
    rows = '\n'.join(f'  {k}: [{a}, {n}],' for k, (a, n) in places.items())
    open(MAP, 'w').write(f"""// Generated by scripts/battle-art/battle_music.py: never edit by hand.
// The files of the battle score, where its layers loop, and where each sound sits in its file (start, length in seconds).
export const BATTLE_LAYERS = {{ pulse: '/audio/battle-pulse-{VERSION}.mp3', drums: '/audio/battle-drums-{VERSION}.mp3', glory: '/audio/battle-glory-{VERSION}.mp3' }} as const;
export const BATTLE_LOOP = {{ from: {pad / SR:.6f}, to: {pad / SR + BARS * BAR:.6f} }} as const;
export const BATTLE_SOUNDS_FILE = '/audio/battle-sounds-{VERSION}.mp3';
export const BATTLE_SOUNDS = {{
{rows}
}} as const;
""")
