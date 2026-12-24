import './styles/main.css';
import Alpine from 'alpinejs';
import gsap from 'gsap';
import Lenis from 'lenis';
import {
  createIcons,
  ArrowLeft,
  ArrowRight,
  Check,
  Compass,
  Headphones,
  Lock,
  Mic,
  Moon,
  Play,
  RotateCcw,
  Send,
  Sparkles,
  Star,
  Sun,
  Trash2,
  Volume2,
  VolumeX,
} from 'lucide';
import { audioEngine } from './lib/audio.js';
import { deleteRecording, exportSentences, getRecording, playBlob, saveRecording, speak, startRecording } from './lib/voice.js';
import { DEFAULT_YOUTUBE_ID, EXTRA_YOUTUBE_VIDEOS, GET_CHUNKS, GET_STORIES, GET_STORY_1 } from './data/getLevelData.js';
import { TAKE_CHUNKS, TAKE_STORIES, MAKE_CHUNKS, MAKE_STORIES } from './data/takeMakeData.js';
import { GO_CHUNKS, GO_STORIES, DO_CHUNKS, DO_STORIES, PUT_CHUNKS, PUT_STORIES, HAVE_CHUNKS, HAVE_STORIES, COME_CHUNKS, COME_STORIES, CONTRACTIONS_CHUNKS, CONTRACTIONS_STORIES } from './data/goComeData.js';
import { clearProgress, loadProgress, saveProgress } from './lib/storage.js';
import MI_MAPA from './data/mi-mapa.json';

const ICON_SET = {
  ArrowLeft,
  ArrowRight,
  Check,
  Compass,
  Headphones,
  Lock,
  Mic,
  Moon,
  Play,
  RotateCcw,
  Send,
  Sparkles,
  Star,
  Sun,
  Trash2,
  Volume2,
  VolumeX,
};

function renderIcons() {
  createIcons({ icons: ICON_SET });
}


const YOUTUBE_IDS_MAP = {"get-story-1":"Hmtr-LQzGjE","get-story-2":"NkO2AxeQoUs","get-story-3":"I0hyjLhfe-M","get-story-4":"SKY2jgjbFVQ","take-story-1":"_kZ2E1x7on8","take-story-2":"xLR4UIxYoyU","take-story-3":"umd0bMKh_x8","take-story-4":"JveZB44N5HY","take-story-5":"vybOFXttGUY","make-story-1":"4saiViQQO-M","make-story-2":"BhtYENxlXJI","make-story-3":"si8y_itekM8","make-story-4":"fmFdI8HuyBM","make-story-5":"V7osvQxwzfQ","go-story-1":"ZTKxJRUQwhs","go-story-2":"ELXEJnRmfn4","go-story-3":"61BHx5PqEh0","go-story-4":"jw5K95l6Zck","go-story-5":"ibxLB9Bttmw","do-story-1":"Q_37tse-Si4","do-story-2":"MozT00WT6Rw","do-story-3":"2Dvwaq4B4dg","do-story-4":"Yfdqy8FKz90","do-story-5":"2mU3Tvk8RCI","put-story-1":"OIvL1euZ-RE","put-story-2":"uAgCiEIMX5A","put-story-3":"4ZkqeiBzxC8","put-story-4":"ETinAC1U6-k","put-story-5":"86aHh0pJrvU","have-story-1":"kgIBB1QDeYM","have-story-2":"cvWMj__o_Bo","have-story-3":"fleAnIpxLCg","have-story-4":"pjQivig11zk","have-story-5":"NQaAbAxLGaI","come-story-1":"JVVmYc2SecU","come-story-2":"WMWjrEOxfGM","come-story-3":"Vo5fVj3kSCA","come-story-4":"aXNxYWItpNY","come-story-5":"ColNbuiCf2Y","contractions-story-1":"gGMfpJOl7C0","contractions-story-2":"OYCHb6Xfy4Q","contractions-story-3":"fsheUf_kR38","contractions-story-4":"6gVHfb0Achs","contractions-story-5":"pjOkqeqkueE"};

function getInitialYoutubeId(savedOverride, storyId) {
  const params = new URLSearchParams(window.location.search);
  const queryId = (params.get('yt') || '').trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(queryId)) return queryId;
  if (/^[a-zA-Z0-9_-]{11}$/.test(savedOverride || '')) return savedOverride;
  if (storyId && YOUTUBE_IDS_MAP[storyId]) return YOUTUBE_IDS_MAP[storyId];
  return DEFAULT_YOUTUBE_ID;
}


