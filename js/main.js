
document.addEventListener('DOMContentLoaded', function() {
    const shippingOptions = document.querySelectorAll('.shipping-radio');
    
    shippingOptions.forEach(option => {
        option.addEventListener('change', function() {
           
            document.querySelectorAll('.shipping-option').forEach(opt => {
                opt.classList.remove('send__select--red', 'selected');
            });
            
            if (this.checked) {
                this.closest('.shipping-option').classList.add('send__select--red', 'selected');
            }
        });
    });
    
  
    const initialSelected = document.querySelector('.shipping-radio:checked');
    if (initialSelected) {
        initialSelected.closest('.shipping-option').classList.add('selected');
    }
});