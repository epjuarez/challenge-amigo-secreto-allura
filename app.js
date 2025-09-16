// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let friends = [];

function addFriend() {
    const name = document.getElementById('amigo').value;
    const isNameValid = validateName(name);
    if (isNameValid) {
        console.log('TO DO: Add Friend to array', name);        
        friends.push(name);
    } else {
        showAlert();
    }
    
}

function validateName(name) {
    console.log('TO DO: validate input');
    
}

function selectRandomFriend() {
    console.log('TO DO: sort friends from array');
    
}

function showFriendsList() {
    
}

function showAlert() {
    
}