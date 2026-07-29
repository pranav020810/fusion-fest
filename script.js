console.log("Welcome to CallPilot AI");
// Simple fade-in animation

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

});

document.querySelectorAll(".content").forEach(el=>{

    el.classList.add("hidden");

    observer.observe(el);

});