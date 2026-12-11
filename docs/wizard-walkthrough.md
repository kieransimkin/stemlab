# Analyse Arcadians in the desktop wizard

Start StemLab and download the [bundled Arcadians MP3](https://raw.githubusercontent.com/kieransimkin/stemlab/v1.18.1/examples/arcadians/Arcadians%20-%20320kbps.mp3). This run makes a spectrogram of Kieran Simkin’s complete demo recording. Leave the optional analyses unchecked to reproduce it. Each screen below comes from the same run.

## 1. Choose the recording

Browse to **Arcadians - 320kbps.mp3**. Keep **Spectrograms** and the additional settings selected to follow the full tour. For a quick spectrogram, clear **Choose additional analyses and model settings**.

![Arcadians MP3 selected as the master](screenshots/wizard/wizard-1.png)

## 2. Separate instruments

Choose a separator if you want to hear the vocal, bass or drums on their own. You can compare several models on one recording. Leave these boxes clear for the master-only example.

![Stem separation model choices](screenshots/wizard/wizard-2.png)

## 3. Find beats, sections and loops

For a performance edit, enable beat and downbeat detection. Add section analysis to find changes, or look for loopable passages and export accepted loops as WAV. Arcadians has a documented reference tempo of 145 BPM for comparison.

![Rhythm, cue snapping and loop export settings](screenshots/wizard/wizard-3.png)

## 4. Work with lyrics

Choose Whisper for a vocal transcription after selecting a separator. If you already know the words, browse to the bundled lyrics text, set the language and select a compatible forced aligner on the evidence screen.

![Transcription and known-text alignment controls](screenshots/wizard/wizard-4.png)

## 5. Transcribe notes to MIDI

Choose a transcription model and its input. Use the master for a whole-mix model or select separated stems to concentrate on an instrument. Each model lists its licence.

![MIDI transcription models and source selection](screenshots/wizard/wizard-5.png)

## 6. Compare specialist evidence

Select additional evidence for a particular question, such as vocal pitch, drum hits, chord changes or the timing of known words. Check the licence beside each model and any checkpoint requirements before choosing it.

![Complementary evidence models, licences and chord dictionary](screenshots/wizard/wizard-6.png)

## 7. Tune the analysis

Set how far a cue can move to meet a beat, choose a beat detector ensemble or limit the number of stems to transcribe. Leave the defaults for this run.

![Timing tolerances, model and search settings](screenshots/wizard/wizard-7.png)

## 8. Review add-ons

Read the setup plan before starting. StemLab can install the selected add-ons and prepare supported model runtimes, with activity shown during the job. Some models fetch weights on first use or require an external worker. The spectrogram example uses the bundled core.

![Core setup plan for the Arcadians spectrogram](screenshots/wizard/wizard-8.png)

## 9. Export and inspect

Choose a new ZIP filename, tick **Open result in StemEdit for inspection**, then choose **Analyse and save**. Leave the wizard open while inspecting the local timeline. The ZIP contains the original MP3, decoded audio, checksums, spectrogram and analysis report.

![Arcadians ZIP destination and optional StemEdit checkbox](screenshots/wizard/wizard-9.png)

![Frequency against time for the full Arcadians MP3, generated in this run](screenshots/wizard/arcadians-spectrum.png)
