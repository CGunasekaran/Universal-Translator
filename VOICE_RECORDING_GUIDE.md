# Free Voice Recording Guide

This guide explains how to use the 100% free browser-based voice recording feature in Universal Translator.

## Overview

Universal Translator uses your browser's built-in MediaRecorder API to capture and store your voice recordings locally. No external APIs, no subscription fees, and completely private.

## How It Works

1. **Recording**: Uses browser's MediaRecorder API to capture audio
2. **Storage**: Saves recordings as base64 data URLs in localStorage
3. **Playback**: Plays back your voice sample when selected
4. **TTS Integration**: Uses browser's Speech Synthesis API for actual translation audio

## Creating a Voice Profile

### Step 1: Record Your Voice

1. Navigate to the Voice Profile page
2. Enter a name for your voice profile (e.g., "My Voice")
3. Click "Start Recording"
4. Allow microphone access when prompted
5. Speak clearly for 30-60 seconds:
   - Read a paragraph or tell a story
   - Use your natural speaking voice
   - Avoid background noise
6. Click "Stop Recording"

### Step 2: Alternative - Upload Audio File

Instead of recording, you can upload an existing audio file:

1. Click "Choose File"
2. Select an audio file (MP3, WAV, WEBM, M4A)
3. The file should be 30-60 seconds long

### Step 3: Create Profile

1. Click "Create Voice Profile"
2. Your voice is saved locally in your browser
3. The profile appears in your Voice Profiles list

## Using Your Voice Profile

1. Click on a voice profile to select it
2. A purple border indicates the active profile
3. Your voice sample will play when using TTS features
4. To use the default browser voice, click "Default System Voice"

## Managing Voice Profiles

### Playing a Recording

- Click the Play button (▶) next to any profile
- Click again to stop playback

### Deleting a Profile

- Click the trash icon (🗑) next to the profile
- Confirm the deletion
- The voice data is removed from localStorage

## Technical Details

### Browser Compatibility

- **Chrome/Edge**: Full support
- **Firefox**: Full support
- **Safari**: Full support (iOS 14+)

### Storage Limits

- localStorage typically allows 5-10MB
- Each 60-second voice sample uses ~500KB-1MB
- You can store 5-10 voice profiles comfortably

### Audio Format

- Recordings are saved as WEBM (Chrome/Firefox) or M4A (Safari)
- Converted to base64 data URLs for storage
- No server upload required

### Privacy

- All voice data stays on your device
- No external API calls
- No data collection or transmission
- Delete browser data to remove voice profiles

## Limitations

⚠️ **Important**: This is voice recording, not AI voice cloning:

- Records and plays back your voice sample
- Does NOT synthesize new speech in your voice
- For actual AI voice synthesis, paid services like ElevenLabs are required
- Browser TTS is used for actual translations (with standard voices)

## Troubleshooting

### Microphone Not Working

1. Check browser permissions (Settings → Privacy → Microphone)
2. Ensure no other apps are using the microphone
3. Try refreshing the page

### Recording Not Saved

1. Check browser storage settings
2. Ensure localStorage is not disabled
3. Try clearing some browser data to free space

### Audio Not Playing

1. Check browser audio settings
2. Ensure device volume is not muted
3. Try a different browser

## Best Practices

1. **Quality Recording**:
   - Use a quiet environment
   - Speak at a moderate pace
   - Position microphone 6-12 inches away

2. **Storage Management**:
   - Delete unused voice profiles
   - Keep recordings under 60 seconds
   - Monitor browser storage usage

3. **Profile Naming**:
   - Use descriptive names (e.g., "Professional Voice")
   - Date your recordings if making multiple versions

## Future Enhancements

Potential improvements for future versions:

- Audio compression to save storage
- Waveform visualization
- Voice quality indicators
- Backup/export functionality
- Multiple language-specific profiles

## Support

For issues or questions:
- Check browser console for error messages
- Verify browser compatibility
- Try incognito/private mode to rule out extensions
- Submit an issue on GitHub

---

**Remember**: This is a 100% free solution using only browser APIs. For advanced AI voice cloning that generates new speech in your voice, consider paid services like ElevenLabs, Play.ht, or Resemble.ai.