Alpine.data('verboMadreApp', () => ({
  view: 'map', // 'map' | 'mymap' | 'level'
  miMapa: MI_MAPA,
  step: 'story', // 'story' | 'hunt' | 'sentence' | 'star'
  steps: [
    { id: 'story', label: 'Story' },
    { id: 'hunt', label: 'Hunt' },
    { id: 'sentence', label: 'Sentence' },
    { id: 'star', label: 'Star' },
  ],
  levels: [
    { id: 'get', verb: 'GET', num: 1, stories: GET_STORIES, chunks: GET_CHUNKS },
    { id: 'take', verb: 'TAKE', num: 2, stories: TAKE_STORIES, chunks: TAKE_CHUNKS },
    { id: 'make', verb: 'MAKE', num: 3, stories: MAKE_STORIES, chunks: MAKE_CHUNKS },
    { id: 'go', verb: 'GO', num: 4, stories: GO_STORIES, chunks: GO_CHUNKS },
    { id: 'do', verb: 'DO', num: 5, stories: DO_STORIES, chunks: DO_CHUNKS },
    { id: 'put', verb: 'PUT', num: 6, stories: PUT_STORIES, chunks: PUT_CHUNKS },
    { id: 'have', verb: 'HAVE', num: 7, stories: HAVE_STORIES, chunks: HAVE_CHUNKS },
    { id: 'come', verb: 'COME', num: 8, stories: COME_STORIES, chunks: COME_CHUNKS },
    { id: 'contractions', verb: 'CONTRACTIONS', num: 9, stories: CONTRACTIONS_STORIES, chunks: CONTRACTIONS_CHUNKS },
  ],
  levelId: 'get',
  storyIndex: 0,
  get activeLevel() {
    return this.levels.find((l) => l.id === this.levelId) || this.levels[0];
  },
  get stories() {
    return this.activeLevel.stories;
  },
  get story() {
    return this.stories[this.storyIndex];
  },
  get totalChunks() {
    return this.activeLevel.chunks.length;
  },
  get totalChunksAll() {
    return this.levels.reduce((acc, l) => acc + l.chunks.length, 0);
  },
  get totalStoriesAll() {
    return this.levels.reduce((acc, l) => acc + l.stories.length, 0);
  },
  progress: loadProgress(),
  soundEnabled: true,
  darkEnabled: false,
  youtubeId: '',
  customYtInput: '',
  ytLoaded: false,
  extraVideos: EXTRA_YOUTUBE_VIDEOS,
  loadedExtraIds: [],
  showSpanishGloss: false,
  lastHuntedChunk: null,
  decoyHint: '',
  selectedChunkId: 'get-home',
  sentenceDraft: '',
  sentenceError: '',
  lockedToast: '',
  audioHint: '',
  recordingActive: false,
  recordingId: '',
  _recorder: null,
  _toastTimer: null,
  _decoyTimer: null,
  _audioTimer: null,
  _lenis: null,

  init() {
    const vistaParam = new URLSearchParams(window.location.search).get('vista');
    if (vistaParam === 'mymap') this.view = 'mymap';
    this.soundEnabled = this.progress.soundEnabled !== false;
    this.darkEnabled = typeof this.progress.darkEnabled === 'boolean'
      ? this.progress.darkEnabled
      : document.documentElement.classList.contains('dark');
    document.documentElement.classList.toggle('dark', this.darkEnabled);
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) themeMeta.content = this.darkEnabled ? '#0C2027' : '#FFF8EC';
    audioEngine.setEnabled(this.soundEnabled);
    this.migrateProgress();
    for (const lvl of this.levels) {
      const idx = lvl.stories.findIndex((s) => s.id === this.progress.activeStoryId);
      if (idx >= 0) { this.levelId = lvl.id; this.storyIndex = idx; break; }
    }
    this.youtubeId = getInitialYoutubeId(this.progress.youtubeIdOverride, this.story.id);
    this.selectedChunkId = this.progress.mySentenceChunkId || this.story.chunks[0].id;
    this.sentenceDraft = this.progress.mySentence || '';
    this.progress.sentences = this.progress.sentences || [];

    this.initSmoothScroll();

    this.$nextTick(() => {
      renderIcons();
      this.animateMapEntrance();
    });
  },

  initSmoothScroll() {
    if (this._lenis) return;
    this._lenis = new Lenis({
      duration: 0.95,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    const raf = (time) => {
      this._lenis?.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);
  },

  scrollTop() {
    if (this._lenis) {
      this._lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0 });
    }
  },

  animateMapEntrance() {
    gsap.fromTo(
      '.map-reveal',
      { y: 14, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.45,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      },
    );
  },

  animateStepEntrance() {
    gsap.fromTo(
      '.step-panel',
      { y: 10, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.32, ease: 'power2.out', clearProps: 'transform,opacity' },
    );
  },

  migrateProgress() {
    const map = this.progress.storyProgress || (this.progress.storyProgress = {});
    const hasOldData = this.progress.huntedIds.length || this.progress.mySentence || this.progress.starEarned;
    if (!map[GET_STORY_1.id] && hasOldData) {
      map[GET_STORY_1.id] = {
        huntedIds: [...this.progress.huntedIds],
        mySentence: this.progress.mySentence,
        mySentenceChunkId: this.progress.mySentenceChunkId,
        starEarned: this.progress.starEarned,
        sentences: [...(this.progress.sentences || [])],
      };
    }
  },

  persist() {
    const map = this.progress.storyProgress || (this.progress.storyProgress = {});
    map[this.story.id] = {
      huntedIds: [...this.progress.huntedIds],
      mySentence: this.progress.mySentence,
      mySentenceChunkId: this.progress.mySentenceChunkId,
      starEarned: this.progress.starEarned,
      sentences: [...(this.progress.sentences || [])],
    };
    this.progress.activeStoryId = this.story.id;
    saveProgress(this.progress);
  },

  completedCount() {
    return this.levelCompletedCount(this.activeLevel);
  },

  levelById(id) {
    return this.levels.find((l) => l.id === id) || this.levels[0];
  },

  levelCompletedCount(level) {
    return level.stories.filter((s) => this.progress.storyProgress?.[s.id]?.starEarned).length;
  },

  totalCompletedCount() {
    return this.levels.reduce((acc, l) => acc + this.levelCompletedCount(l), 0);
  },

  levelComplete(id) {
    const level = this.levelById(id);
    return this.levelCompletedCount(level) === level.stories.length;
  },

  levelHuntedTotal(level) {
    return level.stories.reduce((acc, s) => acc + ((this.progress.storyProgress?.[s.id]?.huntedIds || []).length), 0);
  },

  levelDisplayStory(level) {
    return level.stories.find((s) => s.id === this.progress.activeStoryId) || level.stories[0];
  },

  levelDisplayIndex(level) {
    return level.stories.indexOf(this.levelDisplayStory(level));
  },

  loadStoryMirror() {
    const saved = this.progress.storyProgress?.[this.story.id];
    this.progress.huntedIds = saved ? [...saved.huntedIds] : [];
    this.progress.mySentence = saved?.mySentence || '';
    this.progress.mySentenceChunkId = saved?.mySentenceChunkId || this.story.chunks[0].id;
    this.progress.starEarned = Boolean(saved?.starEarned);
    this.progress.sentences = saved?.sentences ? [...saved.sentences] : [];
    this.selectedChunkId = this.progress.mySentenceChunkId;
    this.sentenceDraft = this.progress.mySentence;
    this.lastHuntedChunk = null;
    this.decoyHint = '';
    this.ytLoaded = false;
  },

  switchStory(index) {
    if (index === this.storyIndex || !this.stories[index]) return;
    audioEngine.playTap();
    this.persist();
    this.storyIndex = index;
    const saved = this.progress.storyProgress?.[this.story.id];
    this.progress.huntedIds = saved ? [...saved.huntedIds] : [];
    this.progress.mySentence = saved?.mySentence || '';
    this.progress.mySentenceChunkId = saved?.mySentenceChunkId || this.story.chunks[0].id;
    this.progress.starEarned = Boolean(saved?.starEarned);
    this.progress.sentences = saved?.sentences ? [...saved.sentences] : [];
    this.selectedChunkId = this.progress.mySentenceChunkId;
    this.sentenceDraft = this.progress.mySentence;
    this.lastHuntedChunk = null;
    this.decoyHint = '';
    this.ytLoaded = false;
    if (this.progress.starEarned) this.step = 'star';
    else if (this.allChunksHunted()) this.step = 'sentence';
    else this.step = 'story';
    this.persist();
    this.scrollTop();
    this.$nextTick(() => {
      renderIcons();
      this.animateStepEntrance();
      if (this.step === 'star') this.animateStarBurst();
    });
  },

  lineAudioSrc(line) {
    return `/audio/lines/${this.story.id}-${line.id}.mp3`;
  },

  chunkAudioSrc(chunkId) {
    return `/audio/chunks/${chunkId}.mp3`;
  },

  playAudio(src, label) {
    if (!this.soundEnabled) return;
    const audio = new Audio(src);
    audio.play().then(() => {
      audioEngine.playTap();
    }).catch(() => {
      audioEngine.playTap();
      this.audioHint = `Audio de ${label} pendiente de generar con SpeechMA.`;
      clearTimeout(this._audioTimer);
      this._audioTimer = setTimeout(() => { this.audioHint = ''; }, 2600);
    });
  },

  flashAudioHint(message) {
    this.audioHint = message;
    clearTimeout(this._audioTimer);
    this._audioTimer = setTimeout(() => { this.audioHint = ''; }, 3000);
  },

  playLine(line) {
    if (!this.soundEnabled) {
      audioEngine.playTap();
      return;
    }
    const fallback = () => {
      audioEngine.playTap();
      speak(line.plain).catch(() => this.flashAudioHint('Audio de la línea pendiente de generar.'));
    };
    new Audio(this.lineAudioSrc(line)).play().then(() => {
      audioEngine.playTap();
    }).catch(fallback);
  },

  playChunk(chunkId) {
    this.playAudio(this.chunkAudioSrc(chunkId), 'el chunk');
  },

  toggleTheme() {
    this.darkEnabled = !this.darkEnabled;
    this.progress.darkEnabled = this.darkEnabled;
    document.documentElement.classList.toggle('dark', this.darkEnabled);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = this.darkEnabled ? '#0C2027' : '#FFF8EC';
    this.persist();
    audioEngine.playTap();
  },

  toggleSound() {
    this.soundEnabled = !this.soundEnabled;
    this.progress.soundEnabled = this.soundEnabled;
    audioEngine.setEnabled(this.soundEnabled);
    this.persist();
    if (this.soundEnabled) {
      audioEngine.playDropPlip();
    }
  },

  playTapSound() {
    audioEngine.playTap();
  },

  hasRealYoutubeId() {
    return /^[a-zA-Z0-9_-]{11}$/.test(this.youtubeId);
  },

  activateYoutube() {
    audioEngine.playTap();
    this.ytLoaded = true;
  },

  extraLoaded(id) {
    return this.loadedExtraIds.includes(id);
  },

  loadExtraVideo(id) {
    audioEngine.playTap();
    if (!this.loadedExtraIds.includes(id)) {
      this.loadedExtraIds = [...this.loadedExtraIds, id];
    }
  },

  applyCustomYoutubeId() {
    const raw = this.customYtInput.trim();
    // Permite pegar ID directo o URL completa de YouTube
    const match = raw.match(/(?:v=|youtu\.be\/|embed\/)?([a-zA-Z0-9_-]{11})/);
    if (!match) return;
    this.youtubeId = match[1];
    this.progress.youtubeIdOverride = match[1];
    this.persist();
    this.ytLoaded = true;
    audioEngine.playDropPlip();
  },

  enterGetLevel() {
    this.enterLevel('get');
  },

  enterLevel(levelId) {
    audioEngine.playTap();
    this.levelId = levelId;
    const savedIndex = this.stories.findIndex((s) => s.id === this.progress.activeStoryId);
    this.storyIndex = savedIndex >= 0 ? savedIndex : 0;
    this.loadStoryMirror();
    this.view = 'level';
    if (this.progress.starEarned) {
      this.step = 'star';
    } else if (this.allChunksHunted()) {
      this.step = 'sentence';
    } else {
      this.step = 'story';
    }
    this.scrollTop();
    this.$nextTick(() => {
      renderIcons();
      this.animateStepEntrance();
      if (this.step === 'star') this.animateStarBurst();
    });
  },

  goToMiMapa() {
    audioEngine.playTap();
    this.view = 'mymap';
    this.scrollTop();
    this.$nextTick(() => {
      renderIcons();
      this.animateMapEntrance();
    });
  },

  miMapaLevelId(name) {
    return String(name || '').toLowerCase();
  },

  goToMap() {
    audioEngine.playTap();
    this.view = 'map';
    this.scrollTop();
    this.$nextTick(() => {
      renderIcons();
      this.animateMapEntrance();
    });
  },

  tapLockedLevel(name) {
    audioEngine.playMutedKnock();
    this.lockedToast = `Nivel ${name} bloqueado · Completa la ruta paso a paso`;
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => {
      this.lockedToast = '';
    }, 2400);
  },

  allChunksHunted() {
    return this.progress.huntedIds.length >= this.story.chunks.length;
  },

  canAccessStep(targetStep) {
    if (targetStep === 'story' || targetStep === 'hunt') return true;
    if (targetStep === 'sentence') return this.allChunksHunted();
    if (targetStep === 'star') return this.progress.starEarned;
    return false;
  },

  isStepDone(stepId) {
    if (stepId === 'story') return this.step !== 'story' || this.progress.huntedIds.length > 0;
    if (stepId === 'hunt') return this.allChunksHunted();
    if (stepId === 'sentence') return Boolean(this.progress.mySentence);
    if (stepId === 'star') return this.progress.starEarned;
    return false;
  },

  goToStep(targetStep) {
    if (!this.canAccessStep(targetStep)) return;
    audioEngine.playTap();
    this.step = targetStep;
    this.sentenceError = '';
    this.scrollTop();
    this.$nextTick(() => {
      renderIcons();
      this.animateStepEntrance();
      if (targetStep === 'star') {
        this.animateStarBurst();
      }
    });
  },

  isHunted(chunkId) {
    return this.progress.huntedIds.includes(chunkId);
  },

  huntChunk(chunkId, el) {
    const chunk = this.story.chunks.find((c) => c.id === chunkId);
    if (!chunk) return;

    const already = this.isHunted(chunkId);
    if (!already) {
      this.progress.huntedIds.push(chunkId);
      this.persist();
    }

    this.lastHuntedChunk = chunk;
    this.decoyHint = '';
    audioEngine.playDropPlip();

    if (el) {
      gsap.fromTo(
        el,
        { scale: 0.94 },
        { scale: 1.07, duration: 0.14, yoyo: true, repeat: 1, ease: 'power2.out', clearProps: 'transform' },
      );
    }

    this.$nextTick(() => renderIcons());
  },

  tapDecoy(el) {
    audioEngine.playMutedKnock();
    this.decoyHint = 'Ese no lleva «get». Busca expresiones con GET en la historia.';
    if (el) {
      el.classList.remove('animate-decoy');
      void el.offsetWidth;
      el.classList.add('animate-decoy');
    }
    clearTimeout(this._decoyTimer);
    this._decoyTimer = setTimeout(() => {
      this.decoyHint = '';
    }, 2200);
  },

  selectSentenceChunk(chunkId) {
    audioEngine.playTap();
    this.selectedChunkId = chunkId;
    this.sentenceError = '';
  },

  selectedChunk() {
    return this.story.chunks.find((c) => c.id === this.selectedChunkId) || this.story.chunks[0];
  },

  getChunkPhraseById(chunkId) {
    return this.levels.flatMap((l) => l.chunks).find((c) => c.id === chunkId)?.phrase || chunkId;
  },

  sentenceContainsChunk() {
    const chunk = this.selectedChunk();
    if (!chunk) return false;
    const normalized = this.sentenceDraft.toLowerCase().replace(/\s+/g, ' ').trim();
    return normalized.includes(chunk.phrase.toLowerCase());
  },

  submitSentence() {
    const clean = this.sentenceDraft.replace(/\s+/g, ' ').trim();
    const chunk = this.selectedChunk();

    if (!clean || clean.split(' ').length < 3) {
      audioEngine.playMutedKnock();
      this.sentenceError = 'Escribe una frase completa (mínimo 3 palabras).';
      return;
    }
    if (!this.sentenceContainsChunk()) {
      audioEngine.playMutedKnock();
      this.sentenceError = `Incluye exactamente «${chunk.phrase}» dentro de tu frase.`;
      return;
    }

    this.sentenceError = '';
    const list = this.progress.sentences || (this.progress.sentences = []);
    const duplicate = list.findIndex((s) => s.text.toLowerCase() === clean.toLowerCase());
    if (duplicate >= 0) list.splice(duplicate, 1);
    list.unshift({
      id: `s-${Date.now()}`,
      text: clean,
      chunkId: chunk.id,
      date: new Date().toISOString().slice(0, 10),
    });
    if (list.length > 5) {
      const removed = list.pop();
      deleteRecording(removed.id).catch(() => {});
    }
    this.progress.mySentence = clean;
    this.progress.mySentenceChunkId = chunk.id;
    this.progress.starEarned = true;
    this.persist();

    this.step = 'star';
    this.scrollTop();
    audioEngine.playStarFanfare();

    this.$nextTick(() => {
      renderIcons();
      this.animateStepEntrance();
      this.animateStarBurst();
    });
  },

  speakSentence(sentence) {
    audioEngine.playTap();
    speak(sentence.text).catch(() => this.flashAudioHint('Voz del navegador no disponible.'));
  },

  async toggleRecording(sentence) {
    audioEngine.playTap();
    if (this.recordingActive) {
      try {
        const blob = await this._recorder.stop();
        await saveRecording(sentence.id, blob);
        this.flashAudioHint('Grabación guardada en este dispositivo.');
      } catch {
        this.flashAudioHint('No se pudo guardar la grabación.');
      } finally {
        this.recordingActive = false;
        this.recordingId = '';
        this._recorder = null;
      }
      return;
    }
    try {
      this._recorder = await startRecording();
      this.recordingActive = true;
      this.recordingId = sentence.id;
      this.flashAudioHint('Grabando… toca «Detener» cuando termines.');
    } catch {
      this.flashAudioHint('Activa el micrófono para grabar tu voz.');
    }
  },

  async playMyVoice(sentence) {
    audioEngine.playTap();
    try {
      const blob = await getRecording(sentence.id);
      if (!blob) { this.flashAudioHint('Graba tu voz primero.'); return; }
      await playBlob(blob);
    } catch {
      this.flashAudioHint('No se pudo escuchar la grabación.');
    }
  },

  async compareSentence(sentence) {
    audioEngine.playTap();
    try {
      await speak(sentence.text);
      await new Promise((resolve) => setTimeout(resolve, 250));
      const blob = await getRecording(sentence.id);
      if (!blob) { this.flashAudioHint('Graba tu voz primero para comparar.'); return; }
      await playBlob(blob);
    } catch {
      this.flashAudioHint('Voz o grabación no disponible.');
    }
  },

  exportMySentences() {
    const list = this.progress.sentences || [];
    if (!list.length) { this.flashAudioHint('Aún no hay frases guardadas.'); return; }
    const text = list.map((s) => s.text).join('\n') + '\n';
    exportSentences(text, `mis-frases-${this.story.id}.txt`);
    this.flashAudioHint(`Lote de ${list.length} frases exportado para SpeechMA.`);
  },

  async removeSentence(id) {
    audioEngine.playMutedKnock();
    this.progress.sentences = (this.progress.sentences || []).filter((s) => s.id !== id);
    await deleteRecording(id).catch(() => {});
    this.persist();
  },
  animateStarBurst() {
    gsap.fromTo(
      '.star-burst',
      { scale: 0.55, rotate: -14, opacity: 0 },
      { scale: 1, rotate: 0, opacity: 1, duration: 0.55, ease: 'back.out(1.7)', clearProps: 'transform,opacity' },
    );
  },

  resetProgress() {
    audioEngine.playMutedKnock();
    const keepSound = this.soundEnabled;
    this.progress = clearProgress();
    this.progress.soundEnabled = keepSound;
    this.storyIndex = 0;
    this.persist();
    this.lastHuntedChunk = null;
    this.sentenceDraft = '';
    this.selectedChunkId = this.story.chunks[0].id;
    this.ytLoaded = false;
    this.step = 'story';
    this.$nextTick(() => renderIcons());
  },
}));

window.Alpine = Alpine;
Alpine.start();

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  });
}
