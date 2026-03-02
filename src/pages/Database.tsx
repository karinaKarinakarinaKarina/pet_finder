import React, { useState } from 'react';

const MordochkaFinder: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'cats' | 'dogs'>('all');

  const filterPhotos = (category: 'all' | 'cats' | 'dogs') => {
    setActiveFilter(category);
  };

  // Массив с данными о фотографиях
  const photos = [
    { id: 1, category: 'cats', alt: 'Cat 1' },
    { id: 2, category: 'dogs', alt: 'Dog 1' },
    { id: 3, category: 'cats', alt: 'Cat 2' },
    { id: 4, category: 'dogs', alt: 'Dog 2' },
    { id: 5, category: 'cats', alt: 'Cat 3' },
    { id: 6, category: 'dogs', alt: 'Dog 3' }
  ];

  // Фильтруем фотографии в зависимости от выбранной категории
  const filteredPhotos = activeFilter === 'all' 
    ? photos 
    : photos.filter(photo => photo.category === activeFilter);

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
        }
        
        h1 {
            font-family: 'Peach Velvet';
            font-size: 65px;
            margin-top: 180px;
            color: #51190C;
            letter-spacing: 5px;
            margin-bottom: -350px;
            padding-bottom: 150px;
        }
        
        .filters {
            display: flex;
            justify-content: center;
            gap: 40px;
            margin: 210px 0 40px 0;
        }

        .filter-btn {
            font-family: 'Peach Velvet';
            font-size: 24px;
            cursor: pointer;
            padding: 5px 15px;
            transition: all 0.3s ease;
            color: #51190C;  /* Коричневый цвет для кнопок */
        }

        .filter-btn.active {
            font-weight: bold;
            text-decoration: underline;
            color: #51190C;  /* Коричневый цвет для активной кнопки */
        }

        .photo-grid {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            gap: 65px;
            max-width: 1200px;
            margin: 0 auto;
            padding: 0px;
        }

        .photo-item {
            width: 320px;
            height: 300px;
            border: 5px solid rgba(117, 117, 117, 0.7);
            border-radius: 20px;
            background-color: rgba(255, 255, 255, 0.15);
            backdrop-filter: blur(5px);
            display: flex;
            align-items: center;
            justify-content: center;
            overflow: hidden;
        }

        .photo-item img {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }

        .photo-item span {
            font-family: 'Peach Velvet';
            color: rgba(117, 117, 117, 0.5);
            font-size: 18px;
        }

        center {
            display: block;
            text-align: center;
            margin-top: -190px;
        }
      `}</style>

      <center>
        <h1>Mordochka</h1>
        <h1>Finder</h1>
      </center>

      <div className="filters">
        <div 
          className={`filter-btn ${activeFilter === 'all' ? 'active' : ''}`}
          onClick={() => filterPhotos('all')}
          style={{ fontSize: '30px'  }}
        >
          all
        </div>
        <div 
          className={`filter-btn ${activeFilter === 'cats' ? 'active' : ''}`}
          onClick={() => filterPhotos('cats')}
          style={{ fontSize: '30px' }}
        >
          cats
        </div>
        <div 
          className={`filter-btn ${activeFilter === 'dogs' ? 'active' : ''}`}
          onClick={() => filterPhotos('dogs')}
          style={{ fontSize: '30px' }}
        >
          dogs
        </div>
      </div>

      <div className="photo-grid" id="photoGrid">
        {filteredPhotos.map(photo => (
          <div 
            key={photo.id} 
            className="photo-item" 
            data-category={photo.category}
          >
            <img src="" alt={photo.alt} />
          </div>
        ))}
      </div>
    </>
  );
};

export default MordochkaFinder;