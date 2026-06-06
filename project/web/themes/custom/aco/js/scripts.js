var $ = jQuery.noConflict();
$(document).ready(function () {
  //  console.log("ready!");



   $('#dateRangePicker').daterangepicker({
    autoApply: false,                      // Let user click "Apply" to confirm
    singleDatePicker: false,               // Date range selection
    showDropdowns: true,                   // Month and year dropdowns
    autoUpdateInput: false,                // Disable automatic input update
    opens: 'center',                       // Center popup
    locale: {
      format: 'DD/MM/YYYY',                // Set date format
      separator: ' - ',
      applyLabel: "Apply",
      cancelLabel: "Cancel",
      fromLabel: "From",
      toLabel: "To",
      customRangeLabel: "Custom",
      weekLabel: "W",
      daysOfWeek: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      monthNames: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
      firstDay: 1
    },
  }, function(start, end) {
    // Update header fields with selected dates
    $('#fromDate').text(start.format('DD/MM/YYYY'));
    $('#toDate').text(end.format('DD/MM/YYYY'));
  });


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
      slideRole: 'link'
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
    },
    breakpoints: {
      0: {
        slidesPerView: 2,
        spaceBetween: 20,
      },
      768: {
        slidesPerView: 3,
      }
    },
  });

  const aboutCarousel = new Swiper('.about-carousel', {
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
    },
    breakpoints: {
      0: {
        slidesPerView: 1,
      },
      577: {
        slidesPerView: 2,
        spaceBetween: 20,
      },
      768: {
        slidesPerView: 3,
      }
    },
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






// Initialize the content swiper (left side) with fade effect
  const testimonialContentCarousel = new Swiper('.testimonialContentCarousel', {
    effect: 'fade', // Use fade effect for content
    fadeEffect: {
      crossFade: true, // Smooth transition between slides
    },
    allowTouchMove: false, // Prevent manual swipe on the content swiper
    slidesPerView: 1,
    loop: false,
    spaceBetween: 10,
    autoplay: {
      delay: 4000,
      pauseOnMouseEnter: false,
    },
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
    },
    on: {
      slideChange: function () {
        // Sync content swiper with image swiper
        testimonialsCarousel.slideTo(this.activeIndex);
      },
    },
  });

  const testimonialsCarousel = new Swiper('.testimonials-carousel', {
    slidesPerView: 1,
    rewind: true,
    spaceBetween: 10,
    autoplay: {
      delay: 4000,
      pauseOnMouseEnter: false,
    },
    on: {
      slideChange: function () {
        // Sync content swiper with image swiper
        testimonialContentCarousel.slideTo(this.activeIndex);
      },
    },
    controller: {
      control: testimonialContentCarousel, // Bind image swiper to content swiper
    },
  });

