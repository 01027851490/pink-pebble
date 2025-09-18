
function addToCart(productName, productPrice) {
  
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    const existingProduct = cart.find(item => item.name === productName.trim());

    if (existingProduct) {
      
        existingProduct.quantity += 1;
    } else {
        
        cart.push({ name: productName.trim(), price: parseFloat(productPrice), quantity: 1 });
    }

    localStorage.setItem('cart', JSON.stringify(cart));

    alert(`"${productName.trim()}" has been added to your cart.`);

    updateCartTotal();
}

function updateCartTotal() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const totalPrice = cart.reduce((total, item) => {
        return total + (item.price * item.quantity);
    }, 0);

    document.getElementById('cart-total').innerText = totalPrice.toFixed(2);
}

document.addEventListener("DOMContentLoaded", function () {
    updateCartTotal();
});

const sliders = document.querySelectorAll('.slider-container');
sliders.forEach(slider => {
    const slides = slider.querySelectorAll('.slides');
    let current = 0;
    function showSlide(n) {
        slides.forEach((slide, i) => {
            slide.style.display = 'none';
        });
        slides[n].style.display = 'block';
    }
    function changeSlide(n) {
        current += n;
        if (current >= slides.length) current = 0;
        if (current < 0) current = slides.length - 1;
        showSlide(current);
    }
    // عرض أول صورة
    showSlide(current);
    // أزرار التنقل
    const next = slider.querySelector('.next');
    const prev = slider.querySelector('.prev');
    if (next) {
        next.addEventListener('click', () => changeSlide(1));
    }
    if (prev) {
      prev.addEventListener('click', () => changeSlide(-1));
    }
});

document.querySelectorAll('.stars').forEach(starContainer => {
    const stars = starContainer.querySelectorAll('i');
    stars.forEach((star, index) => {
        star.addEventListener('click', () => {
            stars.forEach((s, i) => {
                if (i <= index) {
                    s.classList.add('filled');
                    s.classList.remove('fa-regular');
                    s.classList.add('fa-solid');
                  } else {
                      s.classList.remove('filled');
                      s.classList.remove('fa-solid');
                      s.classList.add('fa-regular');
                  }
              });
          });
      });
  });

document.getElementById('contact-form').addEventListener('submit', function (event) {
    event.preventDefault(); 

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    if (!name || !email || !message) {
        document.getElementById('form-message').innerText = 'Please fill out all fields.';
        return;
    }

    document.getElementById('form-message').innerText = 'Form submitted successfully!';

    document.getElementById('name').value = '';
    document.getElementById('email').value = '';
    document.getElementById('message').value = '';
});


    