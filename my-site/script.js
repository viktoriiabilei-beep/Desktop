(function () {
    emailjs.init("Tu1jsSqc0E2drpMTZ");
})();

document.getElementById("bookingForm").addEventListener("submit", function (e) {
    e.preventDefault();

    emailjs.sendForm(
        "service_104u6qp",
        "template_w73b90n",
        this
    ).then(
        function () {
            document.getElementById("success").textContent =
                "✨ Запис успішний! Ми з вами зв’яжемося 💕";
            document.getElementById("success").style.color = "#2e7d32";
            document.getElementById("bookingForm").reset();
        },
        function (error) {
            document.getElementById("success").textContent =
                "❌ Помилка відправки. Спробуйте ще раз.";
            document.getElementById("success").style.color = "red";
            console.error("EmailJS error:", error);
        }
    );
});
