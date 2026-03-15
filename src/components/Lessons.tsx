import React from 'react';

interface LessonsProps {
  currentLesson: number;
  setCurrentLesson: (lesson: number) => void;
}

const lessons = [
  {
    title: 'Nota Tanıtımı',
    content: 'Piyano notaları: C, D, E, F, G, A, B. Her nota bir tuşa karşılık gelir. Beyaz tuşlar doğal notalar, siyah tuşlar diyez notalarıdır. C4 notasını çalarak başlayın.'
  },
  {
    title: 'Temel Akorlar',
    content: 'Majör akor: Üç nota içerir. Örneğin, C majör akoru: C, E, G. Bu notaları aynı anda çalın.'
  },
  {
    title: 'Gamlar',
    content: 'C majör gamı: C, D, E, F, G, A, B, C. Sırayla çalın ve ritmi hissedin.'
  },
  {
    title: 'Ritim Eğitimi',
    content: '4/4 ritmi: Her vuruş eşit uzunlukta. Metronom kullanarak pratik yapın.'
  },
  // Daha fazla ders eklenebilir
];

const Lessons: React.FC<LessonsProps> = ({ currentLesson, setCurrentLesson }) => {
  return (
    <div className="lessons">
      <h2>Dersler</h2>
      <ul>
        {lessons.map((lesson, index) => (
          <li
            key={index}
            onClick={() => setCurrentLesson(index)}
            style={{ cursor: 'pointer', fontWeight: currentLesson === index ? 'bold' : 'normal' }}
          >
            {lesson.title}
          </li>
        ))}
      </ul>
      <div className="lesson-content">
        <h3>{lessons[currentLesson].title}</h3>
        <p>{lessons[currentLesson].content}</p>
      </div>
    </div>
  );
};

export default Lessons;