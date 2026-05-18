 

emailjs.init("45dnintAL1Vu8S1ig");
document.getElementById("form-contact").addEventListener("submit",function(e){
    e.preventDefault();

    emailjs.sendForm(
        "service_uhoaekb",
        "template_ql2aufg",
        this
    );
    alert("Kaaryayit nthoo vannitund!");
    this.reset();
});