// /* ==============================================================
//    REPLICATED JS – works with the NEW markup
//    --------------------------------------------------------------
//    • All selectors prefixed with “new-”
//    • Same business rules (pin-code, min-qty, subscription price)
//    ============================================================== */

// /* ---------- 1. GEOLOCATION HELPERS (unchanged) ---------- */
// const getAddress = position => {
//   return new Promise((resolve, reject) => {
//     const latLng = new google.maps.LatLng(position.coords.latitude, position.coords.longitude);
//     const geocoder = new google.maps.Geocoder();
//     geocoder.geocode({ latLng }, (results, status) => {
//       if (status === 'OK') {
//         const a = results[0].address_components;
//         const obj = { address: results[0].formatted_address, city: '', state: '', pincode: '', country: '' };
//         a.forEach(c => {
//           if (c.types.includes('locality')) obj.city = c.long_name;
//           else if (c.types.includes('administrative_area_level_1')) obj.state = c.long_name;
//           else if (c.types.includes('postal_code')) obj.pincode = c.long_name;
//           else if (c.types.includes('country')) obj.country = c.long_name;
//         });
//         obj.address = obj.address.replace(obj.city, '').replace(obj.state, '').replace(obj.pincode, '').replace(obj.country, '');
//         const trim = (s, c) => s.replace(new RegExp('^[' + c + ']+|[' + c + ']+$', 'g'), '');
//         obj.address = trim(obj.address, ', ');
//         resolve(obj);
//       } else reject(status);
//     });
//   });
// };

// const getCurrentLocation = () => {
//   return new Promise((resolve, reject) => {
//     const opts = { enableHighAccuracy: true, timeout: 5000, maximumAge: 0 };
//     if (navigator.geolocation) {
//       navigator.geolocation.getCurrentPosition(resolve, reject, opts);
//     } else reject('Geolocation not supported');
//   });
// };

// /* ---------- 2. PINCODE FROM LOCALSTORAGE ---------- */
// let pincode = localStorage.getItem('pincode');
// if (pincode) {
//   $('input[name="location"], input[name="city"]').val(pincode);
//   $('.choose_location_btn .deliver_to').html(`<strong>Delivery Location: </strong>${pincode} <small>(change)</small>`);
// }

// /* ---------- 3. VALIDATE PINCODE (core) ---------- */
// function validate_location(finalstep = false, type = 'one') {
//   const pin = $('#city').val();
//   $('#location').val(pin);
//   $('.new-custom_purchase_wrapper').addClass('loading');
//   localStorage.setItem('pincode', parseInt(pin));
//   $('div[name="postcoderequired"]').removeClass('disable');
//   $('#tigger_modal_location .deliver_to').html(`<strong>Delivery Location: </strong>${pin} <small>(change)</small>`);
//   $('.new-custom_purchase_wrapper .new-custom_purchase_radios.disable').removeClass('disable');
//   $('#tigger_modal_location').addClass('ctm_btn_style');
//   $('.new-custom_purchase_wrapper .new-custom_purchase_radios.option_one_time').removeClass('disable');
//   $('.fancybox-close-small').click();
//   $('#tigger_modal_location .error_message').text('');
//   $.get(`https://thehealthfactory.co.in/check_pincode?pincode=${pin}`, min_quantity);
//   $('.new-custom_purchase_wrapper.loading').removeClass('loading');
// }

// /* ---------- 4. MIN QUANTITY (one-time) ---------- */
// function min_quantity(res) {
//   const purchase = $('input[name="new-custom_purchase"]:checked').val();
//   const type = $('#product-type').val();
//   const qty = parseInt($('#quantity').val());
//   $('#quantity').data('step', 1);
//   if (purchase === 'One time purchase' && type === 'bread' && !res.success && (qty < 3 || qty % 3 !== 0)) {
//     $('#quantity').val(2).data('step', 2);
//   }
// }

// /* ---------- 5. BREAD TYPE SWITCHER ---------- */
// $(document).on('change', '.new-custom_purchase_wrapper select[name="custom_bread"]', function () {
//   window.location.href = `https://the-healthfactory.myshopify.com/${$(this).val()}`;
// });

// /* ---------- 6. GEOLOCATION BUTTON ---------- */
// $('#get_location').on('click', function () {
//   doSpin(true);
//   getCurrentLocation()
//     .then(pos => getAddress(pos))
//     .then(r => {
//       doSpin(false);
//       $('#location, #city').val(r.pincode);
//       localStorage.setItem('pincode', parseInt(r.pincode));
//       validate_location();
//     })
//     .catch(err => { doSpin(false); console.error(err); });
// });

