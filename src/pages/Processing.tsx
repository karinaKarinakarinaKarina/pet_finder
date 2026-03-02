import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const ProcessingPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState<'processing' | 'success' | 'failure'>('processing');
  
  const fileData = location.state as {
    fileName?: string;
    fileType?: string;
    fileSize?: number;
  } | null;

  // Имитация работы нейросети
  useEffect(() => {
    let mounted = true;

    const processImage = async () => {
      const progressInterval = setInterval(() => {
        if (!mounted) return;
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(progressInterval);
            return 100;
          }
          return prev + 2;
        });
      }, 100);

      // Имитация работы нейросети (5 секунд)
      setTimeout(() => {
        if (!mounted) return;
        clearInterval(progressInterval);
        
        const randomResult = Math.random();
        
        if (randomResult > 0.5) {
          setStatus('success');
          setTimeout(() => {
            navigate('/found', { 
              state: { 
                fileName: fileData?.fileName,
                message: "We found your friend!",
                confidence: Math.floor(Math.random() * 30 + 70) + "%", // 70-100%
                source: "PetFinder database"
              } 
            });
          }, 500);
        } else {
          // Не нашли
          setStatus('failure');
          setTimeout(() => {
            navigate('/not-found', { 
              state: { 
                fileName: fileData?.fileName,
                message: "We haven't met your friend yet",
                suggestion: "You can upload his photo to our database"
              } 
            });
          }, 500);
        }
      }, 5000); // 5 секунд обработки
    };

    processImage();

    return () => {
      mounted = false;
    };
  }, [navigate, fileData]);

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

        html, body {
            margin: 0;
            padding: 0;
            width: 100%;
            height: 100%;
            overflow: hidden;
        }

        body {
            font-family: 'Peach Velvet';
            background-color: #FFFFFF;
            color: #000000;
            height: 100vh;
            overflow: hidden;
            position: fixed;
            width: 100%;
        }
        
        h1 {
            font-family: 'Peach Velvet';
            font-size: 65px;
            margin-bottom: -70px;
            color: #51190C;
            letter-spacing: 5px;
            padding-top: -10px;
        }

        center {
            display: block;
            text-align: center;
            height: 100vh;
            overflow: hidden;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            margin-top: 40px;
        }

        p {
            color: #000000;
            font-family: 'Peach Velvet';
            padding-top: 0;
            margin: 0;
        }

        .content-wrapper {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            width: 100%;
        }

        .progress-bar {
            width: 400px;
            height: 10px;
            background-color: rgba(0, 0, 0, 0.1);
            border-radius: 5px;
            margin-top: 20px;
            overflow: hidden;
        }

        .progress-fill {
            height: 100%;
            background-color: #51190C;
            transition: width 0.3s ease;
            border-radius: 5px;
        }

        .progress-text {
            font-size: 18px;
            color: #51190C;
            margin-top: 10px;
        }

        .file-info {
            font-size: 16px;
            color: rgba(0, 0, 0, 0.5);
            margin-top: 20px;
            max-width: 400px;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }

        .status-message {
            font-size: 20px;
            color: #51190C;
            margin-top: 20px;
            animation: pulse 1.5s ease-in-out infinite;
        }

        @keyframes pulse {
            0% { opacity: 0.6; }
            50% { opacity: 1; }
            100% { opacity: 0.6; }
        }

        .debug-info {
            position: fixed;
            bottom: 10px;
            left: 10px;
            font-size: 12px;
            color: rgba(0, 0, 0, 0.3);
        }
      `}</style>

      <center>
        <div className="content-wrapper">
          <h1>Mordochka</h1>
          <h1>Finder</h1>
          
          <p style={{ 
            paddingTop: '100px', 
            letterSpacing: '3px', 
            fontSize: '25px', 
            marginBottom: '-20px',
            color: '#000000'
          }}>
            {status === 'processing' && "We're looking for it..."}
            {status === 'success' && "Found a match!"}
            {status === 'failure' && "No match found..."}
          </p>
          
          <img 
            src='../static/process.gif' 
            style={{ 
              marginTop: '0px', 
              display: 'block', 
              width: 'auto', 
              height: '400px',
              opacity: status === 'processing' ? 1 : 0.5
            }} 
            alt="processing animation"
          />

          {/* Прогресс-бар */}
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${progress}%` }}
            />
          </div>
          
          <p className="progress-text">
            {progress}% complete
          </p>

          {/* Информация о файле */}
          {fileData?.fileName && (
            <p className="file-info">
              Processing: {fileData.fileName}
            </p>
          )}

          {/* Статус сообщение */}
          {status !== 'processing' && (
            <p className="status-message">
              {status === 'success' 
                ? "Redirecting to results..." 
                : "Redirecting to upload page..."}
            </p>
          )}
        </div>
      </center>

    </>
  );
};

export default ProcessingPage;