import React, { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const MainPage: React.FC = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      console.log('Selected file:', file.name);
      
      // Показываем состояние загрузки
      setIsLoading(true);
      
      // Переходим на страницу Processing
      navigate('/processing', { 
        state: { 
          fileName: file.name,
          fileType: file.type,
          fileSize: file.size 
        } 
      });
      
      // Сбрасываем состояние через 5 секунд
      setTimeout(() => {
        setIsLoading(false);
      }, 5000);
    }
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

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
        @font-face {
            font-family: 'Kaushan Script';
            src: url('../static/fonts/Kaushan_Script/KaushanScript-Regular.ttf') format('truetype');
        }

        body {
            font-family: 'Peach Velvet';
            margin: 0;
            padding: 0;
            background-color: #FFFFFF;
            color: #000000;
            min-height: 100vh;
            position: relative;
        }
        
        h1 {
            font-family: 'Peach Velvet';
            font-size: 65px;
            margin-bottom: -40px;
            color: #51190C;
            letter-spacing: 5px;
            padding-top: 15px;
        }

        h3 {
            font-family: 'Peach Velvet';
            color: #000000;
            padding-top: 90px;
            letter-spacing: 3px;
            font-size: 25px;
            margin: 0;
        }

        .upload-button {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 210px;
            height: 100px;
            border: 5px solid rgba(0, 0, 0, 0.7);
            border-radius: 20px;
            background-color: rgba(0, 0, 0, 0.03);
            backdrop-filter: blur(17px); 
            -webkit-backdrop-filter: blur(8px);
            cursor: pointer;
            transition: all 0.3s ease;
            padding: 0;
            text-decoration: none;
        }

        .upload-button:hover {
            background-color: rgba(0, 0, 0, 0.08);
        }

        .upload-button:active {
            background-color: rgba(0, 0, 0, 0.12);
        }

        .upload-button.loading {
            opacity: 0.5;
            cursor: not-allowed;
        }

        .plus-icon {
            color: #000000;
            font-size: 60px;
            font-weight: 300;
            line-height: 1;
            user-select: none;
        }

        #file-input {
            display: none;
        }

        center {
            display: block;
            text-align: center;
            margin-top: -240px;
        }

        p {
            color: #000000;
            font-family: 'Peach Velvet';
        }

        a {
            text-decoration: none;
            color: inherit;
        }

        .view-database {
            position: fixed;
            bottom: 35px;
            right: 10px;
            width: 290px;
            z-index: 100;
            font-size: 35px;
            margin: 0;
            cursor: pointer;
            transition: opacity 0.3s ease;
        }

        .view-database:hover {
            opacity: 0.7;
        }

        .database-link {
            text-decoration: none;
            color: inherit;
            display: block;
        }

        .bottom-left-text {
            position: absolute;
            left: 20px;
            bottom: 32px;
            margin-bottom: 0;
            font-size: 35px;
        }
      `}</style>

      <center>
        <h1>Mordochka</h1>
        <h1>Finder</h1>
        
        <h3>
          Find your lost mordochka with a photo
        </h3>

        <div style={{ 
          position: 'relative', 
          display: 'inline-block', 
          marginTop: '20px' 
        }}>
          <label 
            htmlFor="file-input" 
            className={`upload-button ${isLoading ? 'loading' : ''}`}
            style={{ 
              position: 'relative', 
              zIndex: 2,
              cursor: isLoading ? 'not-allowed' : 'pointer'
            }}
            onClick={!isLoading ? handleButtonClick : undefined}
          >
            <span className="plus-icon">+</span>
          </label>
          
          <img 
            src='/../static/catforbutton.png' 
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-20%, -20%)',
              width: 'auto',
              height: '305px',
              zIndex: 1,
              opacity: isLoading ? 0.5 : 1,
              pointerEvents: 'none'
            }}
            alt="cat for button"
          />
        </div>

        <input 
          ref={fileInputRef}
          type="file" 
          id="file-input" 
          accept="image/*"
          onChange={handleFileChange}
          style={{ display: 'none' }}
          disabled={isLoading}
        />
      </center>

      <p className="bottom-left-text">
        only for cats and dogs
      </p>

      <div className="view-database">
        {/* Используем Link из react-router-dom для навигации на Database */}
        <Link 
          to="/database" 
          className="database-link"
        >
          <p style={{ margin: 0 }}>view database</p>
        </Link>
      </div>
    </>
  );
};

export default MainPage;