// function doSpin(show) {
//   const $i = $('#get_location > i.fa');
//   $i.toggleClass('fa-map-marker fa-spinner fa-spin', show);
// }

// /* ---------- 7. PINCODE INPUT SANITIZE ---------- */
// $('#city').on('keyup', function () {
//   let v = $(this).val().replace(/\D/g, '').substr(0, 6);
//   $(this).val(v);
// });

// /* ---------- 8. DATEPICKER (unchanged) ---------- */
// $('.datepicker').datepicker({
//   beforeShowDay: date => [date.getDay() !== 0, ''],
//   minDate: +1,
//   maxDate: '+2M'
// });

// /* ---------- 9. LOCATION MODAL ---------- */
// $(document).on('click', '#tigger_modal_location', () => $.fancybox.open($('.location_popup')));

// /* ---------- 10. VALIDATE FIELDS (main) ---------- */
// function validate_fields() {
//   const $purchase = $('.new-custom_purchase_wrapper input[name="new-custom_purchase"]:checked');
//   const $type     = $('.new-custom_purchase_wrapper select[name="custom_type"]');
//   const $days     = $('.new-custom_purchase_wrapper select[name="custom_days"]');
//   let ok = true;

//   // ---- SUBSCRIPTION ----
//   if ($purchase.data('value-handle').indexOf('one_time') < 0) {
//     if (!$purchase.length) { $('.new-purchase_subscription_options.option_purchase .error_message').text('This is required!').show(); ok = false; }
//     else $('.new-purchase_subscription_options.option_purchase .error_message').hide();

//     if (!$type.val()) { $('.new-purchase_subscription_options.option_type .error_message').text('This is required!').show(); ok = false; }
//     else $('.new-purchase_subscription_options.option_type .error_message').hide();

//     if (!$days.val()) { $('.new-purchase_subscription_options.option_days .error_message').text('This is required!').show(); ok = false; }
//     else $('.new-purchase_subscription_options.option_days .error_message').hide();

//     if (ok) {
//       const weeks = parseInt($purchase.closest('.new-custom_radio_grid').find('input').data('qty') || 0);
//       const freq  = parseInt($days.find('option:selected').data('qty') || 1);
//       const qty   = weeks * freq;
//       $('#quantity, .quantity-input__element').val(qty);
//       const loc = localStorage.getItem('pincode');
//       if (!loc) { $('#tigger_modal_location').click(); ok = false; }
//       else subscribe_validate_location();
//     }
//   }
//   // ---- ONE-TIME ----
//   else {
//     const $date = $('#datepicker');
//     if (!$date.val()) { $('.purchase_subscription_options.option_datepicker .error_message').text('This is required!').show(); ok = false; }
//     else $('.purchase_subscription_options.option_datepicker .error_message').hide();

//     if (ok) {
//       const loc = localStorage.getItem('pincode');
//       if (!loc) { $('#tigger_modal_location').click(); ok = false; }
//       else onetime_validate_location();
//     }
//   }
// }

// /* ---------- 11. ONE-TIME ADD-TO-CART ---------- */
// function onetime_validate_location() {
//   const pin = $('#location').val();
//   const type = $('#product-type').val();
//   const qty = parseInt($('#quantity').val());
//   $('.one_error_message').empty();
//   $('.new-custom_purchase_wrapper').addClass('loading');

//   $.get(`https://thehealthfactory.co.in/check_pincode?pincode=${pin}`, data => {
//     min_quantity(data);
//     if (data.success) {
//       $('#custom_quantity').val(qty);
//       $('.product-form__actions .add-to-cart').trigger('click');
//     } else {
//       if (data.message === 'Pincode Not Match') {
//         if (qty >= 2 && qty % 2 === 0) {
//           $('#custom_quantity, .quantity-input__element').val(qty);
//           $('.add-to-cart').click();
//         } else {
//           $('.one_error_message').text('minimum 2 quantities and must be in multiply of 2');
//           $('#quantity, .quantity-input__element').val(2);
//         }
//       } else if (type === 'bread') {
//         if (qty >= 2 && qty % 2 === 0) {
//           $('#custom_quantity, .quantity-input__element').val(qty);
//           $('.add-to-cart').click();
//         } else {
//           $('.one_error_message').text('minimum 2 quantities and must be in multiply of 2');
//           $('#quantity, .quantity-input__element').val(2);
//         }
//       } else {
//         $('#custom_quantity, .quantity-input__element').val(qty);
//         $('.add-to-cart').click();
//       }
//     }
//     $('.new-custom_purchase_wrapper.loading').removeClass('loading');
//   });
// }

