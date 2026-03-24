document.addEventListener('DOMContentLoaded', function() {
    const rooms = document.querySelectorAll('.room');
    const selectedRoomName = document.getElementById('selectedRoomName');
    const selectedRoomPrice = document.getElementById('selectedRoomPrice');
    const calculateBtn = document.getElementById('calculateBtn');
    const totalPrice = document.getElementById('totalPrice');
    const bookingForm = document.getElementById('bookingForm');
    let selectedRoom = null;

    // Room selection
    rooms.forEach(room => {
        const selectBtn = room.querySelector('.select-btn');
        selectBtn.addEventListener('click', function() {
            // Remove selected class from all rooms
            rooms.forEach(r => r.classList.remove('selected'));
            // Add selected class to clicked room
            room.classList.add('selected');
            // Update selected room info
            selectedRoom = room;
            selectedRoomName.textContent = room.querySelector('h3').textContent;
            selectedRoomPrice.textContent = room.dataset.price;
        });
    });

    // Calculate total price
    calculateBtn.addEventListener('click', function() {
        if (!selectedRoom) {
            alert('Please select a room first.');
            return;
        }

        const checkin = new Date(document.getElementById('checkin').value);
        const checkout = new Date(document.getElementById('checkout').value);
        const guests = parseInt(document.getElementById('guests').value);

        if (checkin >= checkout) {
            alert('Check-out date must be after check-in date.');
            return;
        }

        const nights = Math.ceil((checkout - checkin) / (1000 * 60 * 60 * 24));
        const pricePerNight = parseInt(selectedRoom.dataset.price);
        let total = nights * pricePerNight;

        // Apply offers
        const dayOfWeek = checkin.getDay(); // 0 = Sunday, 5 = Friday, 6 = Saturday
        if (dayOfWeek === 5 || dayOfWeek === 6 || dayOfWeek === 0) {
            total *= 0.85; // 15% off for weekends
        }

        // Early bird discount (simplified: if booking more than 7 days in advance)
        const today = new Date();
        const daysInAdvance = Math.ceil((checkin - today) / (1000 * 60 * 60 * 24));
        if (daysInAdvance > 7) {
            total *= 0.9; // 10% off
        }

        totalPrice.textContent = `Total Price: $${total.toFixed(2)}`;
    });

    // Form submission
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        if (!selectedRoom) {
            alert('Please select a room.');
            return;
        }
        alert('Booking submitted! (This is a demo - no actual booking was made)');
    });
});