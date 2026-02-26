$(document).ready(function() {
    const mv = document.querySelector('#viewer');
    
    particlesJS('particles-js', {
        "particles": { "number": { "value": 60 }, "color": { "value": "#ffffff" }, "opacity": { "value": 0.3 }, "size": { "value": 2 }, "line_linked": { "enable": true, "distance": 150, "color": "#ffffff", "opacity": 0.2, "width": 1 }, "move": { "enable": true, "speed": 1 } }
    });

    // عملیات تغییر مدل و آپدیت داینامیک رابط کاربری
    $('.model-card').click(function() {
        const newSrc = $(this).attr('data-src');
        const newPlacement = $(this).attr('data-placement');
        const colorsData = JSON.parse($(this).attr('data-colors')); // خواندن رنگ‌های اختصاصی
        
        // استایل کارت
        $('.model-card').css('border-color', 'rgba(255,255,255,0.3)');
        $(this).css('border-color', '#00d4ff');

        // ساخت مجدد دکمه‌های رنگ برای این مدل خاص
        let newColorButtons = '';
        colorsData.forEach(colorObj => {
            newColorButtons += `<div class="material-option" style="background: ${colorObj.hex};" data-color="${colorObj.rgb}"></div>`;
        });

        // اجرای انیمیشن تعویض
        $(mv).fadeOut(300, function() {
            mv.src = newSrc;
            mv.setAttribute('ar-placement', newPlacement); // تغییر دیوار/زمین
            $('#color-container').html(newColorButtons); // تغییر رنگ‌ها
            $(this).fadeIn(300);
        });
    });

    // چون دکمه‌های رنگ داینامیک حذف و ساخته می‌شوند، باید از این روش برای تعریف کلیک استفاده کنیم
    $(document).on('click', '.material-option', function() {
        let colorData = $(this).attr('data-color');
        if (typeof colorData === 'string') colorData = JSON.parse(colorData);
        
        if (mv.model && mv.model.materials) {
            mv.model.materials.forEach((mat) => { 
                mat.pbrMetallicRoughness.setBaseColorFactor(colorData); 
            });
            $(this).css('transform', 'scale(1.2)').css('border-color', '#00d4ff')
                   .siblings().css('transform', 'scale(1)').css('border-color', 'white');
        } else { 
            alert('لطفا صبر کنید تا مدل کامل بارگذاری شود.'); 
        }
    });
});