import React, { useEffect, useRef } from 'react';

const FoundPage: React.FC = () => {
  // Создаем refs для элементов, к которым будем обращаться
  const userImageRef = useRef<HTMLImageElement>(null);
  const userPlaceholderRef = useRef<HTMLSpanElement>(null);
  const aiImageRef = useRef<HTMLImageElement>(null);
  const aiPlaceholderRef = useRef<HTMLSpanElement>(null);
  const sourceTextRef = useRef<HTMLSpanElement>(null);

  // Функции для обновления контента (доступны глобально)
  useEffect(() => {
    // Делаем функции доступными глобально для вызова из консоли или других скриптов
    (window as any).displayUserImage = (imageSrc: string) => {
      if (userImageRef.current && userPlaceholderRef.current) {
        userImageRef.current.src = imageSrc;
        userImageRef.current.style.display = 'block';
        userPlaceholderRef.current.style.display = 'none';
      }
    };

    (window as any).displayAIImage = (imageSrc: string) => {
      if (aiImageRef.current && aiPlaceholderRef.current) {
        aiImageRef.current.src = imageSrc;
        aiImageRef.current.style.display = 'block';
        aiPlaceholderRef.current.style.display = 'none';
      }
    };

    (window as any).displaySource = (source: string) => {
      if (sourceTextRef.current) {
        sourceTextRef.current.textContent = source;
      }
    };

    // Очистка при размонтировании компонента
    return () => {
      delete (window as any).displayUserImage;
      delete (window as any).displayAIImage;
      delete (window as any).displaySource;
    };
  }, []);

  return (
    <>
      <style>{`
        @font-face {
            font-family: 'Winter Blues';
            src: url('../static/fonts/winter-blues-cufonfonts-webfont/WinterBlues-0WGB4.woff') format('woff');
        }
        @font-face {
            font-family: 'Peach Velvet';
            src: url('../static/fonts/peach-velvet-cufonfonts-webfont/Peach Velvet.woff') format('woff');
        }

        body {
            font-family: 'Peach Velvet';
            margin: 0;
            padding: 0;
            background-color: #FFFFFF;  /* Белый фон */
            color: #000000;  
            min-height: 100vh;
        }
        
        h1 {
            font-family: 'Peach Velvet';
            font-size: 65px;
            margin-bottom: -60px;
            color: #51190C;  /* Коричневый цвет только для заголовков */
            letter-spacing: 5px;
            padding-top: 0px;
        }

        center {
            display: block;
            text-align: center;
        }

        p {
            color: #000000;
        }

        span:not(.special) {
            color: #000000;
        }

        .placeholder-text {
            color: rgba(0, 0, 0, 0.5) !important;
        }
        center {
        margin-top: -80px;
        }
      `}</style>

      <center>
        <h1>Mordochka</h1>
        <h1>Finder</h1>
        
        <p style={{ 
          paddingTop: '90px', 
          letterSpacing: '3px', 
          fontSize: '25px', 
          marginBottom: '50px',
          color: '#000000'  /* Явно указываем черный цвет */
        }}>
          We found your friend!
        </p>
        
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          gap: '60px', 
          marginTop: '-20px' 
        }}>
          {/* Левое изображение (User photo) */}
          <div style={{ 
            width: '300px', 
            height: '300px', 
            border: '5px solid rgba(0, 0, 0, 0.7)',  /* Черная рамка */
            borderRadius: '20px', 
            backgroundColor: 'rgba(0, 0, 0, 0.05)',  /* Полупрозрачный черный фон */
            backdropFilter: 'blur(5px)', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            overflow: 'hidden'
          }}>
            <img 
              ref={userImageRef}
              id="user-image" 
              src="" 
              alt="Your photo" 
              style={{ 
                width: '100%', 
                height: '100%', 
                objectFit: 'cover', 
                display: 'none' 
              }}
            />
            <span 
              ref={userPlaceholderRef}
              id="user-placeholder" 
              className="placeholder-text"
              style={{ 
                fontFamily: "'Peach Velvet'", 
                color: 'rgba(0, 0, 0, 0.5)',  /* Полупрозрачный черный */
                fontSize: '18px' 
              }}
            >
              Your photo
            </span>
          </div>

          {/* Центральная колонка с source */}
          <div style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            gap: '10px' 
          }}>
            <span style={{ 
              fontFamily: "'Peach Velvet'", 
              fontSize: '20px', 
              color: '#51190C',  /* Коричневый для "source:" */
              letterSpacing: '2px' 
            }}>
              source:
            </span>
            <span 
              ref={sourceTextRef}
              id="source-text" 
              style={{ 
                fontFamily: "'Peach Velvet'", 
                fontSize: '18px', 
                color: 'rgba(0, 0, 0, 0.8)'  /* Черный с небольшой прозрачностью */
              }}
            >
              No source yet
            </span>
          </div>

          {/* Правое изображение (AI result) */}
          <div style={{ 
            width: '300px', 
            height: '300px', 
            border: '5px solid rgba(0, 0, 0, 0.7)',  /* Черная рамка */
            borderRadius: '20px', 
            backgroundColor: 'rgba(0, 0, 0, 0.05)',  /* Полупрозрачный черный фон */
            backdropFilter: 'blur(5px)', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            overflow: 'hidden'
          }}>
            <img 
              ref={aiImageRef}
              id="ai-image" 
              src="" 
              alt="AI result" 
              style={{ 
                width: '100%', 
                height: '100%', 
                objectFit: 'cover', 
                display: 'none' 
              }}
            />
            <span 
              ref={aiPlaceholderRef}
              id="ai-placeholder" 
              className="placeholder-text"
              style={{ 
                fontFamily: "'Peach Velvet'", 
                color: 'rgba(0, 0, 0, 0.5)',  /* Полупрозрачный черный */
                fontSize: '18px' 
              }}
            >
              AI result
            </span>
          </div>
        </div>
      </center>
    </>
  );
};

export default FoundPage;