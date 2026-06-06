var $ = jQuery.noConflict();
$(document).ready(function () {
  //  console.log("ready!");

  // FORM STEPPER LOGIC STARTS

  function stepHeight() {
    let activeHeight = $('.steps-wrap .step.active').height();
    $('.steps-wrap').height(activeHeight);
  }

  stepHeight();

  function stepperLogic() {
    $('.referral-form-block .next-btn').click(function(e){
      e.preventDefault();
      let nextStep = $('.steps-wrap .step.active').next();
      let nextStepper = $('.steppers .btn.active').next();
      let newHeight = nextStep.height()
      $('.steps-wrap .step.active').removeClass('active');
      $('.steppers .btn.active').removeClass('active')
      nextStep.addClass('active')
      stepHeight();
      $('.steps-wrap .step.active').animate({
        left: 0
      })
      nextStepper.addClass('active')
      $(window).scrollTop($('.steps-wrap').offset().top - 100)


    })

    $('.referral-form-block .cancel-btn').click(function(e){
      e.preventDefault();
      $('.steps-wrap .step').removeClass('active');
      $('.steppers .btn').removeClass('active');
      $('.steps-wrap .step-1').addClass('active');
      $('.steppers .btn:first-child').addClass('active');
      stepHeight();
      $('.steps-wrap .step:not(.step-1)').animate({
        left: '100%'
      })
      $(window).scrollTop($('.steps-wrap').offset().top - 100)
    })
  }

  stepperLogic()

  // FORM STEPPER LOGIC ENDS


  if (window.location.pathname === "/" || window.location.pathname === "" || window.location.pathname === "/Users/nishant/Documents/ACO/index.html") {
    // console.log("You are on the homepage.");
    $('header .login-btn').addClass('ac-primary')
  } else {
    // console.log("This is not the homepage.");
  }



   $('.search .banner-search').click(function(e){
    $('.search-suggestions').fadeIn();
   })

   $('.search .banner-search').blur(function(e){
    $('.search-suggestions').fadeOut();
   })


  // CAROUSEL LOGIC STARTS

  const eventsCarousel = new Swiper('.events-carousel', {
    slidesPerView: 3,
    loop: false,
    spaceBetween: 24,
    a11y: {
      prevSlideMessage: '',
      nextSlideMessage: 'Next',
    },
    pagination: {
      el: '.swiper-pagination',
      clickable: true
    },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    }
  });

  const serviceCardsCarousel = new Swiper('.service-cards-carousel', {
    slidesPerView: 4,
    slidesPerGroup: 4,
    loop: false,
    spaceBetween: 10,
    a11y: {
      prevSlideMessage: '',
      nextSlideMessage: 'Next',
    },
    pagination: {
      el: '.swiper-pagination',
      clickable: true
    },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
    breakpoints: {
      0: {
        slidesPerView: 1,
        spaceBetween: 20,
        slidesPerGroup: 2,
      },
      375: {
        slidesPerView: 2,
        spaceBetween: 20,
        slidesPerGroup: 2,
      },
      768: {
        slidesPerView: 3,
        slidesPerGroup: 2,
      },
      1024: {
        slidesPerView: 4,
        spaceBetween: 24,
        slidesPerGroup: 4,
      }
    }
  });

  const newsCardsCarousel = new Swiper('.news-cards-carousel', {
    slidesPerView: 4,
    slidesPerGroup: 4,
    loop: false,
    spaceBetween: 24,
    a11y: {
      prevSlideMessage: '',
      nextSlideMessage: 'Next',
    },
    pagination: {
      el: '.swiper-pagination',
      clickable: true
    },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
    breakpoints: {
      0: {
        slidesPerView: 1,
        spaceBetween: 20,
        slidesPerGroup: 1,
      },
      375: {
        slidesPerView: 2,
        spaceBetween: 20,
        slidesPerGroup: 2,
      },
      768: {
        slidesPerView: 3,
        slidesPerGroup: 3,
      },
      1024: {
        slidesPerView: 4,
        spaceBetween: 24,
        slidesPerGroup: 4,
      }
    }
  });

  const communityCarousel = new Swiper('.community-carousel', {
    slidesPerView: 1,
    loop: false,
    a11y: {
      prevSlideMessage: '',
      nextSlideMessage: 'Next',
    },
    pagination: {
      el: '.swiper-pagination',
      clickable: true
    },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    }
  });

  const productCardsCarousel = new Swiper('.product-cards-carousel', {
    slidesPerView: 1,
    loop: false,
    a11y: {
      prevSlideMessage: '',
      nextSlideMessage: 'Next',
    },
    pagination: {
      el: '.swiper-pagination',
      clickable: true
    },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    }
  });

  const twoCardsCarousel = new Swiper('.two-cards-carousel', {
    slidesPerView: 2,
    slidesPerGroup: 2,
    loop: false,
    spaceBetween: 24,
    a11y: {
      prevSlideMessage: '',
      nextSlideMessage: 'Next',
    },
    pagination: {
      el: '.swiper-pagination',
      clickable: true
    },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    }
  });

  const documentsCarousel = new Swiper('.documents-carousel', {
    slidesPerView: 4,
    slidesPerGroup: 4,
    loop: false,
    spaceBetween: 24,
    a11y: {
      prevSlideMessage: '',
      nextSlideMessage: 'Next',
    },
    pagination: {
      el: '.swiper-pagination',
      clickable: true
    },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    }
  });


  let partnersSectionCarousel;
  let partnersSectionCarouselOption = {
    slidesPerView: 5,
    slidesPerGroup: 5,
    loop: false,
    spaceBetween: 76,
    a11y: {
      prevSlideMessage: '',
      nextSlideMessage: 'Next',
    },
    breakpoints: {
      0: {
        slidesPerView: 1,
        slidesPerGroup: 1,
        spaceBetween: 45,
      },
      577: {
        slidesPerView: 2,
        slidesPerGroup: 2,
      },
      768: {
        slidesPerView: 3,
        slidesPerGroup: 3,
      },
      1025: {
        slidesPerView: 4,
        slidesPerGroup: 4,
        spaceBetween: 76,
      },
      1099: {
        slidesPerView: 5,
        slidesPerGroup: 5,
      }
    },
  }

  const partnersSwiperContainers = document.querySelectorAll(".partners-wrap");
  let partnersSwiperContainersArray = []

  partnersSwiperContainers.forEach((item, i) => {
    let sliderLength = $(item).find('.swiper-slide').length;
    console.log('length----', sliderLength, i)
    if (!partnersSwiperContainersArray[i]) {
    $(item).parent().parent().removeClass('slider-stopped').addClass('slider-enabled')
    partnersSectionCarousel = new Swiper(item, partnersSectionCarouselOption);
    partnersSwiperContainersArray.push(partnersSectionCarousel)
    }
    if ($(window).width() < 768) {

      if (sliderLength < 2) {
        $(item).parent().parent().removeClass('slider-enabled').addClass('slider-stopped')
        partnersSwiperContainersArray[i].destroy()
      }
    }
    if ($(window).width() > 767 && $(window).width() < 1025) {

      if (sliderLength < 4) {
        $(item).parent().parent().removeClass('slider-enabled').addClass('slider-stopped')
        partnersSwiperContainersArray[i].destroy()
      }
    }
    if ($(window).width() > 1024 && $(window).width() < 1100) {

      if (sliderLength < 5) {
        $(item).parent().parent().removeClass('slider-enabled').addClass('slider-stopped')
        partnersSwiperContainersArray[i].destroy()
      }
    }
    if ($(window).width() > 1099) {

      if (sliderLength < 6) {
        $(item).parent().parent().removeClass('slider-enabled').addClass('slider-stopped')
        partnersSwiperContainersArray[i].destroy()
      }
    }

  })









  


  const partnersCarousel = new Swiper('.partners-carousel', {
    slidesPerView: 4,
    loop: false,
    spaceBetween: 24,
    a11y: {
      prevSlideMessage: '',
      nextSlideMessage: 'Next',
    },
    pagination: {
      el: '.swiper-pagination',
      clickable: true
    },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    }
  });

  const membershipsCarousel = new Swiper('.memberships-carousel', {
    slidesPerView: 3,
    loop: false,
    spaceBetween: 24,
    a11y: {
      prevSlideMessage: '',
      nextSlideMessage: 'Next',
    },
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
      renderBullet: function (index, className) {
        return '<span class="' + className + '">' + (index + 1) + "</span>";
      },
    },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    }
  });

  const programsCarousel = new Swiper('.programs-carousel', {
    slidesPerView: 1,
    loop: false,
    a11y: {
      prevSlideMessage: '',
      nextSlideMessage: 'Next',
    },
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
      renderBullet: function (index, className) {
        return '<span class="' + className + '">' + (index + 1) + "</span>";
      },
    },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    }
  });



  const testimonialsCarousel = new Swiper('.testimonials-carousel-horizontal', {
    slidesPerView: 1,
    loop: false,
    a11y: {
      prevSlideMessage: '',
      nextSlideMessage: 'Next',
    },
    pagination: {
      el: '.swiper-pagination',
      clickable: true
    },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    }
  });

  const coursesCarousel = new Swiper('.courses-carousel', {
    slidesPerView: 1,
    loop: false,
    a11y: {
      prevSlideMessage: '',
      nextSlideMessage: 'Next',
    },
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
      renderBullet: function (index, className) {
        return '<span class="' + className + '">' + (index + 1) + "</span>";
      },
    },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    }
  });


  const newsCarousel = new Swiper('.news-carousel', {
    slidesPerView: 4,
    loop: false,
    spaceBetween: 24,
    a11y: {
      prevSlideMessage: '',
      nextSlideMessage: 'Next',
    },
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
      renderBullet: function (index, className) {
        return '<span class="' + className + '">' + (index + 1) + "</span>";
      },
    },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    }
  });


  // MENU LOGIC STARTS 
  let menuDataTop, menuDataBottom
  function menuSetup() {
    // menuDataTop = $('header .nav-container .header-top').clone();
    // menuDataBottom = $('header .nav-container .header-bottom').clone();
    // console.log(menuDataTop, menuDataBottom)
    if ($(window).width() > 767) {
      // console.log('DESKTOP MENU TRIGGERED')
      if ($('header .burger-wrap').length > 0) {
        $('header .burger-wrap').remove();
        $('header .header-bottom nav ul li > a, .login-btn').off();
        $('header').removeClass('open-menu');
        $('header .nav-container').css('left', '');
      }

      $('nav li > a').click(function(e){
        $this = $(this);
        if (!$this.parents().is('.sub-menu')) {
          if(!$this.hasClass('active')) {
            $('header nav .sub-menu').slideUp();
            $('nav li > a').removeClass('active')
            $('header .login-wrap .sub-menu').slideUp();
            $('header .login-wrap .login-btn').removeClass('active')
          }
          if($this.next('.sub-menu').length > 0) {
            // console.log('reached here---------');
            e.preventDefault();
            $this.addClass('active')
            $this.next().slideDown();
            $('header .login-wrap .sub-menu').slideUp();
            $('header .login-wrap .login-btn').removeClass('active')
            $('.site-list').slideUp();
          }
        }
      })

      // $('.login-btn').click(function(e){
      //   e.preventDefault()
      //   if($(this).hasClass('active')) {
      //     $('header nav .sub-menu').slideUp();
      //     $('nav li > a').removeClass('active');
      //     $('header .site-list').slideUp();
      //     $(this).next().slideUp();
      //     $(this).removeClass('active');
      //   }
      //   else {
      //     $(this).addClass('active')
      //     $(this).next().slideDown();
      //   }
        
      // })
    }
    else {
      console.log('MOBILE MENU TRIGGERED')
      $('header .header-bottom nav ul li > a, .login-btn').off()
      if ($('header .burger-wrap').length < 1) {
        $('header .logo').after('<div class="burger-wrap flex-center-center"><span class="burger-menu"></span></div>')

        $('header .burger-menu').click(function(e){
          if($(this).hasClass('open')) {
            $(this).removeClass('open')
            $(this).parents('header').find('.nav-container').animate({
              left: '100%'
            })
            $(this).parents('header').removeClass('open-menu')
            $('html, body').removeClass('restricted')
            $('header .header-bottom nav ul li > a').removeClass('open')
          }
          else {
            $(this).addClass('open');
            $(this).parents('header').find('.nav-container').animate({
              left: 0
            })
            $(this).parents('header').addClass('open-menu')
            $('html, body').addClass('restricted')
          }
        })

      }

      $('header .sub-menu').prev().addClass('menu-toggle');



      // $('header .header-bottom nav ul li').each(function(e){
      //   if ($(this).find('a').next('.sub-menu').length > 0) {
      //     $(this).find('.sub-menu').addClass('menu-toggle');
      //   }
      // })

      $('header .header-bottom nav ul li > a').click(function(e){
        $this = $(this);
        if (!$this.parents().is('.sub-menu')) {
          if(!$this.hasClass('open')) {
            $('header nav .sub-menu').slideUp();
            $('nav li > a').removeClass('open')
            $('header .login-wrap .sub-menu').slideUp();
            $('header .login-wrap .login-btn').removeClass('active')
          }
          if($this.next('.sub-menu').length > 0) {
            // console.log('reached here---------');
            e.preventDefault();
            $this.toggleClass('open');
            $this.next().slideToggle();
            $('header .login-wrap .sub-menu').slideUp();
            $('header .login-wrap .login-btn').removeClass('active')
          }
        }
      })

      // $('.login-btn').click(function(e){
      //   e.preventDefault();
      //   if($(this).hasClass('open')) {
      //     $('header nav .sub-menu').slideUp();
      //     $('nav li > a').removeClass('open');
      //     $(this).next().slideUp();
      //     $(this).removeClass('open');
      //   }
      //   else {
      //     $(this).addClass('open')
      //     $(this).next().slideDown();
      //   }
      // })
  

    }
  }

  menuSetup();

  $(window).on('resize', function () {
    clearTimeout(window.menuSetup);
    window.menuSetup = setTimeout(function () {
      menuSetup();
    }, 300);
  });
  
  $('.dialog-cta-block .btn').click(function(e){
    e.preventDefault();
    let data = $(this).data('id');
    console.log('data', data)
    $('[class="dialog"][data-id='+data+']').fadeIn();
    
  })

  $('.dialog .close-btn').click(function(e){
    e.preventDefault();
    $(this).parents('.dialog').fadeOut();
  })


  $('.site-toggle').click(function(e){
    e.preventDefault();
    $(this).toggleClass('active');
    $(this).next().slideToggle();
  })

  // MENU LOGIC ENDS

  $('body').click(function(e){
    var t = e.target
    if (!$(t).parents().is('.sub-menu') && !$(t).is('nav li > a')) {
      $('header nav .sub-menu').slideUp();
      $('nav li > a').removeClass('active');
    }

    if (!$(t).parents().is('.login-wrap')) {
      $('.login-wrap .sub-menu').slideUp();
      $('.login-wrap .login-btn').removeClass('active');
    }

    if (!$(t).parents().is('.site-list') && !$(t).is('.site-toggle')) {
      $('.site-list').slideUp();
      $('.site-toggle').removeClass('active');
    }
  })

  // PEOPLE CARD FUNCTIONALITY


  let peopleSliders = []
  let peopleData = []
  let mainSlider

  let expandedSlideIndex = null; // Track which slide is expanded
  const swiperContainers = document.querySelectorAll(".main-slider");


  let peopleSlideOptions = {
    slidesPerView: 4, // Only one slide is shown when expanded
    spaceBetween: 24,
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
    breakpoints: {
      0: {
        slidesPerView: 1,
      },
      390: {
        slidesPerView: 2,
      },
      768: {
        slidesPerView: 3,
      },
      1025: {
        slidesPerView: 4,
      }
    },
  }

  // function peopleCarouselTrigger() {

  //   peopleSliders = []
  //   swiperContainers.forEach((item, i) => {
  //     let sliderLength = $(item).find('.swiper-slide').length;
  //     // console.log('length----', sliderLength)
  //     if (!peopleSliders[i]) {
  //       $(item).removeClass('slider-stopped').addClass('slider-enabled')
  //       mainSlider = new Swiper(item, peopleSlideOptions);
  //       peopleSliders.push(mainSlider)
  //     }  
      
  //     if ($(window).width() < 768) {
  //       if (sliderLength < 2) {
  //         $(item).removeClass('slider-enabled').addClass('slider-stopped')
  //         peopleSliders[i].destroy()
  //       }
  //     }
  //     if ($(window).width() > 767 && $(window).width() < 1025) {
  //       if (sliderLength < 4) {
  //         $(item).removeClass('slider-enabled').addClass('slider-stopped')
  //         peopleSliders[i].destroy()
  //       }
  //     }
  //     if ($(window).width() > 1024 && $(window).width() < 1200) {
  //       if (sliderLength < 5) {
  //         $(item).removeClass('slider-enabled').addClass('slider-stopped')
  //         peopleSliders[i].destroy()
  //       }
  //     }
  //     if ($(window).width() > 1199) {
  //       if (sliderLength < 6) {
  //         $(item).removeClass('slider-enabled').addClass('slider-stopped')
  //         peopleSliders[i].destroy()
  //       }
  //     }
  //   })
  // }

  // peopleCarouselTrigger();


  // $(window).on('resize', function () {
  //   clearTimeout(window.peopleSliderResizeFinished);
  //   window.peopleSliderResizeFinished = setTimeout(function () {
  //       // console.log('carousel Resize complete.');
  //       peopleCarouselTrigger();
  //   }, 350);
  // });

  swiperContainers.forEach((item, i) => {
    // console.log('swiper-----', item, sliderLength)
    let sliderLength = $(item).find('.swiper-slide').length;

    // console.log('swiper-----', item, sliderLength)
    if(sliderLength > 4) {

      $(item).parents('.people-block').removeClass('slider-stopped').addClass('slider-enabled')

      mainSlider = new Swiper(item, peopleSlideOptions);
      peopleSliders.push(mainSlider)
    }
    else {
      $(item).parents('.people-block').removeClass('slider-enabled').addClass('slider-stopped')
    }
    
  })

  // console.log(peopleSliders);
  function showBio() {

    $('.people-item').each(function(){
      let $this0 = $(this);
      let btnObj = $this0.find('.btn').get(0);
      let events = $._data(btnObj, 'events');
      console.log('events', $(this).parents('.people-block').attr('id'), events && events.click.length)
      if (events === undefined || (events != undefined && events.click != undefined && events.click.length < 0)) {
        // console.log('events', events)
        $this0.find('.btn').click(function(e){
          e.preventDefault();
          let $this = $(this);
          let remainingSlides, remainingSwiperSlides
          $(this).parents('.swiper-slide').addClass('expanded')
          const slideLength = $this.parents('.swiper-wrapper').find('.swiper-slide').length;
          const $clickedSlide = e.target.closest('.swiper-slide');
          const sectionIndex = Array.from(document.querySelectorAll('.people-block')).indexOf(e.target.closest('.people-block'));
          const swiperContainer = e.target.closest('.slider-enabled');
          const swiperIndex = swiperContainer && Array.from(document.querySelectorAll('.slider-enabled')).indexOf(swiperContainer);
          const swiper = peopleSliders[swiperIndex];
          
          // const $sliderIndex = $this.parents('.people-block').index();
          // console.log('parent index------', slideLength, $clickedSlide, swiperContainer, swiperIndex, peopleSliders[swiperIndex])
          // Expand the clicked slide
          expandedSlideIndex = swiper ? swiper.slides.indexOf($clickedSlide) + 1 : $(this).parents('.swiper-slide').index() + 1; // Save the index of the clicked slide
          const clickedSlideContent = $clickedSlide.cloneNode(true); // Get the content of the clicked slide
      
          // console.log('CLONED SLIDE------', $this.parents('.people-sliders-wrap').offset())
          
          
          // $this.parents('.people-sliders-wrap').find('.bio-card-expanded').css({
          //   height: '',
          //   'margin-bottom': 0
          // });

          let parentSlide = $this.parents('.people-item')
          let parentSection = $this.parents('.people-block')
          let slidersWrap = $this.parents('.people-sliders-wrap')
          let bioCard = slidersWrap.find('.bio-card-expanded')
          let expandedSlide = $this.parents('.expanded')

          let thisWidth = parentSlide.width();
          let thisHeight = parentSlide.height();
          let thisOffset = parentSlide.offset();
          let leftOffset = parentSection.offset().left
          // console.log('leftOffset', leftOffset)
          let leftOffsetDifference =  leftOffset - thisOffset.left
          // console.log('thisOffset', thisOffset, leftOffsetDifference);
          let bioOffset = bioCard.offset().top - 40;
          // console.log();
          let bioClone = $this.parents('.item-wrap').clone().removeClass('flex-column-start').addClass('flex-start item-wrap-big');
          // console.log(bioClone)

          remainingSwiperSlides = $(this).parents('.swiper-wrapper').find('.swiper-slide').not($clickedSlide).map(function () {
            return `<div class="people-item swiper-slide flex-column">${$(this).html()}</div>`;
          }).get();

          remainingSlides = $(this).parents('.swiper-wrapper').find('.swiper-slide').not($clickedSlide).map(function () {
            return $(this)
          }).get();


          if(slidersWrap.find('.bio-card-expanded .item-wrap').length > 0) {
            retractBio(sectionIndex);
          }

          // console.log('CLONED SLIDE------', $this.parents('.people-item'))

          slidersWrap.find('.bio-card-expanded .item-wrap').remove();


          setTimeout(() => {

          
          bioCard.prepend(bioClone);
          // $this.parents('.people-sliders-wrap').find('.bio-card-expanded .item-wrap').removeClass('flex-column-start').addClass('flex-start item-wrap-big');
          // $this.parents('.people-sliders-wrap').find('.bio-card-expanded').css('margin-bottom', '84px')
          slidersWrap.find('.bio-card-expanded .btn').text('Hide Bio');
          let objHeight = slidersWrap.find('.bio-card-expanded .item-wrap').outerHeight();
          console.log('objHeight', objHeight);
          slidersWrap.find('.bio-card-expanded .item-wrap').css({
            width: thisWidth,
            height: thisHeight,
            "transform": "translate("+leftOffsetDifference+"," + (objHeight + 84)+"px)"
          })
          bioCard.height(0)
          slidersWrap.find('.bio-card-expanded .item-wrap').animate({
            height: objHeight
          })
          slidersWrap.find('.bio-card-expanded .item-wrap').addClass('transform');
          slidersWrap.find('.bio-card-expanded .item-wrap').animate({
              width: '100%'
            })
            slidersWrap.find('.bio-card-expanded .item-wrap').css({
              "transform": "translate(0, 0)"
            })
            bioCard.animate({
              height: objHeight,
              'margin-bottom': '84px'
            })
      
            $(window).scrollTop(bioOffset)
            // $this.parents('.people-sliders-wrap').find('.bio-card-expanded').css('margin-bottom', '84px')
            

            

            if (swiper) {
              swiper.on('update', function(){
                setTimeout(() => {
                  showBio();
                }, 500);
              });
            }
        
            // Keep only the clicked slide in the main slider
            if (slideLength < 6) {
              console.log('Poping out from CARDS-----')
              // mainSlider.wrapperEl.innerHTML = `<div class="people-item swiper-slide flex-column expanded-slide">${clickedSlideContent}</div>`;
              // mainSlider.update();
              expandedSlide.find('.item-wrap').animate({
                width: 0,
                height: 0
              }).promise().done(function(){
                console.log(expandedSlideIndex)
                bioCard.css({
                  height: ''
                })
                hideBio(sectionIndex);
                // showBio();
                expandedSlide.remove();
              })
            }
            else {
              console.log('Poping out from Slider-----', slideLength)
              expandedSlide.find('.item-wrap').animate({
                width: 0,
                height: 0
              }).promise().done(function(){
                console.log(expandedSlideIndex)
                bioCard.css({
                  height: ''
                })
                hideBio(sectionIndex)
                // showBio();
                swiper.wrapperEl.innerHTML = remainingSwiperSlides;
                // swiper.removeSlide(expandedSlideIndex);
                // swiper.attachEvents()
                swiper.update()
                
              })
              // relatedTagsEvents();
              
            }

            let peopleObj = {
              sectionIndex,
              expandedSlideIndex,
              clickedSlideContent,
              slideLength,
              swiperIndex,
              remainingSlides,
              thisWidth,
              thisHeight,
              objHeight,
              leftOffsetDifference
            }

            let filteredObj = peopleData.filter(item => item.sectionIndex === sectionIndex);
            
            // console.log('peopleData-----', peopleData, filteredObj.length)

            // if (filteredObj.length > 0) {
            //   newData = peopleData.filter(item => item.sectionIndex !== sectionIndex);
            //   console.log('newData-----', newData);
            //   peopleData = newData;
            // }
            

            peopleData.push(peopleObj);
            
          }, 200);
        })
      }
    })
  }
  
  showBio()

  function retractBio(sectionIndex) {

    console.log('Retraction Triggered')

    let filteredObj = peopleData.filter(item => item.sectionIndex === sectionIndex);

    const swiper = peopleSliders[filteredObj[0].swiperIndex];

    let allSlides = filteredObj[0].remainingSlides;

    let remainingSwiperSlides = $('.people-block').eq(filteredObj[0].sectionIndex).find('.people-slider .swiper-wrapper .swiper-slide').map(function () {
      return `<div class="people-item swiper-slide flex-column">${$(this).html()}</div>`;
    }).get();

    // let cardData = `<div class="people-item swiper-slide flex-column">${filteredObj[0].clickedSlideContent}</div>`
    let slideData = `<div class="people-item swiper-slide flex-column swiper-slide-active">${filteredObj[0].clickedSlideContent.innerHTML}</div>`;

    if (filteredObj[0].slideLength < 6) {
      console.log('Slides before ADDING-----', allSlides);
      allSlides.splice(filteredObj[0].expandedSlideIndex - 1, 0, filteredObj[0].clickedSlideContent);
      console.log('RETRACTING CARD-----', allSlides);
      $('.people-block').eq(filteredObj[0].sectionIndex).find('.people-sliders-wrap .people-slider .swiper-wrapper').empty().append(allSlides);
      showBio();
    }
    else {
      // console.log('Trying to ReAdd SLIDE-----', filteredObj[0].clickedSlideContent);
      remainingSwiperSlides.splice(filteredObj[0].expandedSlideIndex - 1, 0, slideData);
      console.log('RETRACTING SLIDE-----', remainingSwiperSlides);
      // swiper.addSlide(filteredObj[0].expandedSlideIndex, filteredObj[0].clickedSlideContent);
      swiper.wrapperEl.innerHTML = remainingSwiperSlides;
      swiper.update();
    }

    if (filteredObj.length > 0) {
      newData = peopleData.filter(item => item.sectionIndex !== sectionIndex);
      console.log('newData-----', newData);
      peopleData = newData;
    }

    // showBio();
  }

  function hideBio(secInd) {

  
    console.log('Hiding Triggered')

    $('.bio-card-expanded .item-wrap-big .btn').click(function(e){
      const sectionIndex = Array.from(document.querySelectorAll('.people-block')).indexOf(e.target.closest('.people-block'));
      console.log('sectionIndex', sectionIndex)
      let filteredObj = peopleData.filter(item => item.sectionIndex === sectionIndex);
      console.log('filteredObj', filteredObj)
      const swiper = peopleSliders[filteredObj[0].swiperIndex];
      console.log('swiper', swiper)


      if (filteredObj.length > 0) {
        newData = peopleData.filter(item => item.sectionIndex !== sectionIndex);
        console.log('newData-----', newData);
        peopleData = newData;
      }

      e.preventDefault();
      let $this = $(this);
      console.log('hiding------');
      $this.parents('.item-wrap').animate({
        width: '100%',
        height: filteredObj[0].objHeight
      })
      setTimeout(() => {
        $this.parents('.item-wrap').css({
          "transform": "translate("+filteredObj[0].leftOffsetDifference+"," + (filteredObj[0].objHeight + 84)+"px)"
        })

        let allSlides = []

        $this.parents('.people-sliders-wrap').find('.people-slider .swiper-wrapper .swiper-slide').each(function(){
          allSlides.push($(this));
        })

        let remainingSwiperSlides = $this.parents('.people-sliders-wrap').find('.people-slider .swiper-wrapper .swiper-slide').map(function () {
          return `<div class="people-item swiper-slide flex-column">${$(this).html()}</div>`;
        }).get();
        
        let slideData = `<div class="people-item swiper-slide flex-column swiper-slide-active">${filteredObj[0].clickedSlideContent.innerHTML}</div>`;

        if (filteredObj[0].slideLength < 6) {
          // console.log('Slides before ADDING-----', allSlides);
          allSlides.splice(filteredObj[0].expandedSlideIndex - 1, 0, filteredObj[0].clickedSlideContent);
          // console.log('Trying to ReAdd CARD-----', allSlides);
          $this.parents('.people-sliders-wrap').find('.people-slider .swiper-wrapper').empty().append(allSlides);
        }
        else {
          // console.log('Trying to ReAdd SLIDE-----', filteredObj[0].clickedSlideContent);
          remainingSwiperSlides.splice(filteredObj[0].expandedSlideIndex - 1, 0, slideData);
          console.log('Trying to ReAdd SLIDE-----', remainingSwiperSlides);
          // swiper.addSlide(filteredObj[0].expandedSlideIndex, filteredObj[0].clickedSlideContent);
          swiper.wrapperEl.innerHTML = remainingSwiperSlides;
          swiper.update();
        }

        $this.parents('.bio-card-expanded').animate({
          height: 0,
          'margin-bottom': 0
        }).promise().done(function(){
          console.log('revising height-----')
          $this.parents('.bio-card-expanded').css('height', '')
          $this.parents('.bio-card-expanded .item-wrap-big').remove();
        })

        showBio();

      }, 200);
    })

    // showBio();
  }

  


  function carouselAlignments() {
    $('.swiper').each(function(e){
      $this = $(this)


      if ($this.hasClass('community-carousel')) {
        // $this.find('.swiper-nav').width(navSpace);
        let maxHeight = 0;
        let lessOffset = $this.offset().top + $this.height();
        $this.find('.swiper-slide').each(function() {
          const height = $(this).find('.floating-content .content-wrap').height();
          const offsetTopDifference = $(this).find('.floating-content .content-wrap').offset().top - $(this).offset().top
          // console.log('offsetTopDifference', offsetTopDifference);
          if (height > maxHeight) {
              maxHeight = height;
          }

          if (offsetTopDifference < lessOffset) {
            lessOffset = offsetTopDifference;
          }
        });


        let floaterOffset = $this.find('.floating-content').offset()
        let contentOffset = lessOffset + maxHeight
        // console.log('contentOffset', floaterOffset, contentOffset, lessOffset)

        $this.find('.swiper-nav').css({
          top: contentOffset + 18,
          left: floaterOffset.left + 40,
          right: 'unset'
        })

        // $this.find('.swiper-pagination').css({
        //   top: contentOffset + 26,
        //   left: floaterOffset.left + 40,
        //   right: 'unset'
        // })
      }

    })
  }

  carouselAlignments();

  $(window).resize(carouselAlignments)

  // CAROUSEL LOGIC ENDS

  // ACCORDION FUNCTIONALITY STARTS
  $('.acc-title').click(function(e){
    if ($(this).hasClass('open')) {
      $(this).removeClass('open')
      $(this).next().slideUp();
    }
    else {
      $(this).addClass('open')
      $(this).next().slideDown(function(){
        $(this).css('display', 'flex');
      })
    }
  })
  
  // ACCORDION FUNCTIONALITY ENDS

  // $('.btn').click(function(e){
  //   e.preventDefault();
  // })


  // $('.product-card-big, .product-card-small').click(function(e){
  //   $(this).parents('section').find('.product-dialog').addClass('open');
  // })
  const capitalizeFirstLetter = str => str.charAt(0).toUpperCase() + str.slice(1);



  // =============================================================================================

  // function bindProductCardClickEvents() {
  //   document
  //     .querySelectorAll(".product-card-big, .product-card-small")
  //     .forEach(function (card) {
  //       card.addEventListener("click", function () {
  //         card.closest(".container").classList.add("dialog-open");
  //         document.querySelector(".product-dialog").classList.add("open");

  //         const productTitle = card.querySelector(".heading20").innerText;
  //         const productDescription =
  //           card.querySelector(".product-description").value.trim() ?? "";
  //         const productBrand =
  //           card.querySelector(".product-brand")?.value ?? "";
  //         const productSize = card.querySelector(".product-size")?.value ?? "";
  //         const productMaterial =
  //           card.querySelector(".product-material")?.value ?? "";
  //         const productColor =
  //           card.querySelector(".product-color")?.value ?? "";
  //         const productVES = card.querySelector(".product-ves")?.value ?? "";
  //         const productVASSS =
  //           card.querySelector(".product-vasss")?.value ?? "";
  //         const cleanText = productDescription
  //           .replace(/<p>/g, "")
  //           .replace(/<\/p>/g, "");
  //         const productImageSrc = card.querySelector("img").getAttribute("src");
  //         const productId = card.querySelector(".product-id")?.value ?? "";
  //         const cta_link = card.querySelector(".link-url")?.value ?? "";
  //         const cta_link_title = card.querySelector(".link-title")?.value ?? "";

  //         let productImages;
  //         if (card.classList.contains("product-card-big")) {
  //           productImages = JSON.parse(
  //             card.querySelector(".product-images-big").value
  //           );
  //         } else {
  //           productImages = JSON.parse(
  //             card.querySelector(".product-images-small").value
  //           );
  //         }

  //         document.getElementById("product-name").innerText = productTitle;
  //         document.getElementById("product-description").innerText = cleanText;
  //         document.getElementById("product-showcase-big").src =
  //           productImages[0];
  //         document.getElementById(
  //           "product-code"
  //         ).innerText = `Product ID: ${productId}`;
  //         document.getElementById("product-size").innerText =
  //           "Size : " + productSize;
  //         document.getElementById("product-brand").innerText =
  //           "Brand : " + productBrand;
  //         document.getElementById("product-material").innerText =
  //           "Material : " + productMaterial;
  //         document.getElementById("product-color").innerText =
  //           "Color : " + productColor;
  //         document.getElementById("product-ves").innerText =
  //           "Is this available with VES? : " +
  //           capitalizeFirstLetter(productVES);
  //         document.getElementById("product-vasss").innerText =
  //           "Is this available with VASSS? : " +
  //           capitalizeFirstLetter(productVASSS);

  //         if (cta_link) {
  //           document.getElementById("cta-link").href = cta_link;
  //           document.getElementById("cta-link").classList.add("btn");
  //           document.getElementById("cta-link").classList.add("btn-primary");
  //           document.getElementById("cta-link").innerText = cta_link_title;
  //         }

  //         const thumbsContainer = document.querySelector(".showcase-thumbs");
  //         thumbsContainer.innerHTML = "";
  //         productImages.slice(1).forEach(function (thumb) {
  //           const thumbElement = document.createElement("div");
  //           thumbElement.classList.add("showcase-image-small");
  //           thumbElement.innerHTML = `<img src="${thumb}" alt=""><div class="product-hover"></div>`;
  //           thumbsContainer.appendChild(thumbElement);
  //         });
  //       });
  //     });
  // }

  // =============================================================================================


  function bindProductCardClickEvents() {
    // Use event delegation to handle clicks dynamically
    $(document).on("click", ".product-card-big, .product-card-small", function () {
        $(this).closest(".container").addClass("dialog-open");
        $(".product-dialog").addClass("open");

        const card = $(this);
        const productTitle = card.find(".heading20").text();
        const productDescription =
            card.find(".product-description").val()?.trim() ?? "";
        const productBrand = card.find(".product-brand").val() ?? "";
        const productSize = card.find(".product-size").val() ?? "";
        const productMaterial = card.find(".product-material").val() ?? "";
        const productColor = card.find(".product-color").val() ?? "";
        const productVES = card.find(".product-ves").val() ?? "";
        const productVASSS = card.find(".product-vasss").val() ?? "";
        const cleanText = productDescription
            .replace(/<p>/g, "")
            .replace(/<\/p>/g, "");
        const productImageSrc = card.find("img").attr("src");
        const productId = card.find(".product-id").val() ?? "";
        const cta_link = card.find(".link-url").val() ?? "";
        const cta_link_title = card.find(".link-title").val() ?? "";

        let productImages;
        if (card.hasClass("product-card-big")) {
            productImages = JSON.parse(card.find(".product-images-big").val());
        } else {
            productImages = JSON.parse(card.find(".product-images-small").val());
        }

        $("#product-name").text(productTitle);
        $("#product-description").text(cleanText);
        $("#product-showcase-big").attr("src", productImages[0]);
        $("#product-code").text(`Product ID: ${productId}`);
        $("#product-size").text("Size : " + productSize);
        $("#product-brand").text("Brand : " + productBrand);
        $("#product-material").text("Material : " + productMaterial);
        $("#product-color").text("Color : " + productColor);
        $("#product-ves").text(
            "Is this available with VES? : " + capitalizeFirstLetter(productVES)
        );
        $("#product-vasss").text(
            "Is this available with VASSS? : " + capitalizeFirstLetter(productVASSS)
        );

        if (cta_link) {
            $("#cta-link")
                .attr("href", cta_link)
                .addClass("btn btn-primary")
                .text(cta_link_title);
        }

        const thumbsContainer = $(".showcase-thumbs");
        thumbsContainer.empty();
        productImages.slice(1).forEach(function (thumb) {
            thumbsContainer.append(
                `<div class="showcase-image-small"><img src="${thumb}" alt=""><div class="product-hover"></div></div>`
            );
        });
    });

    bindModalClose();

    // Use event delegation for dynamically added elements
    $(document).on("click", ".showcase-image-small", function () {
        const clickedImg = $(this).find("img");
        const bigImg = $("#product-showcase-big");

        // Swap images
        const tempSrc = bigImg.attr("src");
        bigImg.attr("src", clickedImg.attr("src"));
        clickedImg.attr("src", tempSrc);
    });
}


  // =============================================================================================


  // function bindModalClose() {
  //   document
  //     .querySelector(".product-dialog .close")
  //     .addEventListener("click", function (e) {
  //       e.preventDefault();
  //       document.querySelector(".product-dialog").classList.remove("open");
  //       document.querySelector(".container").classList.remove("dialog-open");
  //     });
  // }