// /* ---------- 12. SUBSCRIPTION ADD-TO-CART ---------- */
// function subscribe_validate_location() {
//   const pin = $('#location').val();
//   $('.new-custom_purchase_wrapper').addClass('loading');
//   $.get(`https://thehealthfactory.co.in/check_pincode?pincode=${pin}`, data => {
//     min_quantity(data);
//     if (data.success) {
//       $('.new-custom_purchase_wrapper .new-custom_purchase_radios.disable').removeClass('disable');
//       $('#tigger_modal_location').addClass('ctm_btn_style');
//       $('#tigger_modal_location .error_message').empty();
//       $('.purchase-section #add-to-cart').trigger('click');
//     } else {
//       $('#one_time_purchase').trigger('click').change();
//       $('.new-custom_purchase_wrapper .new-custom_purchase_radios.option_subscribe').addClass('disable');
//       $('#tigger_modal_location .error_message').text("Subscription isn't available this location");
//       $('.one_error_message').text('minimum 2 quantities');
//       $('#quantity').val(2);
//     }
//     $('.new-custom_purchase_wrapper.loading').removeClass('loading');
//   });
// }

// /* ---------- 13. QUANTITY +/- ---------- */
// $('.quantity-wrapper').on('click', '[name="plus"]', function () {
//   const $input = $(this).closest('.quantity-wrapper').find('#quantity');
//   const step = $input.data('step') || 1;
//   $input.val(parseInt($input.val()) + step).trigger('change');
// });
// $('.quantity-wrapper').on('click', '[name="minus"]', function () {
//   const $input = $(this).closest('.quantity-wrapper').find('#quantity');
//   const step = $input.data('step') || 1;
//   if (parseInt($input.val()) > step) {
//     $input.val(parseInt($input.val()) - step).trigger('change');
//   }
// });

// /* ---------- 14. TYPE → DAYS POPULATION ---------- */
// $(document).on('change', '.new-custom-select-type', function () {
//   const val = $(this).val().toLowerCase();
//   const $days = $('.new-custom-select-days');
//   $days.empty().append('<option value="" disabled selected>Select days</option>');

//   const map = {
//     once: [
//       { v: 'Monday', q: 1 }, { v: 'Tuesday', q: 1 }, { v: 'Wednesday', q: 1 },
//       { v: 'Thursday', q: 1 }, { v: 'Friday', q: 1 }, { v: 'Saturday', q: 1 }
//     ],
//     twice: [
//       { v: 'Monday & Thursday', q: 2 },
//       { v: 'Tuesday & Friday', q: 2 },
//       { v: 'Wednesday & Saturday', q: 2 }
//     ],
//     thrice: [
//       { v: 'Monday & Wednesday & Friday', q: 3 },
//       { v: 'Tuesday & Thursday & Saturday', q: 3 }
//     ],
//     six: [{ v: 'Monday & Tuesday & Wednesday & Thursday & Friday & Saturday', q: 6 }]
//   };

//   (map[val] || []).forEach(o => $days.append(`<option data-qty="${o.q}" value="${o.v}">${o.v}</option>`));
//   if ($days.find('option').length > 1) $days.find('option').eq(1).prop('selected', true).trigger('change');

//   // sync Shopify selector
//   const idx = $(this).data('option-index');
//   $(`#product-select-option-${idx} option[value="${$(this).val()}"]`).prop('selected', true).trigger('change');

//   updateSubscriptionPrice();
// });

// /* ---------- 15. DAYS CHANGE → sync selector ---------- */
// $(document).on('change', '.new-custom-select-days', function () {
//   const idx = $(this).data('option-index');
//   const val = $(this).val();
//   $(`#product-select-option-${idx} option[value="${val}"]`).prop('selected', true).trigger('change');
//   updateSubscriptionPrice();
// });

// /* ---------- 16. PURCHASE RADIO (One-time / Subscribe) ---------- */
// $(document).on('change', '.new-custom_purchase_radios input[name="new-custom_purchase"]', function () {
//   const handle = $(this).data('value-handle');
//   const $opt = $(`#product-select option[data-value-handle="${handle}"]`);
//   if ($opt.length) $opt.prop('selected', true).trigger('change');

//   // show/hide sections
//   $('.new-custom_purchase_radios').removeClass('active');
//   $(this).closest('.new-custom_purchase_radios').addClass('active');

