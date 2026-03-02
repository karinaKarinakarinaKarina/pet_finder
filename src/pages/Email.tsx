import React from 'react';
import { useNavigate } from 'react-router-dom';

const EmailPage: React.FC = () => {
  const navigate = useNavigate();

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      const email = event.currentTarget.value;
      // Здесь вы можете сохранить email если нужно
      console.log('Entered email:', email);
      // Переход на страницу Afteremail
      navigate('/afteremail');
    }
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

        body {
            font-family: 'Peach Velvet';
            margin: 0;
            padding: 0;
            background-color: white;
            color: black;
            min-height: 100vh;
            position: relative;
        }
        
        h1 {
            font-family: 'Peach Velvet';
            font-size: 65px;
            margin-bottom: -40px;
            padding-top: -50px;
            color: #51190C;
            letter-spacing: 5px;
            padding-top: 5px;
        }

        center {
            display: block;
            text-align: center;
            margin-top: -190px;
        }

        input::placeholder {
            color: rgba(81, 25, 12, 0.5);
            font-family: 'Peach Velvet';
            opacity: 1;
        }

        input:focus {
            border-color: #51190C;
        }
      `}</style>

      <center>
        <h1>Mordochka</h1>
        <h1>Finder</h1>
        
        <p style={{ 
          paddingTop: '100px', 
          letterSpacing: '3px', 
          fontSize: '25px', 
          marginBottom: '20px' 
        }}>
          Leave your email for feedback:
        </p>
        
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          gap: '10px', 
          marginTop: '20px' 
        }}>
          <img 
            src='../static/emailicon.png' 
            style={{ width: '30px', height: '30px' }}
            alt="email icon"
          />
          <input 
            type="email" 
            placeholder="your.email@example.com" 
            onKeyDown={handleKeyDown}
            style={{
              width: '300px',
              padding: '15px 20px',
              fontFamily: "'Peach Velvet', sans-serif",
              fontSize: '18px',
              border: '3px solid rgba(117, 117, 117, 0.7)',
              borderRadius: '15px',
              backgroundColor: 'rgba(255, 255, 255, 0.15)',
              backdropFilter: 'blur(5px)',
              outline: 'none',
              color: '#51190C'
            }}
          />
        </div>
      </center>

      <img 
        src='../static/catemail.png' 
        style={{
          position: 'fixed',
          bottom: '20px',
          right: '20px',
          width: '290px',
          height: 'auto',
          zIndex: 100,
          pointerEvents: 'none'
        }}
        alt="cat with email"
      />
    </>
  );
};

export default EmailPage;