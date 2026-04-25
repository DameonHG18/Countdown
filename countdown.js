"use strict";

const getElement = selector => document.querySelector(selector);
let timer = null;

document.addEventListener("DOMContentLoaded", () => {

    getElement("#countdown").addEventListener("click", () => {
        const eventName = getElement("#event").value;
        const eventDateString = getElement("#date").value;  
        const messageLbl = getElement("#message"); 
        
        //Cancel the previous timer
        if (timer !== null){
            clearInterval(timer);
        }

        // make sure user entered event and date 
        if (eventName == "" || eventDateString == "") {
            messageLbl.textContent = "Please enter both a name and a date.";
            return;
        }

        // convert event date string to Date object and check for validity
        const eventDate = new Date(eventDateString);
        if (eventDate.toString() == "Invalid Date") {
            messageLbl.textContent = "Please enter a valid date.";
            return;
        }

        //Start the countdown
        timer = setInterval(() => {
            const now = new Date();
            const secondsLeft = Math.floor((eventDate - now) / 1000);
            if (secondsLeft <= 0){
                clearInterval(timer);
                messageLbl.textContent = `Hooray! Today is ${eventName}!`;
                return;
            }

            //Calculations
            const days = Math.floor(secondsLeft / 86400);
            const hours = Math.floor((secondsLeft % 86400) / 3600);
            const minutes = Math.floor((secondsLeft % 3600)/ 60);
            const seconds = secondsLeft % 60;

            messageLbl.textContent = 
                `${days}d ${hours}h ${minutes}m ${seconds}s until ${eventName}!`;
        }, 1000);

        // calculate days
        /*const today = new Date();
        const msFromToday = eventDate.getTime() - today.getTime();
        const msForOneDay = 24 * 60 * 60 * 1000; // hrs * mins * secs * milliseconds  
        const daysToDate = Math.ceil( msFromToday / msForOneDay ); 

        // create and display message 
        const displayDate = eventDate.toDateString();
        let msg = "";
        if (daysToDate == 0) {
            msg = `Hooray! Today is ${eventName}! (${displayDate})`;
        } else if (daysToDate > 0) {
            msg = `${daysToDate} day(s) until ${eventName}! (${displayDate})`;
        } else if (daysToDate < 0) {
            msg = `${eventName} happened ${Math.abs(daysToDate)} 
                   day(s) ago. (${displayDate})`;
        }
        messageLbl.textContent = msg; */
    });

    // set focus on first text box
    getElement("#event").focus();
});