document.addEventListener('DOMContentLoaded', function() {
    let container = document.querySelector('.container');
    let button = document.getElementById('search-btn');
    let input = document.querySelector('#username-input');
    let stats_container = document.querySelector('.stats-container');
    let easy = document.querySelector('.easy-q');
    let medium = document.querySelector('.medium-q');
    let hard = document.querySelector('.hard-q');
    let stat_card = document.querySelector('.stats-card');
    let u_name = document.querySelector('#username');
    let rank = document.querySelector('#user-rank');
    let rating = document.querySelector('#acceptance-rate');
    let solve = document.querySelector('#total-solved');
    let easy_q = document.querySelector('.solved-count-easy');
    let medium_q = document.querySelector('.solved-count-medium');
    let hard_q = document.querySelector('.solved-count-hard');
    let easy_circle = document.querySelector('.easy_circle');
    let medium_circle = document.querySelector('.medium_circle');
    let hard_circle = document.querySelector('.hard_circle');
    let showpiechart = document.querySelector('.stats-container');
    //return true or false using regex value
    function isValidUsername(username){
        if (username.trim() === "") 
        {
          alert("Username cannot be empty!");
          return false;
        }
        const regex = /^(?!_)[a-zA-Z0-9_]{4,16}(?<!_)$/;
        const isMatching = regex.test(username);
        if(!isMatching){
            alert("User name is invalid , Try Again.");
        }
        return isMatching;
    }
    async function fecthdata(username) {
        const url = `https://leetcode-stats-api.herokuapp.com/${username}`;
            try{
                button.disabled = true;
                button.innerHTML = "Loading...";
                const response =  await fetch(url);
                if(!response.ok) {
                    throw new Error('Network response was not ok');
                }
                const pdata = await response.json();
                if(pdata.message === "user does not exist") {
                   throw new Error('User does not exist');
                }
                console.log(pdata);
                displayData(pdata,username);
            }
            catch(e){  
                stats_container.innerHTML = `<p>${e}</p>`;
                stats_container.style.display = "block";

            }
            finally{
                button.disabled = false;
                button.innerHTML = "Search";
            }

    }
    function circlestate(pdata){
      let eper = (pdata.easySolved / pdata.totalEasy) * 100;
      let mper = (pdata.mediumSolved / pdata.totalMedium) * 100;
      let hper = (pdata.hardSolved / pdata.totalHard) * 100;  
      easy_q.innerHTML = pdata.easySolved + '/' + pdata.totalEasy;
      medium_q.innerHTML = pdata.mediumSolved + '/' + pdata.totalMedium;
      hard_q.innerHTML = pdata.hardSolved + '/' + pdata.totalHard;
      showpiechart.style.display = "flex";
      easy_circle.style.background = `conic-gradient(from 0deg,#81c784 ${eper}%, #4caf50 ${0}%)`;
      medium_circle.style.background = `conic-gradient(from 0deg,#81c784 ${mper}%,#4caf50 ${0}%)`;
      hard_circle.style.background = `conic-gradient(from 0deg,#81c784 ${hper}%,#4caf50 ${0}%)`;
    }
    function displayData(pdata,username) {
        u_name.innerHTML = username;
        rank.innerHTML = "Rank: " + pdata.ranking;
        rating.innerHTML = "Acceptance Rate: " + pdata.acceptanceRate + '%';
        solve.innerHTML = "Total Solutions: "+pdata.totalSolved;
        
        circlestate(pdata);
    }
    button.addEventListener('click',function(){
      const username = input.value;
       if(isValidUsername(username)) {
         fecthdata(username);
       }
       else{
            stats_container.innerHTML = `<p>Invalid Username</p>`;
            stats_container.style.display = "block";
       }
    })
});