//   if (handle === 'subscribe') {
//     $('.new-purchase_subscription_options.option_purchase').addClass('active');
//     $('.new-purchase_subscription_options.option_type').removeClass('active');
//   } else {
//     $('.new-purchase_subscription_options.option_purchase, .new-purchase_subscription_options.option_type, .new-purchase_subscription_options.option_days').addClass('active');
//   }

//   updateSubscriptionPrice();
// });

// /* ---------- 17. WEEKS RADIO (inside subscription) ---------- */
// $(document).on('change', '.new-purchase_subscription_options.option_purchase input[type="radio"]', function () {
//   updateSubscriptionPrice();
// });

// /* ---------- 18. SUBSCRIPTION PRICE CALCULATION ---------- */
// function updateSubscriptionPrice() {
//   // 1. weeks
//   const weeks = parseInt($('.new-purchase_subscription_options.option_purchase input[type="radio"]:checked').data('qty') || 0);
//   if (!weeks) return;

//   // 2. frequency
//   const type = $('.new-custom-select-type').val() || '';
//   const freqMap = { Once: 1, Twice: 2, Thrice: 3, Six: 6 };
//   const freq = freqMap[type] || 1;
//   const total = weeks * freq;

//   // 3. variant title
//   let title = '';
//   if ($('[data-option-position="1"]').length) title = $('[data-option-position="1"] input:checked').val() || '';
//   if ($('[data-option-position="2"]').length) title += (title ? ' / ' : '') + $('[data-option-position="2"] input:checked').val() || '';
//   if ($('[data-option-position="3"]').length) title += (title ? ' / ' : '') + $('.new-custom-select-days').val() || '';

//   const $v = $(`#product-select option[data-variant-title="${title}"]`);
//   if (!$v.length) return;

//   const price   = parseInt($v.attr('data-price') || 0);
//   const compare = parseInt($v.attr('data-compare-price') || 0);

//   const final   = (price   * total) / 100;
//   const finalCmp = (compare * total) / 100;

//   $('.product-price-showing .price').text('Rs. ' + final.toFixed(2));
//   if (compare > price) {
//     $('.product-price-showing .compare-at-price').text('Rs. ' + finalCmp.toFixed(2));
//     const saved = Math.floor(((compare - price) * 100) / compare);
//     $('.product-price-showing .discount-amount').text(saved);
//     $('.discount-amount-wrap').show();
//   } else {
//     $('.discount-amount-wrap').hide();
//   }
//   $('.product-price-showing').show();
// }

// /* ---------- 19. INITIAL CHECK (pin-code based button disable) ---------- */
// $(document).ready(() => {
//   const handle = $('.product-form.main-product').data('product-handle');
//   const pin = $('.delivery-pincode').val() || '';
//   const disableBtn = () => $('#custom-add-to-cart, .custom-add-to-cart').addClass('disabled');
//   const enableBtn  = () => $('#custom-add-to-cart, .custom-add-to-cart').removeClass('disabled');

//   // (same product-handle checks you had – keep only the ones you need)
//   if (handle === 'zero-maida-milk-bread' && pin.includes('1100')) disableBtn();
//   else if (['zero-maida-garlic-bread', 'zero-maida-focaccia-sourdough-bread-copy',
//             'zero-maida-rye-sourdough-bread', 'zero-maida-classic-sourdough-bread'].includes(handle) && !pin.includes('400')) disableBtn();
//   // …add the rest if required
//   else enableBtn();
// });

// /* ---------- 20. BIND ADD-TO-CART BUTTON ---------- */
// $(document).on('click', '#custom-add-to-cart', validate_fields);


function validate_fields_onetime() {

  let hide = document.querySelector('.custom_purchase_extra_fields');
  hide.style.display = "block";

  let date = $("#datepicker").val();
  let postal_code = $("#recopost").val();

  // 1) Delivery date validation
  if (date == null || date === '') {
    document.getElementById("datepicker").style.border = "1.5px solid red";
    document.querySelector(".error_message").innerHTML = "Please select date!";
    return false;
  } else {
    document.getElementById("datepicker").style.border = "";
    document.querySelector(".error_message").innerHTML = "";
  }
  
  // Everything is valid → trigger ATC
  let event = new Event("submit", { bubbles: true, cancelable: true });
  document.querySelector("[data-type='add-to-cart-form']").dispatchEvent(event);

  setTimeout(function() {
    $(".custom_purchase_extra_fields").hide();
  }, 2000);
}