function bindModalClose() {
  const closeButton = document.querySelector(".product-dialog .close");
  if (closeButton) {
    closeButton.addEventListener("click", function (e) {
      e.preventDefault();
      document.querySelector(".product-dialog").classList.remove("open");
      document.querySelector(".container").classList.remove("dialog-open");
    });
  }
}


  bindProductCardClickEvents();

  // $(document).ajaxComplete(function() {
  //   bindProductCardClickEvents();
  // });
  
  // $(document).ajaxComplete(function() {
  //     bindModalClose();
  // });

  $(document).ajaxComplete(function() {
    if ($('.product-dialog .close').length) {
        bindModalClose();
    }
});



  function checkMenuSpace(){
    let menuHeight = $('.mega-menu').outerHeight();
    let featuredLinks = $('.mega-menu .nav-items .featured-links').outerHeight();
    let firstMenuHeight = $('.mega-menu .nav-items .t1 ul').outerHeight();
    let difference = (menuHeight - featuredLinks) - 31
    if(firstMenuHeight > difference) {
      $('.mega-menu .nav-items .featured-links').hide()
    }
    else {
      $('.mega-menu .nav-items .featured-links').css('display', 'flex');
    }
    // console.log(menuHeight, featuredLinks, firstMenuHeight, difference)
  }

  checkMenuSpace()

  // MENU LOGIC ENDS



  function customSelect() {
    $('.custom-select, .webform-submission-form select').each(function(e) {
      $(this).select2({
        width: '100%',
        minimumResultsForSearch: -1
      });
    })
  }

  customSelect()


  $(document).ajaxComplete(function(){
    customSelect()
  })

  // $('.custom-select').on("select2:open", function (e) {
  //   if(e.currentTarget.attributes.multiple) {
  //     $('body').addClass('multiple-select')
  //     console.log(e)
  //   }
  // });

  // $('.custom-select').on("select2:close", function (e) {
  //   $('body').removeClass('multiple-select')
  // });


  let quickLinksNumber = $('.quick-links-block .type-group .type-item').length
  if (quickLinksNumber > 5) {
    $('.quick-links-block .type-group').addClass('flex-wrap align-5')
  }
  else {
    $('.quick-links-block .type-group').removeClass('flex-wrap align-5')
  }


  function mobileEvents() {
    if($(window).width() < 768) { 
      $('.filter-toggle, .location-item .btn').off()
      $('.filter-toggle').click(function(e){
        e.preventDefault();
      })
      $('.location-search-group #location-search, .location-search-group input[type=text]').focus(function(){
        $('.locations-list').slideDown();
        $(this).parents('.locations-wrap').addClass('events-enabled')

        $('.location-item .btn').click(function(e){
          e.preventDefault();
          $(this).parents('.finder-group').find('.location-detail-wrap').animate({
            left: 0
          });
        })

        $('.events-enabled .filter-toggle').click(function(e){
          e.preventDefault();
          $(this).parents('.finder-group').find('.filters-wrap').animate({
            left: 0
          });
        })

      })
    }
    else {
      $('.filter-toggle, .location-item .btn').off()
      $('.locations-list').css('display', '');
      $(this).parents('.locations-wrap').removeClass('events-enabled')
      $('.location-item .btn').click(function(e){
        e.preventDefault();
        $(this).parents('.finder-group').find('.location-detail-wrap').animate({
          left: 0
        });
      })

      $('.filter-toggle').click(function(e){
        e.preventDefault();
        $(this).parents('.finder-group').find('.filters-wrap').animate({
          left: 0
        });
      })

    }
  }

  mobileEvents();

  $(window).on('resize', function () {
    clearTimeout(window.generalResizeFinished);
    window.generalResizeFinished = setTimeout(function () {
        // console.log('carousel Resize complete.');
        mobileEvents();
    }, 350);
  });


  $('.back-link').click(function(e){
    e.preventDefault();
    $(this).parent().parent().animate({
      left: '100%'
    });
  })

  
  $(window).scroll(function(){
    if ($(window).width() < 768) {
      let itemOffsetTop = []
      let viewHeight = $(window).height()
      let windowScrollTop = $(window).scrollTop()
      let getWindowCenter = windowScrollTop + (viewHeight / 2)
      $('.about-location-item').each(function(){
        if (getWindowCenter < $(this).offset().top) {
          if($(this).hasClass('animate')) {
            $(this).removeClass('animate');
          }
        }
        if (getWindowCenter > $(this).offset().top && getWindowCenter < ($(this).offset().top + $(this).outerHeight())) {
          if(!$(this).hasClass('animate')) {
            $(this).addClass('animate');
          }
        }
        else {
          $(this).removeClass('animate');
        }
      })

      $('.list-card-item').each(function(){
        if (getWindowCenter < $(this).offset().top) {
          if($(this).hasClass('animate')) {
            $(this).removeClass('animate');
          }
        }
        if (getWindowCenter > $(this).offset().top && getWindowCenter < ($(this).offset().top + $(this).outerHeight())) {
          if(!$(this).hasClass('animate')) {
            $(this).addClass('animate');
          }
        }
        else {
          $(this).removeClass('animate');
        }
      })
      
    }
  })

});