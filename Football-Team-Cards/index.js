let footballTeam ={
  team: "Canada",
  year: 2025,
  headCoach: "Cristiano Ronaldo",
  players:[
    {
      name: "Jai Singh Sandhu",
      position: "forward",
      isCaptain: true,
    },
    {
      name: "Parvan Singh",
      position: "midfielder",
      isCaptain: false,
    },
    {
      name: "Agam Singh",
      position: "defender",
      isCaptain: false,
    },
    {
      name: "Veer Singh",
      position: "goalkeeper",
      isCaptain: false,
    },
    {
      name: "Ajaypal Singh",
      position: "goalkeeper",
      isCaptain: false,
    },
    {
      name: "Karan Sharma",
      position: "goalkeeper",
      isCaptain: false,
    },
    {
      name: "Mantej Singh",
      position: "defender",
      isCaptain: false,
    },
    {
      name: "Notej Singh",
      position: "defender",
      isCaptain: false,
    },
    {
      name: "Mani Singh",
      position: "defender",
      isCaptain: false,
    },
    {
      name: "Simran Singh",
      position: "midfielder",
      isCaptain: false,
    },
    {
      name: "Navdeep Singh",
      position: "midfielder",
      isCaptain: false,
    },
    {
      name: "Manpreet Singh",
      position: "midfielder",
      isCaptain: false,
    }
  ]
};

let coach = document.getElementById('head-coach');
let year = document.getElementById('year');
let team = document.getElementById('team');

let teamStats = document.getElementsByClassName('team-stats');
console.log(teamStats.textContent);

coach.textContent= footballTeam.headCoach;
year.textContent = footballTeam.year;
team.textContent = footballTeam.team;

const playersDropdown= document.getElementById('players');


const playersCard = document.getElementById('player-cards');

const getVisible=(filter)=>{
  return filter ==='all' ? footballTeam.players : footballTeam.players.filter(p => p.position === filter);
}

function showCards(players){
  playersCard.innerHTML='';
players.forEach(player => {
  const card = document.createElement('div');
  card.className = 'player-card';

  const playerName = document.createElement('h2');
  playerName.textContent= `${player.isCaptain ? '(Captain) ' :''}${player.name}`
  card.appendChild(playerName);
  const playerPosition = document.createElement('p');
   playerPosition.textContent = `Position: ${player.position}`
  card.appendChild(playerPosition)

  playersCard.appendChild(card)

})

}


function handleDropdown(event){
  let selected = event.target.value;
  showCards(getVisible(selected))
}


playersDropdown.addEventListener('change', handleDropdown);
showCards(getVisible('all'));