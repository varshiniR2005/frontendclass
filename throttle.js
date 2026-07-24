function throttle(fn, delay) {
    let canRun = true;

    return function () {

        if (!canRun) {
            return;
        }

        fn();

        canRun = false;

        setTimeout(() => {
            canRun = true;
        }, delay);
    };
}
function handleclick(){
    console.log("Button clicked");
    
}
const throttleclick=throttle(handleclick,3000);

document.getElementById("btn").addEventListener('click',throttleclick);