// ACCORDION JS START HERE
var headers = document.querySelectorAll('.accordion-header');
for (var i = 0; i < headers.length; i++) {
    headers[i].addEventListener('click', function () {
        var content = this.nextElementSibling;
        var isActive = this.classList.contains('active');

        for (var j = 0; j < headers.length; j++) {
            headers[j].classList.remove('active');
            headers[j].nextElementSibling.style.maxHeight = null;
        }
        if (!isActive) {
            this.classList.add('active');
            content.style.maxHeight = content.scrollHeight + 'px';
        }
    });
};


// ACCORDION JS END HERE