// Initialize the image swiper (right side) with vertical sliding
// const imageSwiper = new Swiper('.image-swiper', {
//   direction: 'vertical', // Enable vertical sliding
//   loop: true,
//   speed: 800,            // Loop the slides
//   pagination: {
//     el: '.swiper-pagination',
//     clickable: true,
//   },
//   navigation: {
//     nextEl: '.swiper-button-next',
//     prevEl: '.swiper-button-prev',
//   },
//   on: {
//     slideChange: function () {
//       // Sync content swiper with image swiper
//       contentSwiper.slideTo(this.activeIndex);
//     },
//   },
//   controller: {
//     control: contentSwiper, // Bind image swiper to content swiper
//   },
// });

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
    },
    breakpoints: {
      0: {
        slidesPerView: 1,
        spaceBetween: 20,
      },
      381: {
        slidesPerView: 2,
      },
      768: {
        slidesPerView: 3,
      },
      1025: {
        slidesPerView: 4,
        spaceBetween: 24,
      }
    },
  });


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
      clickable: true,
      renderBullet: function (index, className) {
        return '<span class="' + className + '">' + (index + 1) + "</span>";
      },
    },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
    breakpoints: {
      0: {
        slidesPerView: 2,
        spaceBetween: 22,
      },
      381: {
        slidesPerView: 3,
      },
      768: {
        slidesPerView: 4,
        spaceBetween: 24,
      }
    },
  });

  let smallNewsCarousel, partnersSectionCarousel

  function mobileOnlyCarousels() {
    if ($(window).width() < 768) {
      $('.news-small-collection').removeClass('slider-stopped');
      smallNewsCarousel = new Swiper('.news-small-collection', {
        slidesPerView: 1,
        loop: false,
        spaceBetween: 10,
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
      
      partnersSectionCarousel = new Swiper('.partners-wrap', {
        slidesPerView: 3,
        loop: false,
        spaceBetween: 24,
        a11y: {
          prevSlideMessage: '',
          nextSlideMessage: 'Next',
        },
        breakpoints: {
          0: {
            slidesPerView: 2,
            spaceBetween: 20,
          },
          576: {
            slidesPerView: 3,
            spaceBetween: 24,
          }
        },
      });
    }
    else {
      $('.news-small-collection').addClass('slider-stopped');
      if(smallNewsCarousel && !smallNewsCarousel.destroyed) {
        smallNewsCarousel.destroy();
      }

      if(partnersSectionCarousel && !partnersSectionCarousel.destroyed) {
        partnersSectionCarousel.destroy();
      }
    }
  }

  mobileOnlyCarousels();

  $(window).on('resize', function () {
    clearTimeout(window.mobileCarouselsSetup);
    window.mobileCarouselsSetup = setTimeout(function () {
      mobileOnlyCarousels();
    }, 300);
  });


  // MENU LOGIC STARTS
  let menuDataTop, menuDataBottom
  function menuSetup() {
    // menuDataTop = $('header .nav-container .header-top').clone();
    // menuDataBottom = $('header .nav-container .header-bottom').clone();
    // console.log(menuDataTop, menuDataBottom)
    if ($(window).width() > 767) {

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

      $('.login-btn').click(function(e){
        e.preventDefault()
        if($(this).hasClass('active')) {
          $('header nav .sub-menu').slideUp();
          $('nav li > a').removeClass('active');
          $('header .site-list').slideUp();
          $(this).next().slideUp();
          $(this).removeClass('active');
        }
        else {
          $(this).addClass('active')
          $(this).next().slideDown();
        }
        
      })
    }
    else {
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
            $('body').removeClass('restricted')
            $('header .header-bottom nav ul li > a').removeClass('open')
          }
          else {
            $(this).addClass('open');
            $(this).parents('header').find('.nav-container').animate({
              left: 0
            })
            $(this).parents('header').addClass('open-menu')
            $('body').addClass('restricted')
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

      $('.login-btn').click(function(e){
        e.preventDefault();
        if($(this).hasClass('open')) {
          $('header nav .sub-menu').slideUp();
          $('nav li > a').removeClass('open');
          $(this).next().slideUp();
          $(this).removeClass('open');
        }
        else {
          $(this).addClass('open')
          $(this).next().slideDown();
        }
      })
      

      

      

    }
  }

  menuSetup();

  $(window).on('resize', function () {
    clearTimeout(window.menuSetup);
    window.menuSetup = setTimeout(function () {
      menuSetup();
    }, 300);
  });

  function headingReposition() {
    let headingHeight
    if ($(window).width() > 767) {
      $('.image-text-block .image-wrap').css('margin-top', '');
    }
    else {
      $('.image-text-block').each(function(e){
        if($(this).hasClass('get-in-touch')) {
          headingHeight = $(this).find('.text-block-content h2').height();
        }
        else {
          headingHeight = $(this).find('.text-block-content h4').height();
        }
        $(this).find('.image-wrap').css('margin-top', headingHeight + 16);
      })
      
    }

    
  }

  headingReposition();

  $(window).on('resize', function () {
    clearTimeout(window.headingSetup);
    window.headingSetup = setTimeout(function () {
      headingReposition();
    }, 300);
  });

  

  // $('.login-btn').click(function(e){
  //   e.preventDefault()
  //   if($(this).hasClass('active')) {
  //     $('header nav .sub-menu').slideUp();
  //     $('nav li > a').removeClass('active');
  //     $(this).next().slideUp();
  //     $(this).removeClass('active');
  //   }
  //   else {
  //     $(this).addClass('active')
  //     $(this).next().slideDown();
  //   }
    
  // })

  $('.dialog-cta-block .btn, .dialog-cta-block .anchor-tag').click(function(e){
    e.preventDefault();
    let data = $(this).data('id');
    console.log('data', data)
    $('[class="dialog"][data-id='+data+']').fadeIn();
    formFieldsInteraction();
  })

  $('.dialog .close-btn').click(function(e){
    e.preventDefault();
    $(this).parents('.dialog').fadeOut();
  })


  $('.site-toggle').click(function(e){
    e.preventDefault();
    $(this).toggleClass('active');
    $(this).parents('.logo-wrapper').next().slideToggle();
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
    slidesPerView: 5, // Only one slide is shown when expanded
    slidesPerGroup: 5,
    spaceBetween: 24,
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
  }

  swiperContainers.forEach((item, i) => {
    // console.log('swiper-----', item, sliderLength)
    let sliderLength = $(item).find('.swiper-slide').length;

    // console.log('swiper-----', item, sliderLength)
    if(sliderLength > 5) {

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
      let filteredObj = peopleData.filter(item => item.sectionIndex === sectionIndex);
      const swiper = peopleSliders[filteredObj[0].swiperIndex];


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

  }
  

  function carouselAlignments() {
    $('.swiper').each(function(e){
      $this = $(this)
      let dotsWidth = $this.find('.swiper-pagination').width();
      // console.log(dotsWidth)
      let navWidth

      if ($(window).width() > 767) {
        navWidth = dotsWidth + 142
      }
      else {
        navWidth = dotsWidth + 112
      }

      if ($this.hasClass('nav-center')) {
        $this.find('.swiper-nav').width(navWidth);
        let owlOffset = ($this.width() / 2 ) - (navWidth / 2)
        let letOffset = $this.parents('.container').offset().left
        let newLeftOffset = letOffset + owlOffset
        $this.find('.swiper-nav').css({
          left: owlOffset
        })
        if ($(window).width() > 767) {
          $this.find('.swiper-pagination').css({
            left: owlOffset + 71
          })
        }
        else {
          $this.find('.swiper-pagination').css({
            left: owlOffset + 56
          })
        }
        
        // console.log(letOffset, owlOffset)
      }

      if ($this.hasClass('nav-right') || $this.hasClass('nav-left')) {
        $this.find('.swiper-nav').width(navWidth);
      }

    })
  }

  carouselAlignments();

  $(window).on('resize', function () {
    clearTimeout(window.carouselSetup);
    window.carouselSetup = setTimeout(function () {
      carouselAlignments();
    }, 200);
  });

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

  

  function customSelectOptions() {
    setTimeout(() => {
      $('.custom-select, .search-filters .form-group .form-select, .filters-left .form-select, .filters-right .form-select, .collection-filters + .js-form-item .form-select').each(function(e) {
        $(this).select2({
          width: '100%',
          minimumResultsForSearch: -1
        });
      })

      $('.custom-select, .search-filters .form-group .form-select, .filters-left .form-select, .filters-right .form-select, .collection-filters + .js-form-item .form-select').on("select2:open", function (e) {
        $(this).parents('.form-group').removeClass('selection')
      });

      $('.custom-select, .search-filters .form-group .form-select, .filters-left .form-select, .filters-right .form-select, .collection-filters + .js-form-item .form-select').on("select2:select", function (e) {
        let text = $(this).select2('data')[0].text
        if (text !== 'Category' || text !== 'Course Type' || text !== 'Topic') {
          $(this).parents('.form-group').addClass('selection')
        }
      });

      $('.custom-select, .search-filters .form-group .form-select, .filters-left .form-select, .filters-right .form-select, .collection-filters + .js-form-item .form-select').on("select2:close", function (e) {
        let text = $(this).select2('data')[0].text
        if (text !== 'Category' || text !== 'Course Type' || text !== 'Topic') {
          $(this).parents('.form-group').addClass('selection')
        }
      });

    }, 200);
  }

  customSelectOptions();

  $(document).ajaxComplete(customSelectOptions)



  // $('.custom-select').on("select2:open", function (e) {
  //   if(e.currentTarget.attributes.multiple) {
  //     $('body').addClass('multiple-select')
  //     console.log(e)
  //   }
  // });

  // $('.custom-select').on("select2:close", function (e) {
  //   $('body').removeClass('multiple-select')
  // });

  // $(document).on("DOMContentLoaded", (event) => {
    setTimeout(() => {

      $('.image-text-block').each(function(e){
        if($(this).find('form').length > 0) {
          $(this).addClass('with-form');
        }
      })

      formFieldsInteraction()
  
    }, 1500);

    function formFieldsInteraction() {
      $('form input, form textarea').focus(function(e){
        // console.log('VALUE----', $(this).val())
        $(this).parents('.js-form-item, .formkit-wrapper').find('label').addClass('focused');
        $(this).prev().addClass('focused');
      })
  
      $('form input, form textarea').blur(function(e){
        // console.log('VALUE----', $(this).val())
        if($(this).val() === '' || $(this).val() === 'undefined' || $(this).val() === null) {
          $(this).parents('.js-form-item, .formkit-wrapper').find('label').removeClass('focused');
          $(this).prev().removeClass('focused');
        }
      })
    }
  // })


  // $('form textarea').on('input', function () {
  //   this.style.height = '36px';

  //   this.style.height =
  //       (this.scrollHeight) + 'px';
  // });


  let searchFilters = []
  function filterRestructure() {
    if($(window).width() > 767) {
      if($('.search-filters .mid-filters-wrap').length > 0) {
        $('.search-filters .mid-filters-wrap').remove();

        $('.search-filters .form-group').each(function(i, e){
          if(i === 0) {
            $(this).after(searchFilters);
          }
        })

        searchFilters = []
  
        $('.search-filters .mid-filters-wrap .select2').remove();
        setTimeout(() => {
          $('.search-filters .custom-select, .search-filters select.form-select').select2({
            width: '100%',
            minimumResultsForSearch: -1
          });
        }, 300);
      }
      
    }
    else {
      let filterLength = $('.search-filters .form-group').length
      if($('.search-filters .mid-filters-wrap').length < 1) {
        if (filterLength > 0) {
          $('.search-filters .form-group').each(function(i, e){
            console.log(i)
            if(i === 0) {
              $(this).after('<div class="mid-filters-wrap flex-column"></div>')
            }
            if (i > 0 && i < filterLength - 1) {
              searchFilters.push($(this).clone());
              $(this).remove();
            }
          })
        }

        $('.search-filters .mid-filters-wrap').append(searchFilters)
        $('.search-filters .mid-filters-wrap').prepend('<label class="filter-label">Filters</label>')
        $('.search-filters .mid-filters-wrap .select2').remove();
        setTimeout(() => {
          // $('.search-filters .custom-select').destroy()
          $('.search-filters .custom-select, .search-filters select.form-select').select2({
            width: '100%',
            minimumResultsForSearch: -1
          });
        }, 300);
      }


      // console.log(searchFilters)
    }
  }

  filterRestructure();

  $(window).on('resize', function () {
    clearTimeout(window.filterSetup);
    window.filterSetup = setTimeout(function () {
      filterRestructure();
    }, 200);
  });

  $(document).ajaxComplete(filterRestructure)

  

  function alignBottomFilter() {
    $('.courses-collection-block').each(function(){
      if($('.courses-collection-block').hasClass('has-pagination')) {

        if ($(this).find('.pager').next('.divider').length > 0) {
          let ctaHeight = $(this).find('.pager').next('.divider').height();
          $(this).find('.collection-filters').next().css('bottom', ctaHeight + 90)
        }
      }
      else {
        if ($(this).find('.views-view-responsive-grid').next('.divider').length > 0) {
          let ctaHeight = $(this).find('.views-view-responsive-grid').next('.divider').height();
          $(this).find('.collection-filters').next().css('bottom', ctaHeight + 90)
        }
        else {
          $(this).find('.collection-filters').next().css('bottom', '')
        }
      }
    })
  }

  setTimeout(() => {
    alignBottomFilter();
  }, 300);

  $(window).on('resize', function () {
    clearTimeout(window.bottomFilterSetup);
    window.bottomFilterSetup = setTimeout(function () {
      alignBottomFilter();
    }, 200);
  });

  $(document).ajaxComplete(function(){
    setTimeout(() => {
      alignBottomFilter();
    }, 200);
  })


});