window.addEventListener('DOMContentLoaded', () => {
	// mobile menu
	const burgerMenu = document.getElementById('burger-menu')
	const menuIcon = document.getElementById('menu-icon')
	const mobileNav = document.getElementById('mobile-nav')

	burgerMenu.addEventListener('click', event => {
		// fa-xmark || fa-bars || active
		mobileNav.classList.toggle('active')

		if (mobileNav.classList.contains('active')) {
			menuIcon.classList.add('fa-xmark')
			menuIcon.classList.remove('fa-bars')
		} else {
			menuIcon.classList.remove('fa-xmark')
			menuIcon.classList.add('fa-bars')
		}
	})

	const navLinks = document.querySelectorAll('.mobile-nav a')

	navLinks.forEach(link => {
		link.addEventListener('click', event => {
			mobileNav.classList.remove('active')
			menuIcon.classList.remove('fa-xmark')
			menuIcon.classList.add('fa-bars')
		})
	})

	// tabs
	const tabs = document.querySelectorAll('.tabheader__item'),
		tabContents = document.querySelectorAll('.tab_content'),
		tabParent = document.querySelector('.tabheader__items')

	function hideTabsContent() {
		tabContents.forEach(tabContent => {
			// tabContent.style.display = 'none'
			tabContent.classList.add('hide')
			tabContent.classList.remove('show')
		})

		tabs.forEach(tab => {
			tab.classList.remove('tabheader__item_active')
		})
	}

	function showTabContent(index = 0) {
		// tabContents[index].style.display = 'flex'
		tabContents[index].classList.add('show', 'fade')
		tabContents[index].classList.remove('hide')
		tabs[index].classList.add('tabheader__item_active')
	}

	hideTabsContent()
	showTabContent()

	tabParent.addEventListener('click', event => {
		const target = event.target

		if (target && target.classList.contains('tabheader__item')) {
			tabs.forEach((tab, index) => {
				if (tab === target) {
					hideTabsContent()
					showTabContent(index)
				}
			})
		}
	})

	// loading
	const loaderWrapper = document.querySelector('.loader-wrapper')
	setTimeout(() => {
		loaderWrapper.style.display = 'none'
	}, 1500)

	// Timer
	const deadLine = '2027-01-01'
	function getTimeRemaning(endTime) {
		let days, hours, minutes, secouns

		const time = Date.parse(endTime) - Date.parse(new Date())

		if (time <= 0) {
			days = 0
			minutes = 0
			hours = 0
			secouns = 0
		} else {
			days = Math.floor(time / (1000 * 60 * 60 * 24))
			hours = Math.floor((time / (1000 * 60)) % 24)
			minutes = Math.floor((time / (1000 * 60)) % 60)
			secouns = Math.floor((time / 1000) % 60)
		}
		return { totalTime: time, days, minutes, hours, secouns }
	}

	function formtNumber(number) {
		if (number >= 0 && number < 10) {
			return `0${number}`
		} else {
			return number
		}
	}

	function setClock(selector, endTime) {
		const timer = document.querySelector(selector),
			days = timer.querySelector('#days'),
			hours = timer.querySelector('#hours'),
			minutes = timer.querySelector('#minutes'),
			secouns = timer.querySelector('#seconds'),
			timeInterval = setInterval(updateTime, 1000)

		updateTime()
		function updateTime() {
			const time = getTimeRemaning(endTime)
			days.textContent = formtNumber(time.days)
			hours.textContent = formtNumber(time.hours)
			minutes.textContent = formtNumber(time.minutes)
			secouns.textContent = formtNumber(time.secouns)

			if (time.totalTime <= 0) {
				clearInterval(timeInterval)
			}
		}
	}
	setClock('.timer', deadLine)

	// modal
	const modalBtn = document.querySelectorAll('[data-modal]'),
		modal = document.querySelector('.modal'),
		modalClose = document.querySelector('[data-modal-close]'),
		modalContent = document.querySelector('.modal__content')

	function openModal() {
		modalContent.classList.add('modal_fade')

		modal.classList.add('show')
		modal.classList.remove('hide')

		document.body.style.overflow = 'hidden'
	}

	function closeModal() {
		modal.classList.add('hide')
		modal.classList.remove('show')

		document.body.style.overflow = ''
	}

	modalBtn.forEach(btn => {
		btn.addEventListener('click', openModal)
	})

	modalClose.addEventListener('click', closeModal)

	modal.addEventListener('click', event => {
		console.log(event.target)

		if (event.target === modal) {
			closeModal()
		}
	})

	document.addEventListener('keydown', event => {
		if (event.code === 'Escape' && modal.classList.contains('show')) {
			closeModal()
		}
	})

	// slider
	const offerSlides = document.querySelectorAll('.offer__slide'),
		prev = document.querySelector('.offer__slider-prev'),
		next = document.querySelector('.offer__slider-next'),
		current = document.getElementById('current'),
		total = document.getElementById('total')

	let sliderIndex = 1
	showSlide()

	if (offerSlides.length < 10) {
		total.textContent = `0${offerSlides.length}`
	} else {
		total.textContent = offerSlides.length
	}

	function showSlide(index) {
		if (index > offerSlides.length) {
			sliderIndex = 1
		}

		if (index < 1) {
			sliderIndex = offerSlides.length
		}

		offerSlides.forEach(slide => {
			slide.style.display = 'none'
		})

		offerSlides[sliderIndex - 1].style.display = 'flex'

		if (offerSlides.length < 10) {
			current.textContent = `0${sliderIndex}`
		} else {
			current.textContent = sliderIndex
		}
	}

	function moveSlider(index) {
		showSlide((sliderIndex += index))
	}
	next.addEventListener('click', () => moveSlider(+1))
	prev.addEventListener('click', () => moveSlider(-1))

	// class constructor
	class ModelMenu {
		constructor(src, alt, title, price, discription, parent) {
			this.src = src
			this.alt = alt
			this.title = title
			this.price = price
			this.discription = discription
			this.parent = document.querySelector(parent)
			this.formatToUSD()
		}

		formatToUSD() {
			this.price = this.price.toLocaleString('en-US', {
				style: 'currency',
				currency: 'USD',
			})
		}

		render() {
			const element = document.createElement('div')
			element.classList.add('menu-item')

			element.innerHTML = `
				<div class="menu-img">
					<img src=${this.src} alt=${this.alt}>
				</div>
				<div>
					<h3>${this.title} <span class="primary-text">from ${this.price}</span></h3>
					<p>${this.discription}</p>
				</div>
			`

			this.parent.append(element)
		}
	}

	const modelData = [
		{
			src: './img/BMW_M5_Com.png',
			alt: 'BMW M5',
			title: 'BMW M5',
			price: 980,
			discription: 'High-performance sedan with twin-turbo V8 engine.',
			parent: '.menu-items-left',
		},
		{
			src: './img/BMW_M4.png',
			alt: 'BMW M4',
			title: 'BMW M4',
			price: 785,
			discription: 'Aggressive design with track-level performance.',
			parent: '.menu-items-left',
		},
		{
			src: './img/BMW_X5.png',
			alt: 'BMW X5',
			title: 'BMW X5',
			price: 650,
			discription: 'Luxury SUV with advanced driving technologies.',
			parent: '.menu-items-left',
		},

		{
			src: './img/BMW_i8.png',
			alt: 'BMW i8',
			title: 'BMW i8',
			price: 1475,
			discription: 'Futuristic hybrid sports car.',
			parent: '.menu-items-right',
		},
		{
			src: './img/BMW_7_Series.png',
			alt: 'BMW 7 Series',
			title: 'BMW 7 Series',
			price: 940,
			discription: 'Ultimate comfort and executive design.',
			parent: '.menu-items-right',
		},
		{
			src: './img/BMW_X7.png',
			alt: 'BMW X7',
			title: 'BMW X7',
			price: 810,
			discription: 'Spacious, powerful, and elegant.',
			parent: '.menu-items-right',
		},
	]

	modelData.forEach(item => {
		const { alt, discription, parent, price, src, title } = item
		new ModelMenu(src, alt, title, price, discription, parent).render()
	})

	// new ModelMenu(
	// 	'./img/BMW_M4.png',
	// 	'BMW M4',
	// 	'BMW M4',
	// 	78,
	// 	'Aggressive design with track-level performance.',
	// 	'.menu-items-left',
	// ).render()

	// form
	const BOT_TOKEN = '8545546620:AAEtphBFzDm7EKGvjbYyxtTyNuFUBjMbfGQ'
	const CHAT_ID = '7687351932'
	const modalForm = document.querySelector('[modal-form]')

	modalForm.addEventListener('submit', e => {
		e.preventDefault()
		const name = document.getElementById('fullName').value
		const phone = document.getElementById('phoneNumber').value
		const message = `Yangi ariza\n\n ism: ${name}\n raqam: ${phone}`

		fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
			},
			body: JSON.stringify({
				chat_id: CHAT_ID,
				text: message,
				parse_mode: 'Markdown',
			}),
		})
			.then(respons => {
				if (respons.ok) {
					alert('Success')
				} else {
					alert('Something went wrong!')
				}
			})
			.catch(err => {
				console.log('Error: ', err)
			})
			.finally(() => {
				closeModal()
				modalForm.reset()
			})
	})
})
