import React from 'react';
import { useNavigate } from 'react-router-dom';

const NotFoundPage: React.FC = () => {
  const navigate = useNavigate();

  const handleUploadClick = () => {
    // Переход на страницу Email
    navigate('/email');
  };

  const handleLeaveClick = () => {
    // Возврат на главную страницу
    navigate('/');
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
            margin-bottom: -40px;
            color: #51190C;
            letter-spacing: 5px;
            padding-top: -100px;
            margin-top: 30px;
            transform: translateY(90px);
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
            font-family: 'Peach Velvet';
        }

        .upload-button:hover {
            background-color: rgba(0, 0, 0, 0.08);
        }

        .upload-button:active {
            background-color: rgba(0, 0, 0, 0.12);
        }

        center {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            height: 100vh;
            text-align: center;
            margin-top: -75px;
        }

        p {
            color: #000000;
            font-family: 'Peach Velvet';
            padding-top: 10px;
        }

        button {
            background: none;
            border: none;
            cursor: pointer;
        }

        .message-container {
            position: fixed;
            top: 38%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 80%;
            max-width: 800px;
            text-align: center;
            z-index: 10;
            pointer-events: none;
        }

        .button-container {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 20px;
            margin-top: 20px;
        }

        .dog-container {
            margin-top: 200px;
        }

        .dog-image {
            width: 370px;
            height: auto;
            display: block;
        }

        .icon {
            width: 48px;
            height: 48px;
        }
      `}</style>

      <center>
        <h1>Mordochka</h1>
        <h1>Finder</h1>

        <div className="message-container">
          <p style={{ 
            fontSize: '28px', 
            lineHeight: '1.4', 
            margin: 0, 
            textShadow: '2px 2px 4px rgba(255, 255, 255, 0.8)',
            color: '#000000'
          }}>
            We haven't met your friend yet, but you can upload his photo to our database and we will send you a notification if he is found.
          </p>
        </div>

        <div className="button-container">
          
          <img 
            src='../static/uploadicon.png' 
            className="icon"
            alt="upload icon"
          />
          
          <button 
            className="upload-button" 
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}
            onClick={handleUploadClick}
          >
            <span style={{ fontFamily: 'Peach Velvet', fontSize: '35px', color: '#000000' }}>
              Upload
            </span>
          </button>

          <div className="dog-container"> 
            <img 
              src='../static/dog.png' 
              className="dog-image"
              alt="dog"
            />
          </div>

          <button 
            className="upload-button" 
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}
            onClick={handleLeaveClick}
          >
            <span style={{ fontFamily: 'Peach Velvet', fontSize: '35px', color: '#000000' }}>
              Leave
            </span>
          </button>
          
          <img 
            src='../static/exiticon.png' 
            className="icon"
            alt="exit icon"
          />

        </div>
      </center>
    </>
  );
};

export default NotFoundPage;