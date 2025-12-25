"use client";

import { useState, useRef, useEffect } from "react";
import {
  Mic,
  Upload,
  Trash2,
  Play,
  Square,
  Volume2,
  Check,
  Info,
} from "lucide-react";
import toast from "react-hot-toast";

interface VoiceRecording {
  id: string;
  audioUrl: string;
  duration: number;
  createdAt: string;
}

interface VoiceProfile {
  id: string;
  name: string;
  recording: VoiceRecording;
  createdAt: string;
}

export default function VoiceProfile() {
  const [voiceProfiles, setVoiceProfiles] = useState<VoiceProfile[]>([]);
  const [selectedVoice, setSelectedVoice] = useState<string | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [recordedAudio, setRecordedAudio] = useState<Blob | null>(null);
  const [voiceName, setVoiceName] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [recordingDuration, setRecordingDuration] = useState(0);
  const [isPlaying, setIsPlaying] = useState<string | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const audioPlayerRef = useRef<HTMLAudioElement | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("voiceProfiles");
    if (saved) {
      setVoiceProfiles(JSON.parse(saved));
    }
    const selected = localStorage.getItem("selectedVoiceProfile");
    if (selected) {
      setSelectedVoice(selected);
    }
  }, []);

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          audioChunksRef.current.push(e.data);
        }
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, {
          type: "audio/webm",
        });
        setRecordedAudio(audioBlob);
        stream.getTracks().forEach((track) => track.stop());

        if (timerRef.current) {
          clearInterval(timerRef.current);
        }
      };

      mediaRecorderRef.current = mediaRecorder;
      mediaRecorder.start();
      setIsRecording(true);
      setRecordingDuration(0);

      timerRef.current = setInterval(() => {
        setRecordingDuration((prev) => prev + 1);
      }, 1000);

      toast.success("Recording started - Speak clearly!");
    } catch (error) {
      toast.error("Failed to access microphone");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);

      if (timerRef.current) {
        clearInterval(timerRef.current);
      }

      toast.success("Recording saved!");
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith("audio/")) {
      setRecordedAudio(file);
      toast.success("Audio file loaded!");
    } else {
      toast.error("Please upload an audio file");
    }
  };

  const playRecording = (audioUrl: string, id: string) => {
    if (isPlaying === id) {
      audioPlayerRef.current?.pause();
      setIsPlaying(null);
      return;
    }

    if (audioPlayerRef.current) {
      audioPlayerRef.current.pause();
    }

    const audio = new Audio(audioUrl);
    audioPlayerRef.current = audio;

    audio.onended = () => setIsPlaying(null);
    audio.play();
    setIsPlaying(id);
  };

  const createVoiceProfile = async () => {
    if (!voiceName) {
      toast.error("Please enter a voice name");
      return;
    }

    if (!recordedAudio) {
      toast.error("Please record or upload an audio sample");
      return;
    }

    setIsProcessing(true);

    try {
      const reader = new FileReader();
      reader.readAsDataURL(recordedAudio);

      reader.onloadend = () => {
        const audioUrl = reader.result as string;

        const newProfile: VoiceProfile = {
          id: Date.now().toString(),
          name: voiceName,
          recording: {
            id: Date.now().toString(),
            audioUrl,
            duration: recordingDuration,
            createdAt: new Date().toISOString(),
          },
          createdAt: new Date().toISOString(),
        };

        const updatedProfiles = [...voiceProfiles, newProfile];
        setVoiceProfiles(updatedProfiles);

        localStorage.setItem("voiceProfiles", JSON.stringify(updatedProfiles));
        localStorage.setItem("selectedVoiceProfile", newProfile.id);

        setSelectedVoice(newProfile.id);
        toast.success("Voice profile created! Will be used for translations.");

        setVoiceName("");
        setRecordedAudio(null);
        setRecordingDuration(0);
        if (fileInputRef.current) fileInputRef.current.value = "";
        setIsProcessing(false);
      };
    } catch (error) {
      toast.error("Failed to create voice profile");
      setIsProcessing(false);
    }
  };

  const deleteVoiceProfile = (id: string) => {
    const updatedProfiles = voiceProfiles.filter((v) => v.id !== id);
    setVoiceProfiles(updatedProfiles);
    localStorage.setItem("voiceProfiles", JSON.stringify(updatedProfiles));

    if (selectedVoice === id) {
      setSelectedVoice(null);
      localStorage.removeItem("selectedVoiceProfile");
    }

    toast.success("Voice profile deleted");
  };

  const selectVoiceProfile = (id: string) => {
    setSelectedVoice(id);
    localStorage.setItem("selectedVoiceProfile", id);
    toast.success("Voice profile selected!");
  };

  const useDefaultVoice = () => {
    setSelectedVoice(null);
    localStorage.removeItem("selectedVoiceProfile");
    toast.success("Using default voice");
  };

  return (
    <div className="space-y-6">
      {/* Info Banner */}
      <div className="glass p-6 rounded-3xl border-2 border-blue-500/30 bg-blue-500/5">
        <div className="flex gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
            <Info className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-white mb-2">
              100% Free Voice Recording
            </h3>
            <p className="text-white/70 text-sm">
              Record your voice sample and use it for text-to-speech. Your voice
              is stored locally - completely free, no API keys needed!
            </p>
          </div>
        </div>
      </div>

      {/* Create Voice Profile */}
      <div className="glass p-8 rounded-3xl shadow-2xl">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-14 h-14 bg-gradient-to-br from-purple-400 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
            <Volume2 className="w-7 h-7 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">
              Create Voice Profile
            </h2>
            <p className="text-white/70">Record your voice for translations</p>
          </div>
        </div>

        <div className="space-y-6">
          {/* How to Create Voice Profile Info */}
          <div className="glass p-4 rounded-2xl border border-purple-400/20 bg-purple-400/5">
            <div className="flex gap-3">
              <Info className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-white/80">
                <p className="font-semibold text-white mb-2">
                  How to Create a Voice Profile:
                </p>
                <ol className="space-y-1 list-decimal list-inside">
                  <li>Enter a name for your voice (e.g., "My Voice")</li>
                  <li>
                    <strong>Record</strong> your voice OR{" "}
                    <strong>Upload</strong> an existing audio file
                  </li>
                  <li>Click "Create Voice Profile" to save to your browser</li>
                </ol>
                <p className="mt-2 text-white/60 text-xs">
                  💡 Your audio is stored locally in your browser's localStorage
                  (not on any server)
                </p>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-white font-medium mb-2">
              Voice Name
            </label>
            <input
              type="text"
              value={voiceName}
              onChange={(e) => setVoiceName(e.target.value)}
              placeholder="My Voice"
              className="w-full px-4 py-3 glass border border-white/10 rounded-2xl text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="glass p-6 rounded-2xl border border-white/10">
              <h3 className="text-lg font-semibold text-white mb-4">
                Record Audio
              </h3>
              <p className="text-white/60 text-sm mb-4">
                30-60 seconds recommended
              </p>
              {isRecording && (
                <div className="mb-4 text-center">
                  <div className="text-3xl font-bold text-white animate-pulse">
                    {formatDuration(recordingDuration)}
                  </div>
                  <p className="text-white/60 text-sm mt-1">Recording...</p>
                </div>
              )}
              <button
                onClick={isRecording ? stopRecording : startRecording}
                className={`w-full px-6 py-4 rounded-2xl font-semibold transition-all shadow-lg flex items-center justify-center gap-3 ${
                  isRecording
                    ? "bg-red-500 hover:bg-red-600 text-white animate-pulse"
                    : "bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white"
                }`}
              >
                {isRecording ? (
                  <>
                    <Square className="w-5 h-5" />
                    Stop Recording
                  </>
                ) : (
                  <>
                    <Mic className="w-5 h-5" />
                    Start Recording
                  </>
                )}
              </button>
              {recordedAudio && !isRecording && (
                <p className="text-green-400 text-sm mt-3 text-center">
                  ✓ Saved ({formatDuration(recordingDuration)})
                </p>
              )}
            </div>

            <div className="glass p-6 rounded-2xl border border-white/10">
              <h3 className="text-lg font-semibold text-white mb-4">
                Upload Audio
              </h3>
              <p className="text-white/60 text-sm mb-4">MP3, WAV, WEBM, M4A</p>
              <button
                onClick={() => fileInputRef.current?.click()}
                className="w-full px-6 py-4 glass hover:bg-white/20 text-white rounded-2xl font-semibold transition-all shadow-lg flex items-center justify-center gap-3"
              >
                <Upload className="w-5 h-5" />
                Choose File
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="audio/*"
                onChange={handleFileUpload}
                className="hidden"
              />
            </div>
          </div>

          <button
            onClick={createVoiceProfile}
            disabled={isProcessing || !recordedAudio || !voiceName}
            className="w-full px-8 py-5 bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 disabled:from-gray-500 disabled:to-gray-600 text-white font-semibold text-lg rounded-2xl transition-all shadow-lg disabled:cursor-not-allowed"
          >
            {isProcessing ? "Creating..." : "Create Voice Profile"}
          </button>
        </div>
      </div>

      {/* Voice Profiles List */}
      <div className="glass p-8 rounded-3xl shadow-2xl">
        <h2 className="text-2xl font-bold text-white mb-6">
          Your Voice Profiles
        </h2>

        <div
          className={`p-6 rounded-2xl mb-4 border-2 transition-all cursor-pointer ${
            selectedVoice === null
              ? "border-green-500 bg-green-500/10"
              : "border-white/10 glass hover:bg-white/10"
          }`}
          onClick={useDefaultVoice}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-gray-400 to-gray-600 rounded-xl flex items-center justify-center shadow-lg">
                <Volume2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">
                  Default System Voice
                </h3>
                <p className="text-white/60 text-sm">Browser's built-in TTS</p>
              </div>
            </div>
            {selectedVoice === null && (
              <Check className="w-6 h-6 text-green-400" />
            )}
          </div>
        </div>

        {voiceProfiles.length === 0 ? (
          <div className="text-center py-12">
            <Mic className="w-16 h-16 text-white/30 mx-auto mb-4" />
            <p className="text-white/60">No voice profiles yet</p>
          </div>
        ) : (
          <div className="space-y-4">
            {voiceProfiles.map((profile) => (
              <div
                key={profile.id}
                className={`p-6 rounded-2xl border-2 transition-all ${
                  selectedVoice === profile.id
                    ? "border-purple-500 bg-purple-500/10"
                    : "border-white/10 glass hover:bg-white/10 cursor-pointer"
                }`}
                onClick={() => selectVoiceProfile(profile.id)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 flex-1">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                      <Mic className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-white">
                        {profile.name}
                      </h3>
                      <span className="text-white/50 text-sm">
                        {formatDuration(profile.recording.duration)} •{" "}
                        {new Date(profile.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        playRecording(profile.recording.audioUrl, profile.id);
                      }}
                      className={`p-3 rounded-xl transition-all ${
                        isPlaying === profile.id
                          ? "bg-green-500/20 text-green-300"
                          : "glass hover:bg-white/20 text-white"
                      }`}
                    >
                      {isPlaying === profile.id ? (
                        <Square className="w-5 h-5" />
                      ) : (
                        <Play className="w-5 h-5" />
                      )}
                    </button>
                    {selectedVoice === profile.id && (
                      <Check className="w-6 h-6 text-purple-400" />
                    )}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (confirm("Delete this voice profile?")) {
                          deleteVoiceProfile(profile.id);
                        }
                      }}
                      className="p-3 bg-red-500/20 hover:bg-red-500/30 text-red-300 rounded-xl transition-all"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* How It Works */}
      <div className="glass p-6 rounded-2xl border border-purple-400/20 bg-purple-400/5">
        <div className="flex gap-4">
          <div className="text-purple-400 text-2xl">💡</div>
          <div>
            <h3 className="font-semibold text-white mb-2">How It Works</h3>
            <ul className="text-white/70 text-sm space-y-1">
              <li>• Record 30-60 seconds of clear speech</li>
              <li>• Voice stored locally in browser (free, no API)</li>
              <li>• Used with browser TTS for natural sound</li>
              <li>• Works offline once recorded</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
