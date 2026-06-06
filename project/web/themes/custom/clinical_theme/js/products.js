var $ = jQuery.noConflict();
$(document).ready(function () {

    // var $filterForm = $('#views-exposed-form-product-view-tier-1');

    // if ($filterForm.length) {
    //   var $filterInputs = $filterForm.find('input, select');
  
    //   if (localStorage.getItem('scrollPosition')) {
    //     $(window).scrollTop(localStorage.getItem('scrollPosition'));
    //     localStorage.removeItem('scrollPosition');
    //   }
  
    //   $filterInputs.on('change', function() {
    //     localStorage.setItem('scrollPosition', $(window).scrollTop());
    //     $filterForm.submit();
    //   });
    // }

    $(document).ready(function(){
      $('#views-exposed-form-product-view-tier-1').submit(function(event){
        event.preventDefault(); 
        
        var action = $(this).attr('action');
        var formData = $(this).serialize();
  
        $('#loader').show();

        $.ajax({
          url: action, 
          type: 'GET',
          data: formData, 
          success: function(response){
            $('#loader').hide();
            $('.product-card-item').html($(response).find('.product-card-item').html());
            $('.swiper-pagination').html($(response).find('.swiper-pagination').html());
          }
        });
      });
    });
  
    var formElement = $('#edit-additional-information');
    var label = $('.label-additional-information'); 

    var pronouns = $('#edit-pronouns');

    pronouns.change(function() {
      if (pronouns.val() === 'Other') {
        formElement.show();  
        label.removeClass('visually-hidden');
        label.addClass('js-form-required form-required');
      } else {
        formElement.hide();  
        formElement.val('');
        label.removeClass('js-form-required form-required');
        label.addClass('visually-hidden');      
      }
    });

    var gender_formElement = $('#edit-gender-other-additional-information');
    var gender_label = $('.label-gender-additional-information'); 

    var gender = $('#edit-gender');

    gender.change(function() {
      if (gender.val() === 'Others') {
        gender_formElement.show();  
        gender_label.removeClass('visually-hidden');
        gender_label.addClass('js-form-required form-required');
      } else {
        gender_formElement.hide();  
        gender_formElement.val('');
        gender_label.removeClass('js-form-required form-required');
        gender_label.addClass('visually-hidden');      
      }
    });

    var pronoun_formElement = $('#edit-pronouns-other-additional-information');
    var pronoun_label = $('.label-pronouns-additional-information'); 
    var pronouns_dropdown = $('#edit-pronouns');

    pronouns_dropdown.change(function() {
      if (pronouns_dropdown.val() === 'Other') {
        pronoun_formElement.show();  
        pronoun_label.removeClass('visually-hidden');
        pronoun_label.addClass('js-form-required form-required');
      } else {
        pronoun_formElement.hide();  
        pronoun_formElement.val('');
        pronoun_label.removeClass('js-form-required form-required');
        pronoun_label.addClass('visually-hidden');      
      }
    });

    var referral_formElement = $('#edit-referral-other-information');
    var referral_label = $('.label-referral-other-information'); 
    var referrals_dropdown = $('#edit-reason-for-referral-select');

    referrals_dropdown.change(function() {
      if (referrals_dropdown.val() === 'Other') {
        referral_formElement.show();  
        referral_label.removeClass('visually-hidden');
        referral_label.addClass('js-form-required form-required');
      } else {
        referral_formElement.hide();  
        referral_formElement.val('');
        referral_label.removeClass('js-form-required form-required');
        referral_label.addClass('visually-hidden');      
      }
    });

    var referral_gender_formElement = $('#edit-gender-additional-information');
    var referral_gender_label = $('.label-referral-gender-other-information'); 
    var referrals_gender_dropdown = $('#edit-gender');

    referrals_gender_dropdown.change(function() {
      if (referrals_gender_dropdown.val() === 'Others') {
        referral_gender_formElement.show();  
        referral_gender_label.removeClass('visually-hidden');
        referral_gender_label.addClass('js-form-required form-required');
      } else {
        referral_gender_formElement.hide();  
        referral_gender_formElement.val('');
        referral_gender_label.removeClass('js-form-required form-required');
        referral_gender_label.addClass('visually-hidden');      
      }
    });

// ========================== Referral Form Hide and Show functionality ==============================

    $(".complete-referral-btn").click(function () {
      $(".referral-step-section").slideDown("slow");
      $(".referral-form-section").slideDown("slow");
    });


// ====================================================================================================




});

if($('.progress-step').data('webform-page')  == 'stage_1') {
  if ($('.progress-step').first().hasClass('is-active')) {
    $('.steppers').children().first().addClass('active');
  }
}

$(document).ajaxComplete(function() {
  var progress = $('.webform-progress-tracker');

  progress.children().each(function() {
    if ($(this).hasClass('is-active')) {
      var stage = $(this).data('webform-page');

      var steppers = $('.steppers');
      steppers.children().removeClass('active'); 
      steppers.children().each(function(index) {
        if (stage == 'stage_1') {
          if(index === 0) {
            $(this).addClass('active');
          }
        } else if (stage == 'stage_2') {
          if(index === 1) {
            $(this).addClass('active');
          }
        } else {
          if(index === 2) {
            $(this).addClass('active');
          }
        }
      });
    }
  });
});
