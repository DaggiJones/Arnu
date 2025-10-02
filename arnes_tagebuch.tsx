import React, { useState } from 'react';
import { ArrowLeft, Book, Lock, Lightbulb, Check, ChevronDown, ChevronUp } from 'lucide-react';

const App = () => {
  const [currentScreen, setCurrentScreen] = useState('home');
  const [currentPuzzle, setCurrentPuzzle] = useState(null);
  const [unlockedPuzzles, setUnlockedPuzzles] = useState({});
  const [passwordInput, setPasswordInput] = useState('');
  const [openHints, setOpenHints] = useState([]);
  
  // Dodane stany dla podekranów
  const [showHints, setShowHints] = useState(false);
  const [showRegal, setShowRegal] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  
  // Zagadka 2 - state z początkowymi wartościami zmylającymi
  const [s02e04Input, setS02e04Input] = useState(['P', '5', 'M', '9']);
  
  // Zagadka 3 - state
  const [selectedShape, setSelectedShape] = useState('');
  const [puzzle3Text, setPuzzle3Text] = useState('');
  
  // Zagadka 8 - state
  const [selectedEmoji, setSelectedEmoji] = useState('');

  const puzzles = {
    1: {
      hasPassword: true,
      password: 'BEST OF',
      passwordType: 'text',
      hints: [
        'Du solltest mir nicht sagen, dass du Verdacht auf absolutes Gehör hast! :D Was könnte einige dieser Hits in den Regalen verbinden?',
        'Ich weiß, das ist viel. Und ich bin mir nicht mal sicher, ob es richtig ist :D Bei diesem "Veni Vidi"... geht es natürlich um die Akkordprogression I-V-VI-vi-IV. Schau dir das Video auf YouTube an... gaaaanz sicher... vielleicht hilft es dir! :)',
        'Und jetzt nimm das Transparentpapier und male die entsprechenden Kästchen aus.'
      ],
      successText: 'Rotes Bild',
      hasRegal: true,
      regalData: [
        { row: 1, song: 'Song Name 1', band: 'Band Name 1' },
        { row: 2, song: 'Song Name 2', band: 'Band Name 2' },
        { row: 3, song: 'Song Name 3', band: 'Band Name 3' },
        { row: 4, song: 'Song Name 4', band: 'Band Name 4' }
      ]
    },
    2: {
      hasPassword: true,
      password: 'S02E04',
      passwordType: 'custom',
      hints: [
        'Denke an deine Lieblingsserie',
        'Welche Episode war besonders wichtig?',
        'Das Format ist bekannt aus Streaming-Diensten'
      ],
      successText: 'Geometrie'
    },
    3: {
      hasPassword: true,
      password: 'RAVENSBURGER',
      passwordType: 'shape',
      correctShape: 'triangle',
      hints: [
        'Erste Wskazówka dla zagadki 3',
        'Zweite Wskazówka für Rätsel 3',
        'Dritte Wskazówka für Rätsel 3'
      ],
      successImage: 'https://i.imgur.com/placeholder.jpg'
    },
    4: {
      hasPassword: false,
      hints: [
        'Wskazówka 1 dla zagadki 4',
        'Wskazówka 2 dla zagadki 4',
        'Wskazówka 3 dla zagadki 4'
      ]
    },
    5: {
      hasPassword: false,
      hints: [
        'Wskazówka 1 dla zagadki 5',
        'Wskazówka 2 dla zagadki 5',
        'Wskazówka 3 dla zagadki 5'
      ]
    },
    6: {
      hasPassword: false,
      hints: [
        'Wskazówka 1 dla zagadki 6',
        'Wskazówka 2 dla zagadki 6',
        'Wskazówka 3 dla zagadki 6'
      ]
    },
    7: {
      hasPassword: true,
      password: '04',
      passwordType: 'numbers',
      hints: [
        'Wskazówka 1 dla zagadki 7',
        'Wskazówka 2 dla zagadki 7',
        'Wskazówka 3 dla zagadki 7'
      ],
      successText: '🏔️'
    },
    8: {
      hasPassword: true,
      password: '🐍',
      passwordType: 'emoji',
      emojis: ['🦁', '🐯', '🐻', '🐺', '🦇', '🕷️', '🐍', '🦂', '🐊', '🦈', '👻', '💀', '🎃', '👹', '👺'],
      hints: [
        'Wskazówka 1 dla zagadki 8',
        'Wskazówka 2 dla zagadki 8',
        'Wskazówka 3 dla zagadki 8'
      ],
      successText: 'Herzlichen Glückwunsch! Du hast alle Rätsel gelöst! 🎉'
    }
  };

  const toggleHint = (index) => {
    setOpenHints(prev => {
      if (prev.includes(index)) {
        return prev.filter(i => i !== index);
      } else {
        return [...prev, index];
      }
    });
  };

  const handlePasswordSubmit = () => {
    const puzzle = puzzles[currentPuzzle];
    let isCorrect = false;

    if (puzzle.passwordType === 'text') {
      isCorrect = passwordInput.toUpperCase() === puzzle.password;
    } else if (puzzle.passwordType === 'custom') {
      const inputValue = 'S' + s02e04Input[0] + s02e04Input[1] + 'E' + s02e04Input[2] + s02e04Input[3];
      isCorrect = inputValue === puzzle.password;
    } else if (puzzle.passwordType === 'shape') {
      isCorrect = selectedShape === puzzle.correctShape && puzzle3Text.toUpperCase() === puzzle.password;
    } else if (puzzle.passwordType === 'numbers') {
      isCorrect = passwordInput === puzzle.password;
    } else if (puzzle.passwordType === 'emoji') {
      isCorrect = selectedEmoji === puzzle.password;
    }

    if (isCorrect) {
      setUnlockedPuzzles(prev => ({ ...prev, [currentPuzzle]: true }));
      setPasswordInput('');
      setS02e04Input(['P', '5', 'M', '9']);
      setSelectedShape('');
      setPuzzle3Text('');
      setSelectedEmoji('');
    } else {
      alert('Falsches Passwort!');
    }
  };

  // Funkcja do zmiany wartości w polu S02E04
  const handleS02E04Change = (index, direction) => {
    setS02e04Input(prev => {
      const newInput = [...prev];
      const options = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'P', 'M', 'R'];
      const currentIndex = options.indexOf(newInput[index]);
      
      let newIndex;
      if (direction === 'up') {
        newIndex = (currentIndex + 1) % options.length;
      } else {
        newIndex = (currentIndex - 1 + options.length) % options.length;
      }
      
      newInput[index] = options[newIndex];
      return newInput;
    });
  };

  const shapes = [
    { id: 'circle', name: 'Gelbes Kreis', color: 'bg-yellow-400' },
    { id: 'square', name: 'Grünes Quadrat', color: 'bg-green-500' },
    { id: 'rhombus', name: 'Violetter Rhombus', color: 'bg-purple-500' },
    { id: 'rectangle', name: 'Weißes Rechteck', color: 'bg-white' },
    { id: 'triangle', name: 'Blaues Dreieck', color: 'bg-blue-500' }
  ];

  const PixelDivider = () => (
    <div className="flex justify-center my-4">
      <div className="flex gap-1">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="w-2 h-2 bg-red-600"></div>
        ))}
      </div>
    </div>
  );

  const HomeScreen = () => (
    <div className="min-h-screen bg-gradient-to-b from-green-900 to-green-950 p-6 flex flex-col items-center justify-center">
      <div className="max-w-md w-full">
        <div className="flex justify-center mb-8">
          <div className="relative">
            <Book className="w-32 h-32 text-red-600" strokeWidth={3} />
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <Lock className="w-12 h-12 text-yellow-400" />
            </div>
          </div>
        </div>

        <h1 className="text-4xl font-bold text-center mb-2 text-red-600 tracking-wider" 
            style={{ fontFamily: 'monospace', textShadow: '4px 4px 0px rgba(0,0,0,0.5)' }}>
          ARNES GEHEIMES TAGEBUCH
        </h1>
        
        <p className="text-center text-green-300 mb-8 text-sm tracking-widest" style={{ fontFamily: 'monospace' }}>
          /// PROTOTYP v1.0 ///
        </p>

        <PixelDivider />

        <div className="space-y-3 mt-8">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
            <button
              key={num}
              onClick={() => { 
                setCurrentPuzzle(num); 
                setCurrentScreen('puzzle');
                setShowHints(false);
                setShowRegal(false);
                setShowPassword(false);
                setOpenHints([]);
              }}
              className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-6 
                         border-4 border-red-800 transition-all hover:translate-x-1 hover:translate-y-1
                         shadow-[4px_4px_0px_0px_rgba(0,0,0,0.8)]"
              style={{ fontFamily: 'monospace', fontSize: '18px' }}
            >
              {unlockedPuzzles[num] ? '✓ ' : ''}RÄTSEL #{num}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  const PuzzleScreen = () => {
    const puzzle = puzzles[currentPuzzle];

    if (showHints) {
      return (
        <div className="min-h-screen bg-gradient-to-b from-green-900 to-green-950 p-6">
          <button 
            onClick={() => setShowHints(false)}
            className="mb-6 flex items-center gap-2 text-green-300 hover:text-green-100"
            style={{ fontFamily: 'monospace' }}
          >
            <ArrowLeft /> Zurück
          </button>
          
          <h2 className="text-2xl font-bold text-red-600 mb-6 text-center" style={{ fontFamily: 'monospace' }}>
            HINWEISE - RÄTSEL #{currentPuzzle}
          </h2>

          <div className="space-y-3 max-w-md mx-auto">
            {puzzle.hints.map((hint, idx) => (
              <div key={idx} className="bg-green-800 border-4 border-green-950">
                <button
                  onClick={() => toggleHint(idx)}
                  className="w-full p-4 flex items-center justify-between text-left text-green-100 hover:bg-green-700"
                  style={{ fontFamily: 'monospace' }}
                >
                  <div className="flex items-center gap-3">
                    <Lightbulb className="w-6 h-6 text-yellow-400 flex-shrink-0" />
                    <span className="font-bold">Hinweis #{idx + 1}</span>
                  </div>
                  {openHints.includes(idx) ? <ChevronUp /> : <ChevronDown />}
                </button>
                {openHints.includes(idx) && (
                  <div className="p-4 pt-0 text-green-100" style={{ fontFamily: 'monospace' }}>
                    <p>{hint}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (showRegal && puzzle.hasRegal) {
      return (
        <div className="min-h-screen bg-gradient-to-b from-green-900 to-green-950 p-6">
          <button 
            onClick={() => setShowRegal(false)}
            className="mb-6 flex items-center gap-2 text-green-300 hover:text-green-100"
            style={{ fontFamily: 'monospace' }}
          >
            <ArrowLeft /> Zurück
          </button>
          
          <h2 className="text-2xl font-bold text-red-600 mb-6 text-center" style={{ fontFamily: 'monospace' }}>
            REGAL
          </h2>

          <div className="space-y-3 max-w-md mx-auto">
            {puzzle.regalData.map((item) => (
              <div key={item.row} className="bg-green-800 border-4 border-green-950 p-4 text-green-100"
                   style={{ fontFamily: 'monospace' }}>
                <p className="font-bold text-yellow-400">Reihe {item.row}:</p>
                <p>{item.song} - {item.band}</p>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (showPassword && puzzle.hasPassword) {
      return (
        <div className="min-h-screen bg-gradient-to-b from-green-900 to-green-950 p-6">
          <button 
            onClick={() => setShowPassword(false)}
            className="mb-6 flex items-center gap-2 text-green-300 hover:text-green-100"
            style={{ fontFamily: 'monospace' }}
          >
            <ArrowLeft /> Zurück
          </button>
          
          <h2 className="text-2xl font-bold text-red-600 mb-6 text-center" style={{ fontFamily: 'monospace' }}>
            PASSWORTEINGABE
          </h2>

          {unlockedPuzzles[currentPuzzle] ? (
            <div className="max-w-md mx-auto">
              <div className="bg-green-800 border-4 border-green-950 p-6 text-green-100 text-center"
                   style={{ fontFamily: 'monospace' }}>
                <Check className="w-16 h-16 text-green-400 mx-auto mb-4" />
                <p className="text-xl mb-4 font-bold text-green-400">✓ GELÖST!</p>
                {puzzle.successText && (
                  <p className="mb-4 text-lg" style={{ fontSize: puzzle.passwordType === 'numbers' ? '4rem' : '1.125rem' }}>
                    {puzzle.successText}
                  </p>
                )}
                {puzzle.successImage && (
                  <div className="mt-4">
                    <img 
                      src={puzzle.successImage} 
                      alt="Success" 
                      className="w-full border-4 border-red-600"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'block';
                      }}
                    />
                    <div style={{ display: 'none' }} className="p-4 bg-red-900 text-white">
                      Zdjęcie nie może być załadowane. Wklej tutaj URL swojego zdjęcia.
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="max-w-md mx-auto space-y-4">
              {/* Zagadka 1 - normalne pole tekstowe */}
              {puzzle.passwordType === 'text' && (
                <>
                  <input
                    type="text"
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value.toUpperCase())}
                    placeholder="PASSWORT EINGEBEN..."
                    className="w-full bg-green-800 border-4 border-green-950 p-4 text-green-100 text-center text-xl
                               placeholder-green-600 focus:outline-none focus:border-red-600 uppercase"
                    style={{ fontFamily: 'monospace' }}
                  />
                </>
              )}

              {/* Zagadka 2 - S02E04 format */}
              {puzzle.passwordType === 'custom' && (
                <div className="flex justify-center gap-2">
                  <div className="bg-green-800 border-4 border-green-950 p-4 text-green-100 text-3xl font-bold"
                       style={{ fontFamily: 'monospace' }}>
                    S
                  </div>
                  {[0, 1].map((idx) => (
                    <div key={idx} className="flex flex-col items-center">
                      <button
                        type="button"
                        onClick={() => handleS02E04Change(idx, 'up')}
                        className="bg-red-600 hover:bg-red-700 text-white px-4 py-1 border-2 border-red-800"
                      >
                        ▲
                      </button>
                      <div className="bg-green-800 border-4 border-green-950 p-4 text-green-100 text-3xl font-bold w-16 text-center"
                           style={{ fontFamily: 'monospace' }}>
                        {s02e04Input[idx]}
                      </div>
                      <button
                        type="button"
                        onClick={() => handleS02E04Change(idx, 'down')}
                        className="bg-red-600 hover:bg-red-700 text-white px-4 py-1 border-2 border-red-800"
                      >
                        ▼
                      </button>
                    </div>
                  ))}
                  <div className="bg-green-800 border-4 border-green-950 p-4 text-green-100 text-3xl font-bold"
                       style={{ fontFamily: 'monospace' }}>
                    E
                  </div>
                  {[2, 3].map((idx) => (
                    <div key={idx} className="flex flex-col items-center">
                      <button
                        type="button"
                        onClick={() => handleS02E04Change(idx, 'up')}
                        className="bg-red-600 hover:bg-red-700 text-white px-4 py-1 border-2 border-red-800"
                      >
                        ▲
                      </button>
                      <div className="bg-green-800 border-4 border-green-950 p-4 text-green-100 text-3xl font-bold w-16 text-center"
                           style={{ fontFamily: 'monospace' }}>
                        {s02e04Input[idx]}
                      </div>
                      <button
                        type="button"
                        onClick={() => handleS02E04Change(idx, 'down')}
                        className="bg-red-600 hover:bg-red-700 text-white px-4 py-1 border-2 border-red-800"
                      >
                        ▼
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* Zagadka 3 - wybór kształtu + tekst */}
              {puzzle.passwordType === 'shape' && (
                <>
                  <div className="mb-4">
                    <p className="text-green-300 mb-3 text-center" style={{ fontFamily: 'monospace' }}>
                      Wähle eine Form:
                    </p>
                    <div className="grid grid-cols-2 gap-3">
                      {shapes.map((shape) => (
                        <button
                          key={shape.id}
                          type="button"
                          onClick={() => setSelectedShape(shape.id)}
                          className={`p-4 border-4 ${selectedShape === shape.id ? 'border-yellow-400' : 'border-green-950'} 
                                     bg-green-800 hover:bg-green-700 transition-all`}
                        >
                          <div className="flex items-center justify-center mb-2 h-16">
                            {shape.id === 'circle' && <div className={`w-12 h-12 rounded-full ${shape.color}`}></div>}
                            {shape.id === 'square' && <div className={`w-12 h-12 ${shape.color}`}></div>}
                            {shape.id === 'rhombus' && <div className={`w-12 h-12 ${shape.color} transform rotate-45`}></div>}
                            {shape.id === 'rectangle' && <div className={`w-16 h-10 ${shape.color}`}></div>}
                            {shape.id === 'triangle' && (
                              <svg width="50" height="50" viewBox="0 0 50 50" className="mx-auto">
                                <polygon points="25,5 45,45 5,45" fill="#3b82f6" />
                                <polygon points="25,5 45,45 25,45" fill="#2563eb" />
                              </svg>
                            )}
                          </div>
                          <p className="text-green-100 text-sm text-center" style={{ fontFamily: 'monospace' }}>
                            {shape.name}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>
                  <input
                    type="text"
                    value={puzzle3Text}
                    onChange={(e) => setPuzzle3Text(e.target.value.toUpperCase().replace(/[^A-Z]/g, ''))}
                    placeholder="PASSWORT EINGEBEN..."
                    className="w-full bg-green-800 border-4 border-green-950 p-4 text-green-100 text-center text-xl
                               placeholder-green-600 focus:outline-none focus:border-red-600 uppercase"
                    style={{ fontFamily: 'monospace' }}
                  />
                </>
              )}

              {/* Zagadka 7 - pole na 2 cyfry */}
              {puzzle.passwordType === 'numbers' && (
                <input
                  type="text"
                  value={passwordInput}
                  onChange={(e) => {
                    const value = e.target.value.replace(/[^0-9]/g, '');
                    if (value.length <= 2) {
                      setPasswordInput(value);
                    }
                  }}
                  placeholder="00"
                  maxLength={2}
                  className="w-full bg-green-800 border-4 border-green-950 p-4 text-green-100 text-center text-6xl
                             placeholder-green-600 focus:outline-none focus:border-red-600"
                  style={{ fontFamily: 'monospace', letterSpacing: '0.5em' }}
                />
              )}

              {/* Zagadka 8 - wybór emoji */}
              {puzzle.passwordType === 'emoji' && (
                <div className="mb-4">
                  <p className="text-green-300 mb-3 text-center" style={{ fontFamily: 'monospace' }}>
                    Wähle das richtige Tier:
                  </p>
                  <div className="grid grid-cols-3 gap-3">
                    {puzzle.emojis.map((emoji, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setSelectedEmoji(emoji)}
                        className={`p-6 border-4 ${selectedEmoji === emoji ? 'border-yellow-400 bg-green-700' : 'border-green-950 bg-green-800'} 
                                   hover:bg-green-700 transition-all text-5xl`}
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={handlePasswordSubmit}
                className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-6 
                           border-4 border-red-800 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.8)]"
                style={{ fontFamily: 'monospace' }}
              >
                BESTÄTIGEN
              </button>
            </div>
          )}
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-gradient-to-b from-green-900 to-green-950 p-6">
        <button 
          onClick={() => { setCurrentScreen('home'); setCurrentPuzzle(null); }}
          className="mb-6 flex items-center gap-2 text-green-300 hover:text-green-100"
          style={{ fontFamily: 'monospace' }}
        >
          <ArrowLeft /> Zurück zum Hauptmenü
        </button>
        
        <h2 className="text-3xl font-bold text-red-600 mb-8 text-center" style={{ fontFamily: 'monospace' }}>
          RÄTSEL #{currentPuzzle}
        </h2>

        <div className="space-y-4 max-w-md mx-auto">
          <button
            type="button"
            onClick={() => setShowHints(true)}
            className="w-full bg-green-700 hover:bg-green-600 text-white font-bold py-4 px-6 
                       border-4 border-green-900 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.8)]
                       flex items-center justify-center gap-3"
            style={{ fontFamily: 'monospace' }}
          >
            <Lightbulb className="w-6 h-6" />
            HINWEISE
          </button>

          {puzzle.hasPassword && (
            <button
              type="button"
              onClick={() => setShowPassword(true)}
              className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-6 
                         border-4 border-red-800 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.8)]
                         flex items-center justify-center gap-3"
              style={{ fontFamily: 'monospace' }}
            >
              <Lock className="w-6 h-6" />
              PASSWORTEINGABE
            </button>
          )}

          {puzzle.hasRegal && (
            <button
              type="button"
              onClick={() => setShowRegal(true)}
              className="w-full bg-yellow-600 hover:bg-yellow-500 text-white font-bold py-4 px-6 
                         border-4 border-yellow-800 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.8)]
                         flex items-center justify-center gap-3"
              style={{ fontFamily: 'monospace' }}
            >
              <Book className="w-6 h-6" />
              REGAL
            </button>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen">
      {currentScreen === 'home' && <HomeScreen />}
      {currentScreen === 'puzzle' && <PuzzleScreen />}
    </div>
  );
};

export default App;