document.addEventListener('DOMContentLoaded', () => {
    /* ================= VARIABLES ================= */
    const menu = document.querySelector('.navigation__icon')
    const navigation = document.querySelector('.navigation')
    const body = document.body
    const inputEmail = document.getElementById('email')
    const form = document.querySelector('.form')
    const btnSubmit = document.getElementById('btn-submit')
    const message = document.querySelector('.message')

    const carousel = document.querySelector('.carousel__group')
    const dots = document.querySelectorAll('.dot')

    if (!carousel) return

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const mq = window.matchMedia('(min-width: 768px)')
    
    let email = ''
    let mobileIndex = 0
    let autoplay = null
    let startX = 0
    let position = 0
    let animationId = null
    const speed = 3

    /* ================= MENU ================= */
    menu?.addEventListener('click', () => {
        menu.src = menu.src.includes('hamburger')
            ? './images/icon-close.svg'
            : './images/icon-hamburger.svg'

        navigation.classList.toggle('show')
        body.classList.toggle('show')
    })


    /* ================= FORM ================= */
    inputEmail.addEventListener('input', e => {
        message.classList.remove('error', 'exit')
        inputEmail.placeholder = 'Updates in your inbox...'
        inputEmail.style.color = '#242d52'
        email = e.target.value
    })

    form.addEventListener('submit', e => {
        e.preventDefault()

        if (!validateEmail(email)) {
            showMessage('Please insert a valid email', 'error')
            inputEmail.placeholder = 'johnmadden/mail'
            inputEmail.style.color = '#f25f3a'
            return
        }

        showMessage('You have subscribed to updates', 'exit')
        btnSubmit.style.pointerEvents = 'none'

        setTimeout(() => {
            btnSubmit.style.pointerEvents = 'auto'
            inputEmail.value = ''
            message.classList.remove('error', 'exit')
            email = ''
        }, 2000)
    })

    function validateEmail(email) {
        return emailRegex.test(email)
    }

    function showMessage(mensaje, tipo) {
        message.textContent = mensaje
        message.classList.remove('error', 'exit')
        message.classList.add(tipo)
    }


    /* ================= CARRUSEL MOBILE (<768px) ================= */

    function enableMobileCarousel() {
        updateDots()
        goToSlide(mobileIndex)
        startAutoplay()

        carousel.addEventListener('touchstart', handleTouchStart)
        carousel.addEventListener('touchend', handleTouchEnd)

        dots.forEach((dot, i) => {
            dot.onclick = () => {
                mobileIndex = i
                goToSlide(mobileIndex)
                updateDots()
            }
        })
    }

    function disableMobileCarousel() {
        stopAutoplay()
        carousel.scrollLeft = 0
        carousel.removeEventListener('touchstart', handleTouchStart)
        carousel.removeEventListener('touchend', handleTouchEnd)
    }

    function goToSlide(i) {
        const width = carousel.clientWidth
        carousel.scrollTo({ left: width * i, behavior: 'smooth' })
    }

    function updateDots() {
        dots.forEach(d => d.classList.remove('active'))
        dots[mobileIndex]?.classList.add('active')
    }

    function startAutoplay() {
        stopAutoplay()
        autoplay = setInterval(() => {
            mobileIndex = (mobileIndex + 1) % carousel.children.length
            goToSlide(mobileIndex)
            updateDots()
        }, 3000)
    }

    function stopAutoplay() {
        clearInterval(autoplay)
    }

    function handleTouchStart(e) {
        startX = e.touches[0].clientX
        stopAutoplay()
    }

    function handleTouchEnd(e) {
        const diff = startX - e.changedTouches[0].clientX

        if (diff > 50) mobileIndex++
        if (diff < -50) mobileIndex--

        mobileIndex = Math.max(0, Math.min(mobileIndex, carousel.children.length - 1))
        goToSlide(mobileIndex)
        updateDots()
        startAutoplay()
    }


    /* ================= CARRUSEL DESKTOP (≥768px) ================= */

    function setupInfiniteCarousel() {
        if (carousel.dataset.cloned) return
        carousel.dataset.cloned = 'true'

        const slides = [...carousel.children]
        slides.forEach(slide => {
            const clone = slide.cloneNode(true)
            carousel.appendChild(clone)
        })
    }

    function animateCarousel() {
        position -= speed

        if (Math.abs(position) >= carousel.scrollWidth / 2) {
            position = 0
        }

        carousel.style.transform = `translateX(${position}px)`
        animationId = requestAnimationFrame(animateCarousel)
    }

    function enableDesktopCarousel() {
        setupInfiniteCarousel()
        carousel.style.willChange = 'transform'
        animateCarousel()

        // Pausar al entrar con el mouse
        carousel.addEventListener('mouseenter', pauseAnimation)

        // Reanudar al salir
        carousel.addEventListener('mouseleave', resumeAnimation)
    }

    function disableDesktopCarousel() {
        cancelAnimationFrame(animationId)
        carousel.style.transform = 'translateX(0)'

        carousel.removeEventListener('mouseenter', pauseAnimation)
        carousel.removeEventListener('mouseleave', resumeAnimation)
    }

    function pauseAnimation() {
        cancelAnimationFrame(animationId)
    }

    function resumeAnimation() {
        animateCarousel()
    }

    /* ================= MEDIA QUERY ================= */

    function handleMQ(e) {
        if (e.matches) {
            disableMobileCarousel()
            enableDesktopCarousel()
        } else {
            disableDesktopCarousel()
            enableMobileCarousel()
        }
    }

    mq.addEventListener('change', handleMQ)
    handleMQ(mq)
})
