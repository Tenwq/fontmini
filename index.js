import Fontmin from 'fontmin';

// const fontmin = new Fontmin()
//     .src('fonts/*.ttf')
//     .dest('build/fonts');

const fontmin = new Fontmin()
    .src('fonts/*.ttf')
    .dest('build/fonts')
    .use(Fontmin.glyph({
        text: '0123456789',
        hinting: false         // keep ttf hint info (fpgm, prep, cvt). default = true
    }));

fontmin.run(function (err, files) {
    if (err) {
        throw err;
    }

    console.log(files[0]);
    // => { contents: <Buffer 00 01 00 ...> }
});