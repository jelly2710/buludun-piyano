import React, { useState } from 'react';
import PianoKeyboard from './PianoKeyboard';
import Lessons from './Lessons';

const PianoApp: React.FC = () => {
  const [currentLesson, setCurrentLesson] = useState(0);

  return (
    <div>
      <h1>Buludun Piyano - Piyano Öğrenme Uygulaması</h1>
      <Lessons currentLesson={currentLesson} setCurrentLesson={setCurrentLesson} />
      <PianoKeyboard />
    </div>
  );
};

export default PianoApp;