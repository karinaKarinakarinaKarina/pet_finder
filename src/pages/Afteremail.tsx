import React, { useEffect, useRef } from 'react';

const Afteremail: React.FC = () => {
  const imgRef = useRef<HTMLImageElement>(null);
  const placeholderRef = useRef<HTMLSpanElement>(null);

  const displayUploadedImage = (imageSrc: string) => {
    if (imgRef.current && placeholderRef.current) {
      imgRef.current.src = imageSrc;
      imgRef.current.style.display = 'block';
      placeholderRef.current.style.display = 'none';
    }
  };

  useEffect(() => {
    (window as any).displayUploadedImage = displayUploadedImage;
    
    return () => {
      delete (window as any).displayUploadedImage;
    };
  }, []);

  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Wait for notification</title>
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
            background-color: white;
            margin: 0;
            padding: 0;
            color: black;
          }
          h1 {
            font-family: 'Peach Velvet';
            font-size: 65px;
            margin-bottom: -30px;
            color: #51190C;
            letter-spacing: 5px;
            padding-top: 5px;
          }
          center {
            margin-top: -100px;
          }
        `}</style>
      </head>
      <body>
        <center>
          <h1>Mordochka</h1> <h1>Finder</h1>
          
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '50px',
            marginTop: '20px',      
            maxWidth: '1200px',
            marginLeft: 'auto',
            marginRight: 'auto',
            paddingTop: '20px'         
          }}>
            <p style={{
              letterSpacing: '3px',
              fontSize: '25px',
              textAlign: 'left',
              maxWidth: '500px',
              color: 'black'
            }}>
              The photo is in our database and we will send you a notification when we find your friend!
            </p>

            <div style={{
              width: '300px',
              height: '300px',
              border: '5px solid rgba(117, 117, 117, 0.7)',
              borderRadius: '20px',
              backgroundColor: 'rgba(255, 255, 255, 0.15)',
              backdropFilter: 'blur(5px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden'
            }}>
              <img
                ref={imgRef}
                id="uploaded-image"
                src=""
                alt="Uploaded photo"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'none'
                }}
              />
              <span
                ref={placeholderRef}
                id="image-placeholder"
                style={{
                  fontFamily: 'Peach Velvet',
                  color: 'rgba(117, 117, 117, 0.5)',
                  fontSize: '18px'
                }}
              >
                No image yet
              </span>
            </div>
          </div>
        </center>
      </body>
    </html>
  );
};

export default Afteremail;