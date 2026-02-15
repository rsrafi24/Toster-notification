function createToster(config) {
    return function(str) {
        let div =document.createElement("div");
        div.className = `inline-block ${config.theme === "dark"? " bg-white-800 text-black" : " bg-gray-800 text-white"} px-6 py-3 rounded-lg shadow-lg pointer-events-none`;
        div.textContent = str;
        document.querySelector(".parent").appendChild(div);

        if(config.positionX !== "left" || config.positionY !== "top") {
            div.className += ` ${config.positionX === "right" ? " right-5" : " left-5"} ${config.positionY === "bottom" ? " bottom-5" : " top-5"}`;
        }
        setTimeout(() => {
            document.querySelector(".parent").removeChild(div);
        }, config.duration *1000);
    }
}

let toster = createToster({
    positionX: "bottom",
    positionY: "top",
    theme: "dark",
    duration: 3,
})

toster("this is 1st toster");

setTimeout(() => {
    toster("2nd toster");
}, 2000);
