export default function renderContact() {
    const contactSection = document.getElementById('contact');

    contactSection.innerHTML = `
        <div class="container">
            <h2 class="section-title">Get In Touch</h2>
            <div class="contact-wrapper">
                <div class="contact-info">
                    <div class="info-item">
                        <i class='bx bxl-whatsapp'></i>
                        <div>
                            <h4>WhatsApp</h4>
                            <p>+62 813 938 293 96</p>
                        </div>
                    </div>
                    <div class="info-item">
                        <i class='bx bx-envelope'></i>
                        <div>
                            <h4>Email</h4>
                            <p>michaeldjancuk@gmail.com</p>
                        </div>
                    </div>
                    <div class="info-item">
                        <i class='bx bxl-instagram'></i>
                        <div>
                            <h4>Instagram</h4>
                            <p>@ibennulll</p>
                        </div>
                    </div>
                </div>
                
                <form class="contact-form" onsubmit="event.preventDefault(); alert('Message sent! (Demo)');">
                    <div class="form-group">
                        <input type="text" placeholder="Michael Benz" required>
                    </div>
                    <div class="form-group">
                        <input type="email" placeholder="michaeldjancuk@gmail.com" required>
                    </div>
                    <div class="form-group">
                        <textarea placeholder="Hello i'am Michael Benz, i want to ask about your product" rows="5" required></textarea>
                    </div>
                    <button type="submit" class="btn btn-primary">Send Message</button>
                </form>
            </div>
        </div>
    `;
}
