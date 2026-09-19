# 07 — Audio (WebAudio synth, no files)

Two gain stages: a fixed low master level and an instant mute. In-flight
notes cut the moment you mute.

- Dispatch prompt: soft blip with subtle pitch jitter.
- Buy buttons: short percussive tick.
- Benchmark toast: two-note ascending chime.
- Epoch settle: low confirmation thump (Mesh voice, not Lab chime).

No autoplay — the first user interaction creates the context. No audio files
exist or will; the toggle persists in settings. Frequencies and master gain
live in `config/pipeline.yaml → audio`.
