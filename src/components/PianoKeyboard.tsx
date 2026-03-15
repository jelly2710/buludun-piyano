import React from 'react';
import './PianoKeyboard.css';

const PianoKeyboard: React.FC = () => {
  const playNote = (frequency: number) => {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
    oscillator.type = 'triangle'; // Daha piyano benzeri
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 1);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 1);
  };

  const notes = [
    { name: 'C4', freq: 261.63, type: 'white' },
    { name: 'C#4', freq: 277.18, type: 'black' },
    { name: 'D4', freq: 293.66, type: 'white' },
    { name: 'D#4', freq: 311.13, type: 'black' },
    { name: 'E4', freq: 329.63, type: 'white' },
    { name: 'F4', freq: 349.23, type: 'white' },
    { name: 'F#4', freq: 369.99, type: 'black' },
    { name: 'G4', freq: 392.00, type: 'white' },
    { name: 'G#4', freq: 415.30, type: 'black' },
    { name: 'A4', freq: 440.00, type: 'white' },
    { name: 'A#4', freq: 466.16, type: 'black' },
    { name: 'B4', freq: 493.88, type: 'white' },
  ];

  return (
    <div className="piano-keyboard">
      {notes.map(note => (
        <button
          key={note.name}
          className={`piano-key ${note.type}`}
          onClick={() => playNote(note.freq)}
        >
          {note.name}
        </button>
      ))}
    </div>
  );
};

export default PianoKeyboard;