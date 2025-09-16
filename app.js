// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let friends = [];

function addFriend() {
    const name = document.getElementById('amigo').value;
    const isNameValid = validateName(name);
    if (isNameValid) {      
        friends.push(name);
        showFriendsList();
    } else {
        alert('Porfavor ingresa un nombre valido');
    }

    document.getElementById('amigo').value = '';
}

function validateName(name) {
    
    if (name === '') {
        return false;
    }
    
    if (friends.includes(name)) {
        return false;
    }
    
    const regexName = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]{2,}$/;
    if (!regexName.test(name)) {
        return false;
    }

    return true;
}

function selectRandomFriend() {
    console.log('TO DO: sort friends from array');
    
    if (friends.length > 0) {
        const randomIndex = Math.floor(Math.random() * friends.length);
        const randomName = friends[randomIndex];
        document.getElementById('resultado').innerHTML = randomName;        
    } else {
        alert('La lista de amigos esta vacia');
    }
}

function showFriendsList() {
    const friendsList = document.getElementById('listaAmigos');
    friendsList.innerHTML = '';
    
    friends.forEach(friendName => {
        const li = document.createElement('li');
        li.textContent = friendName;
        friendsList.appendChild(li);
    });
}