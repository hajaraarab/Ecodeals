(async () => {
    // Dynamische imports voor de ESM-modules
    const imagemin = (await import('imagemin')).default;
    const imageminPngquant = (await import('imagemin-pngquant')).default;
    const imageminMozjpeg = (await import('imagemin-mozjpeg')).default;
    const imageminGifsicle = (await import('imagemin-gifsicle')).default;
  
    await imagemin(['src/images/*.{jpg,png,gif}'], {
      destination: 'public/images',
      plugins: [
        imageminMozjpeg({ quality: 75, progressive: true }),
        imageminPngquant({ quality: [0.65, 0.90], speed: 4 }),
        imageminGifsicle({ optimizationLevel: 3 })
      ]
    });
  
    console.log('Afbeeldingen zijn gecomprimeerd!');
  })();
  