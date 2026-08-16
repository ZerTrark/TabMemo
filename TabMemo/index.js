console.log("JS IS WORKING")
let Leads = JSON.parse(localStorage.getItem("leads")) || []

const inputEl = document.getElementById("input-el")
const saveEl = document.getElementById("save-btn")
const resetEl = document.getElementById("delete-btn")
const tabEl = document.getElementById("saveTab-btn")
const ulEl = document.getElementById("ul-el")

render()

saveEl.addEventListener("click", function(){
    Leads.push(inputEl.value) //Lay tu input vao Leads
    inputEl.value = "" //Xoa input

    localStorage.setItem("leads", JSON.stringify(Leads)) //Tao localStorage ten leads, luu array Leads
    
    console.log("cc: " + JSON.parse(localStorage.getItem("leads"))) //testing
    render()
})

resetEl.addEventListener("click", function(){
    console.log("RESET BTN IS WORKING")
    localStorage.clear("Leads");
    Leads = []

    render();
})

tabEl.addEventListener("click", function (){
    // Source - https://stackoverflow.com/a/14188351
    // Posted by Konstantin Smolyanin, modified by community. See post 'Timeline' for change history
    // Retrieved 2026-08-16, License - CC BY-SA 3.0

    chrome.tabs.query({ currentWindow: true, active: true }, function (tabs) {
        Leads.push(tabs[0].url)
        localStorage.setItem("leads", JSON.stringify(Leads))
        render();
    });
    
})

function render() {
    let listItems = JSON.parse(localStorage.getItem("Leads")) || []
    for(let i =0; i < Leads.length; i++)
    {
        listItems += `
        <li>
            <a target="_blank" href ="${Leads[i]}">${Leads[i]}</a>
        </li>
        `
    }
    ulEl.innerHTML = listItems
}