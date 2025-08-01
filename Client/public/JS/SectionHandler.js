let selected = document.querySelector(".Games") 

const gamesButton = document.getElementById("Games")
const FrameworksButton = document.getElementById("Frameworks") 

const gamesSection =  document.querySelector(".Games")
const FrameworksSection = document.querySelector(".Frameworks")

console.log(gamesSection,FrameworksSection)

export default () => {
 gamesButton.addEventListener("click",()=>{
    if (selected == gamesSection) return
    selected = gamesSection

    FrameworksSection.classList.remove("opacity-100")
    FrameworksSection.classList.add("hidden")

    gamesSection.classList.remove("hidden")    

    setTimeout(() => {
        gamesSection.classList.add("opacity-100")
        FrameworksSection.classList.add("opacity-0")
    }, 50);
 })

 FrameworksButton.addEventListener("click",()=>{
    if (selected == FrameworksSection) return 
    selected = FrameworksSection

    gamesSection.classList.remove("opacity-100")
    gamesSection.classList.add("hidden")

    FrameworksSection.classList.remove("hidden")    
    setTimeout(() => {
        FrameworksSection.classList.add("opacity-100")
        gamesSection.classList.add("opacity-0")
    }, 50);
 })
}