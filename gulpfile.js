const { src, dest, watch, series } = require('gulp')

// JavaScript 
const uglify = require('gulp-uglify')

// CSS y SASS
const sass = require('gulp-sass')(require('sass'))
const postcss = require('gulp-postcss')
const autoprefixer = require('autoprefixer')
const sourcemaps = require('gulp-sourcemaps')
const cssnano = require('cssnano')
const plumber = require('gulp-plumber')

function html() {
    return src('src/*.html')
        .pipe( dest('build') )
}

function js() {
    return src('src/js/*.js')
        .pipe( uglify() )
        .pipe( dest('build/js') )
}

function css(done) {
    src('src/scss/app.scss')
        .pipe( plumber({
            errorHandler: function(err) {
                console.error('Error en la tarea CSS:', err.message)
                this.emit('end')
            }
        }) )
        .pipe( sourcemaps.init() )
        .pipe( sass() )
        .pipe( postcss([ autoprefixer(), cssnano() ]) )
        // .pipe( postcss([ autoprefixer() ]) )
        .pipe( sourcemaps.write('.') )
        .pipe( dest('build/css') )

    done()
}

function images() {
    return src('src/images/**/*', { buffer: true, encoding: false })
        .pipe( dest('build/images') )
}

function dev() {
    watch( 'src/*.html', html )
    watch( 'src/scss/**/*.scss', css )
    watch( 'src/js/*.js', js )
    watch( 'src/images/**/*' )
}

exports.html = html
exports.js = js
exports.css = css
exports.images = images
exports.dev = dev

exports.default = series( html, js, css, images, dev )