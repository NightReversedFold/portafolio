
export default () => {
    document.querySelectorAll('.Dlist').forEach((it)=>{
        let open = !it.parentElement.querySelector('.SubDlist').classList.contains('hidden')

        console.log(it.parentElement,it.parentElement.querySelector('.SubDlist'))
            
        it.addEventListener('click',()=>{

            if (it.parentElement.querySelector('.SubDlist') === null) return 

            open = !open
            
            open ? it.parentElement.querySelector('.SubDlist').classList.remove('hidden'): it.parentElement.querySelector('.SubDlist').classList.add('hidden')
        })
    })
}